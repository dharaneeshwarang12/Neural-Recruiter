import React, { useState } from 'react';
import { Briefcase, Sparkles, Brain, PlusCircle, CheckCircle, HelpCircle, FileText, Globe } from 'lucide-react';
import { JobDescription } from '../types';
import { PRESETJOBS } from '../data/presets';

interface JobPanelProps {
  activeJob: JobDescription;
  onJobSelect: (job: JobDescription) => void;
  onCustomJobSubmit: (title: string, rawText: string) => void;
  isAnalyzing: boolean;
}

export default function JobPanel({
  activeJob,
  onJobSelect,
  onCustomJobSubmit,
  isAnalyzing,
}: JobPanelProps) {
  const [isCreatingCustom, setIsCreatingCustom] = useState(false);
  const [customTitle, setCustomTitle] = useState('');
  const [customText, setCustomText] = useState('');

  const handleCreateCustom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customTitle.trim() || !customText.trim()) return;
    onCustomJobSubmit(customTitle, customText);
    setIsCreatingCustom(false);
    setCustomTitle('');
    setCustomText('');
  };

  const parsed = activeJob.parsedAnalysis;

  return (
    <div id="job-panel-container" className="bg-white/[0.02] border border-white/5 rounded-2xl overflow-hidden flex flex-col h-full backdrop-blur-md">
      {/* Selector Header */}
      <div className="p-6 border-b border-white/5 bg-black/30">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2.5">
            <Briefcase className="w-5 h-5 text-cyan-400" />
            <h2 className="font-semibold text-white text-base">Target Role</h2>
          </div>
          <button
            onClick={() => setIsCreatingCustom(!isCreatingCustom)}
            className="text-xs font-semibold text-cyan-400 hover:text-cyan-300 flex items-center space-x-1 transition-colors cursor-pointer"
          >
            <PlusCircle className="w-4 h-4" />
            <span>{isCreatingCustom ? 'Discard' : 'New Custom JD'}</span>
          </button>
        </div>

        {/* Dynamic Preset Cards */}
        {!isCreatingCustom ? (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {PRESETJOBS.map((job) => {
              const isActive = job.id === activeJob.id;
              return (
                <button
                  key={job.id}
                  id={`preset-job-button-${job.id}`}
                  onClick={() => onJobSelect(job)}
                  className={`text-left p-3.5 rounded-xl border transition-all duration-300 relative overflow-hidden flex flex-col justify-between h-[88px] cursor-pointer ${
                    isActive
                      ? 'border-cyan-500/50 bg-gradient-to-r from-cyan-950/20 to-indigo-950/20 text-white shadow-lg shadow-cyan-500/5'
                      : 'border-white/5 bg-white/[0.02] hover:border-white/10 hover:bg-white/[0.04]'
                  }`}
                >
                  <div className="absolute top-0 right-0 w-16 h-16 bg-cyan-400/5 rounded-full -mr-6 -mt-6"></div>
                  <span className="text-[10px] font-bold text-cyan-400/80 tracking-wider uppercase">
                    {job.department}
                  </span>
                  <span className="text-xs font-bold text-slate-100 line-clamp-2 mt-1">
                    {job.title}
                  </span>
                </button>
              );
            })}
          </div>
        ) : (
          <form onSubmit={handleCreateCustom} className="space-y-3.5 bg-black/40 p-4 rounded-xl border border-dashed border-white/10">
            <div>
              <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wide mb-1">Custom Role Title</label>
              <input
                type="text"
                required
                value={customTitle}
                onChange={(e) => setCustomTitle(e.target.value)}
                placeholder="e.g. Principal Lead Architect (Rust & WASM)"
                className="w-full text-xs px-3 py-2 border border-white/5 rounded-lg focus:outline-none focus:border-cyan-400 bg-white/[0.02] text-white"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wide mb-1">Nuanced Job Description</label>
              <textarea
                required
                rows={4}
                value={customText}
                onChange={(e) => setCustomText(e.target.value)}
                placeholder="Include background specs, explicit tech stack requirements, unstated softer traits needed, and desired performance signals..."
                className="w-full text-xs px-3 py-2 border border-white/5 rounded-lg focus:outline-none focus:border-cyan-400 bg-white/[0.02] text-white font-sans"
              />
            </div>
            <div className="flex justify-end space-x-2">
              <button
                type="button"
                onClick={() => setIsCreatingCustom(false)}
                className="text-xs text-slate-400 bg-white/5 hover:bg-white/10 px-3.5 py-1.5 rounded-lg transition-colors font-medium cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="text-xs text-[#05070a] bg-cyan-400 hover:bg-cyan-300 font-semibold px-3.5 py-1.5 rounded-lg shadow-md transition-colors cursor-pointer"
              >
                Analyze & Save Role
              </button>
            </div>
          </form>
        )}
      </div>

      {/* Content Columns: Raw Text vs AI Mindmap Parser */}
      <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-white/5 flex-1 overflow-auto">
        
        {/* Raw text */}
        <div className="p-6 flex flex-col">
          <div className="flex items-center space-x-1.5 mb-3">
            <FileText className="w-4 h-4 text-cyan-400" />
            <h3 className="text-xs font-bold text-slate-400 tracking-wider uppercase">Active Specifications</h3>
          </div>
          <div className="border border-white/5 rounded-xl bg-black/40 p-4 flex-1 h-[250px] overflow-y-auto">
            <h4 className="text-sm font-bold text-white mb-2">{activeJob.title}</h4>
            <p className="text-xs leading-relaxed text-slate-300 whitespace-pre-wrap font-sans">
              {activeJob.rawText}
            </p>
          </div>
        </div>

        {/* AI Mindmap Parser */}
        <div className="p-6 flex flex-col bg-black/20">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center space-x-2">
              <Sparkles className="w-4 h-4 text-cyan-400 animate-pulse" />
              <h3 className="text-xs font-bold text-slate-300 tracking-wider uppercase flex items-center">
                <span>Gemini Parser Mindmap</span>
              </h3>
            </div>
            {isAnalyzing && (
              <span className="text-[10px] text-cyan-300 animate-pulse bg-cyan-500/10 px-2 py-0.5 rounded-full font-medium border border-cyan-500/20">
                Sourcing signals...
              </span>
            )}
          </div>

          <div className="space-y-4 flex-1 overflow-y-auto max-h-[290px]">
            {parsed ? (
              <div className="space-y-3.5">
                {/* Domain Context */}
                <div className="p-3 bg-white/[0.01] border border-white/5 rounded-xl shadow-xs">
                  <span className="text-[10px] font-bold text-cyan-400 tracking-wide uppercase flex items-center mb-1">
                    <Globe className="w-3 h-3 mr-1" /> Domain Landscape Context
                  </span>
                  <p className="text-xs text-slate-300 leading-normal font-sans italic">
                    "{parsed.domainContext}"
                  </p>
                </div>

                {/* Requirements Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {/* Explicit requirements */}
                  <div className="p-3.5 bg-cyan-950/25 border border-cyan-500/10 rounded-xl">
                    <span className="text-[10px] font-bold text-cyan-400 tracking-wide uppercase flex items-center mb-2">
                      <Brain className="w-3 h-3 mr-1" /> Explicit Criteria
                    </span>
                    <ul className="space-y-1.5">
                      {parsed.keyRequirements.map((req, idx) => (
                        <li key={idx} className="flex items-start text-[11px] text-slate-300 leading-normal font-sans">
                          <CheckCircle className="w-3 h-3 text-cyan-400 mr-1.5 mt-0.5 shrink-0" />
                          <span>{req}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Implicit Soft traits */}
                  <div className="p-3.5 bg-indigo-950/25 border border-indigo-500/10 rounded-xl">
                    <span className="text-[10px] font-bold text-indigo-300 tracking-wide uppercase flex items-center mb-2">
                      <Sparkles className="w-3 h-3 mr-1" /> Implicit Soft Traits
                    </span>
                    <ul className="space-y-1.5">
                      {parsed.implicitTraits.map((trait, idx) => (
                        <li key={idx} className="flex items-start text-[11px] text-slate-300 leading-normal font-sans">
                          <CheckCircle className="w-3 h-3 text-indigo-400 mr-1.5 mt-0.5 shrink-0" />
                          <span>{trait}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Optimal Experience */}
                <div className="p-3 bg-white/[0.01] border border-white/5 rounded-xl shadow-xs flex items-start space-x-2.5">
                  <div className="bg-sky-500/10 text-sky-300 p-1.5 rounded-lg shrink-0">
                    <Briefcase className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <h5 className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Target Profile Tenure</h5>
                    <p className="text-xs text-slate-300 mt-0.5 font-sans leading-snug">
                      {parsed.optimalExperience}
                    </p>
                  </div>
                </div>

                {/* Critical signals */}
                <div className="p-3 bg-white/[0.01] border border-white/5 rounded-xl shadow-xs flex items-start space-x-2.5">
                  <div className="bg-rose-500/10 text-rose-300 p-1.5 rounded-lg shrink-0">
                    <Brain className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <h5 className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Highly-weighted Sourcing Signals</h5>
                    <div className="mt-1 flex flex-wrap gap-1.5">
                      {parsed.criticalSignals.map((sig, idx) => (
                        <span key={idx} className="text-[10px] bg-rose-500/10 text-rose-300 px-2 py-0.5 rounded border border-rose-500/20 font-sans">
                          {sig}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center py-12 text-center text-slate-400 bg-white/[0.01] border border-dashed border-white/10 rounded-xl">
                <HelpCircle className="w-9 h-9 mb-2 text-slate-500 animate-pulse" />
                <p className="text-xs font-semibold text-slate-300">Discovery Engine Ready</p>
                <p className="text-[10px] text-slate-500 mt-0.5 max-w-[200px]">Select or submit a job description to trigger advanced semantic mapping.</p>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
