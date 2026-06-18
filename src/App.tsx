import React, { useState, useEffect } from 'react';
import { Sparkles, Brain, Trophy, ShieldAlert, Cpu, CheckCircle, Info, Sliders, Users } from 'lucide-react';
import { Candidate, JobDescription, SignalWeights } from './types';
import { PRESETJOBS, PRESETCANDIDATES, DEFAULTSIGNALWEIGHTS } from './data/presets';
import JobPanel from './components/JobPanel';
import SignalControlPanel from './components/SignalControlPanel';
import CandidateCard from './components/CandidateCard';
import CandidateDetailsModal from './components/CandidateDetailsModal';

export default function App() {
  const [activeJob, setActiveJob] = useState<JobDescription>(PRESETJOBS[0]);
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [selectedCandidate, setSelectedCandidate] = useState<Candidate | null>(null);
  
  // Loading indicators
  const [isAnalyzingJob, setIsAnalyzingJob] = useState(false);
  const [isRankingCandidates, setIsRankingCandidates] = useState(false);
  
  // Weights State
  const [weights, setWeights] = useState<SignalWeights>(DEFAULTSIGNALWEIGHTS);
  
  // Filters State
  const [filters, setFilters] = useState({
    isOpenToWorkOnly: false,
    highActivityOnly: false,
    highGithubOnly: false,
    excellentScoreOnly: false,
  });

  // Config Status indicator
  const [configStatus, setConfigStatus] = useState<{ status: string; message: string }>({
    status: 'checking',
    message: 'Analyzing server configuration...'
  });

  // Initial load: fetch configuration and trigger first ranking run
  useEffect(() => {
    const fetchConfigAndInitialize = async () => {
      try {
        const configRes = await fetch('/api/config');
        if (configRes.ok) {
          const configData = await configRes.json();
          setConfigStatus(configData);
        }
      } catch (err) {
        console.error('Error fetching API config status:', err);
      }

      // Initial ranks evaluation for default job
      handleLoadRanking(PRESETJOBS[0], DEFAULTSIGNALWEIGHTS);
    };

    fetchConfigAndInitialize();
  }, []);

  // Recalculate ranking via API on JD swap or fresh load
  const handleLoadRanking = async (job: JobDescription, targetWeights: SignalWeights) => {
    setIsRankingCandidates(true);
    try {
      const response = await fetch('/api/rank-candidates', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          jdText: job.parsedAnalysis ? JSON.stringify(job.parsedAnalysis) : job.rawText,
          candidates: PRESETCANDIDATES,
          weights: targetWeights,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        setCandidates(data);
        
        // Also update the activeJob state in case we want to attach newly parsed minds
        const updatedJob = PRESETJOBS.find(j => j.id === job.id);
        if (updatedJob && !updatedJob.parsedAnalysis && data.length > 0) {
          // Sync analysis if backend completed it
          // In this flow we parse first in handleSelectJob, but this is a nice safety net
        }
      }
    } catch (error) {
      console.error('Error calculating candidate rankings:', error);
    } finally {
      setIsRankingCandidates(false);
    }
  };

  // Perform JD Deep Parsing on the fly!
  const handleSelectJob = async (job: JobDescription) => {
    if (job.parsedAnalysis) {
      setActiveJob(job);
      handleLoadRanking(job, weights);
      return;
    }

    setIsAnalyzingJob(true);
    try {
      const response = await fetch('/api/analyze-jd', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ rawText: job.rawText }),
      });

      if (response.ok) {
        const analysis = await response.json();
        const updatedJob = { ...job, parsedAnalysis: analysis };
        // Save to active state
        setActiveJob(updatedJob);
        // Put in local preset arrays so we don't fetch redundant times
        const idx = PRESETJOBS.findIndex(j => j.id === job.id);
        if (idx !== -1) {
          PRESETJOBS[idx] = updatedJob;
        }

        // Trigger ranker
        handleLoadRanking(updatedJob, weights);
      }
    } catch (e) {
      console.error('Error parsing JD details:', e);
      setActiveJob(job);
      handleLoadRanking(job, weights);
    } finally {
      setIsAnalyzingJob(false);
    }
  };

  // Handle custom submitted jobs!
  const handleCustomJobSubmit = async (title: string, rawText: string) => {
    const customJob: JobDescription = {
      id: `custom-${Date.now()}`,
      title,
      department: 'Special Sourcing',
      rawText,
    };

    setIsAnalyzingJob(true);
    setActiveJob(customJob); // Show immediately in loading state
    PRESETJOBS.push(customJob);

    try {
      const response = await fetch('/api/analyze-jd', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ rawText }),
      });

      if (response.ok) {
        const analysis = await response.json();
        const analyzedJob = { ...customJob, parsedAnalysis: analysis };
        setActiveJob(analyzedJob);
        
        // Sync custom item in list
        const idx = PRESETJOBS.findIndex(j => j.id === customJob.id);
        if (idx !== -1) {
          PRESETJOBS[idx] = analyzedJob;
        }

        // Calculate Ranks
        handleLoadRanking(analyzedJob, weights);
      }
    } catch (error) {
      console.error('Error analyzing customized role:', error);
      handleLoadRanking(customJob, weights);
    } finally {
      setIsAnalyzingJob(false);
    }
  };

  // LIGHTNING FAST INTERACTIVE RE-WEIGHTING!
  // Calculates math blending formulas instantly on the client, avoiding API lags
  const handleWeightChange = (newWeights: SignalWeights) => {
    setWeights(newWeights);

    // Dynamic instant local re-score
    const updated = candidates.map(cand => {
      const semanticFit = cand.assessment?.breakdown.semanticFit || 50;
      
      const testScore = (cand.signals.technicalAssessment.codingScore + 
                         cand.signals.technicalAssessment.systemDesignScore + 
                         cand.signals.technicalAssessment.problemSolvingScore) / 3;

      let githubBoost = 30;
      if (cand.signals.gitHubActivity.commitDensity === 'High') githubBoost = 100;
      else if (cand.signals.gitHubActivity.commitDensity === 'Medium') githubBoost = 80;
      else if (cand.signals.gitHubActivity.commitDensity === 'Low') githubBoost = 55;

      let engagementValue = 30;
      if (cand.signals.outreachEngagementSpeed === 'Instant (<1h)') engagementValue = 100;
      else if (cand.signals.outreachEngagementSpeed === 'Fast (4-12h)') engagementValue = 85;
      else if (cand.signals.outreachEngagementSpeed === 'Moderate (1-2d)') engagementValue = 65;

      const experienceValue = Math.min(100, Math.max(40, cand.yearsOfExperience * 9));

      const totalWeightsVal = Number(newWeights.semanticFitWeight) + 
                              Number(newWeights.experienceYearsWeight) + 
                              Number(newWeights.githubActivityWeight) + 
                              Number(newWeights.technicalAssessmentWeight) + 
                              Number(newWeights.engagementSpeedWeight);

      const matchScore = Math.round(
        ((semanticFit * Number(newWeights.semanticFitWeight)) +
         (experienceValue * Number(newWeights.experienceYearsWeight)) +
         (githubBoost * Number(newWeights.githubActivityWeight)) +
         (testScore * Number(newWeights.technicalAssessmentWeight)) +
         (engagementValue * Number(newWeights.engagementSpeedWeight))) / totalWeightsVal
      );

      return {
        ...cand,
        assessment: {
          ...cand.assessment!,
          matchScore
        }
      };
    });

    // Re-sort candidates list
    updated.sort((a, b) => (b.assessment?.matchScore || 0) - (a.assessment?.matchScore || 0));
    setCandidates(updated);
  };

  // Filter application on shortlist listing
  const filteredCandidates = candidates.filter(cand => {
    if (filters.isOpenToWorkOnly && !cand.isOpenToWork) return false;
    if (filters.highActivityOnly && cand.signals.lastActiveDaysAgo > 7) return false;
    if (filters.highGithubOnly && ['None', 'Low'].includes(cand.signals.gitHubActivity.commitDensity)) return false;
    if (filters.excellentScoreOnly && cand.signals.technicalAssessment.codingScore < 90) return false;
    return true;
  });

  return (
    <div id="application-container" className="min-h-screen bg-[#05070A] text-slate-200 flex flex-col font-sans relative overflow-hidden">
      {/* Background Atmosphere */}
      <div className="absolute top-[-100px] left-[-100px] w-[400px] h-[400px] bg-cyan-900/20 blur-[120px] rounded-full pointer-events-none z-0"></div>
      <div className="absolute bottom-[-50px] right-[-50px] w-[500px] h-[500px] bg-indigo-900/10 blur-[150px] rounded-full pointer-events-none z-0"></div>

      {/* Top Navigation / Branding */}
      <header className="h-16 flex items-center justify-between px-6 border-b border-white/5 z-10 bg-black/40 backdrop-blur-md shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-gradient-to-br from-cyan-400 to-indigo-600 rounded-lg flex items-center justify-center shadow-lg shadow-cyan-500/20">
            <Cpu className="w-5 h-5 text-white animate-pulse" />
          </div>
          <span className="text-lg font-bold tracking-tight text-white">
            NEURAL<span className="text-cyan-400">RECRUITER</span>
          </span>
          <span className="text-[10px] bg-cyan-500/10 text-cyan-300 border border-cyan-500/20 rounded px-2 py-0.5 ml-2.5 font-bold tracking-wide uppercase">
            AI Recruiter Core v2.5
          </span>
        </div>

        {/* Config indicator block */}
        <div className="flex items-center gap-4 text-sm font-medium">
          <div className="flex items-center space-x-3 bg-white/5 border border-white/10 px-4 py-2 rounded-full backdrop-blur-xs">
            {configStatus.status === 'configured' ? (
              <>
                <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse shadow-[0_0_8px_rgba(52,211,153,0.5)]"></div>
                <span className="text-emerald-400 uppercase text-[10px] tracking-wider font-bold">Semantics Live (Gemini-3.5-Flash Active)</span>
              </>
            ) : (
              <>
                <div className="w-2 h-2 bg-amber-400 rounded-full animate-pulse shadow-[0_0_8px_rgba(251,191,36,0.5)]"></div>
                <span className="text-amber-400 uppercase text-[10px] tracking-wider font-bold">Heuristics Mode (Configure Secrets)</span>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Main Panel Dashboard Body */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 overflow-hidden z-10">
        
        {/* Left column: JDs & weights multipliers (width: 5 columns) */}
        <section className="lg:col-span-5 space-y-6 flex flex-col min-h-0">
          <div className="flex-1 min-h-0">
            <JobPanel
              activeJob={activeJob}
              onJobSelect={handleSelectJob}
              onCustomJobSubmit={handleCustomJobSubmit}
              isAnalyzing={isAnalyzingJob}
            />
          </div>
          <div className="shrink-0">
            <SignalControlPanel
              weights={weights}
              onWeightChange={handleWeightChange}
              filters={filters}
              onFilterChange={setFilters}
              isRecalculating={isRankingCandidates}
            />
          </div>
        </section>

        {/* Right column: Best-fit ranked Shortlist (width: 7 columns) */}
        <section className="lg:col-span-7 flex flex-col bg-black/40 backdrop-blur-md border border-white/10 rounded-2xl shadow-xl overflow-hidden h-full">
          {/* List stats header */}
          <div className="px-6 py-5 border-b border-white/5 bg-black/20 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 shrink-0">
            <div className="flex items-center space-x-2.5">
              <Users className="w-5 h-5 text-cyan-400" />
              <div>
                <h2 className="font-semibold text-white text-sm">Discovered Candidates Shortlist</h2>
                <p className="text-[10.5px] text-slate-400 font-sans mt-0.5">
                  Showing {filteredCandidates.length} of {candidates.length} profiles sorted by blended score.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 self-end sm:self-auto font-mono text-[10px] font-bold text-slate-500">
              <Sliders className="w-3.5 h-3.5 mr-1" /> ACTIVE SCIFI FITTER: 
              <span className="bg-cyan-500/10 text-cyan-300 border border-cyan-500/20 px-1.5 py-0.5 rounded">Semantic {weights.semanticFitWeight}x</span>
              <span className="bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 px-1.5 py-0.5 rounded">Code {weights.technicalAssessmentWeight}x</span>
            </div>
          </div>

          {/* Scrolling List viewport */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4 max-h-[580px] bg-black/10">
            {isRankingCandidates && candidates.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center py-20 text-slate-400 text-xs">
                <Brain className="w-10 h-10 animate-spin text-cyan-400 mb-2 shadow-[0_0_12px_rgba(34,211,238,0.2)]" />
                <span>AI Core compiling profiles and applying signal metrics...</span>
              </div>
            ) : filteredCandidates.length > 0 ? (
              filteredCandidates.map((candidate, idx) => {
                const globalIdx = PRESETCANDIDATES.findIndex(c => c.id === candidate.id);
                return (
                  <CandidateCard
                    key={candidate.id}
                    candidate={candidate}
                    rank={idx + 1}
                    isSelected={selectedCandidate?.id === candidate.id}
                    onSelect={() => setSelectedCandidate(candidate)}
                  />
                );
              })
            ) : (
              <div className="text-center py-16 text-slate-400 bg-white/5 border border-dashed border-white/10 rounded-2xl flex flex-col items-center justify-center">
                <ShieldAlert className="w-9 h-9 text-slate-500 mb-2 animate-bounce" />
                <p className="text-sm font-semibold text-slate-300 mb-1">No candidates match filters</p>
                <p className="text-xs text-slate-500 max-w-sm px-4">
                  Try clearing some quick filters on the left panel (e.g. "90+ top coding score") or adjust outreach speed priorities to expand searches.
                </p>
              </div>
            )}
          </div>
        </section>

      </main>

      {/* Bottom Micro-Bar */}
      <footer className="h-8 bg-black/60 border-t border-white/5 flex items-center px-6 justify-between text-slate-500 z-10 shrink-0">
        <div className="flex gap-6">
          <span className="text-[9px] uppercase font-mono tracking-widest">Latency: 184ms</span>
          <span className="text-[9px] uppercase font-mono tracking-widest">Tokens: 14.2k/s</span>
        </div>
        <div className="text-[9px] uppercase font-mono tracking-widest">System Engine: Localized-LLM-v4.0</div>
      </footer>

      {/* Slide-over details and AI outreach workspace modal */}
      {selectedCandidate && (
        <CandidateDetailsModal
          candidate={selectedCandidate}
          activeJob={activeJob}
          isOpen={!!selectedCandidate}
          onClose={() => setSelectedCandidate(null)}
        />
      )}
    </div>
  );
}
