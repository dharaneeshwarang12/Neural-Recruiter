import React from 'react';
import { MapPin, Briefcase, Zap, GitCommit, ChevronRight, GraduationCap, CheckCircle, Award, Sparkles, MessageSquare } from 'lucide-react';
import { Candidate } from '../types';

interface CandidateCardProps {
  key?: string;
  candidate: Candidate;
  rank: number;
  isSelected: boolean;
  onSelect: () => void;
}

export default function CandidateCard({
  candidate,
  rank,
  isSelected,
  onSelect,
}: CandidateCardProps) {
  const score = candidate.assessment?.matchScore || 0;
  const breakdown = candidate.assessment?.breakdown;

  // Compute color based on score
  const getScoreColor = (sc: number) => {
    if (sc >= 90) return 'text-cyan-400 bg-cyan-950/30 border-cyan-500/20 shadow-[0_0_12px_rgba(34,211,238,0.1)]';
    if (sc >= 75) return 'text-indigo-400 bg-indigo-950/30 border-indigo-500/20';
    if (sc >= 50) return 'text-sky-400 bg-sky-950/30 border-sky-500/20';
    return 'text-slate-400 bg-white/5 border-white/5';
  };

  const getScoreDotColor = (sc: number) => {
    if (sc >= 90) return 'bg-cyan-400';
    if (sc >= 75) return 'bg-indigo-400';
    if (sc >= 50) return 'bg-sky-400';
    return 'bg-slate-500';
  };

  return (
    <div
      onClick={onSelect}
      id={`candidate-card-${candidate.id}`}
      className={`group relative p-5 rounded-2xl border transition-all duration-300 cursor-pointer flex flex-col md:flex-row items-start md:items-center justify-between gap-4 overflow-hidden ${
        isSelected
          ? 'bg-gradient-to-r from-white/5 to-transparent border-cyan-500/50 shadow-lg shadow-cyan-500/5'
          : 'bg-white/[0.02] border-white/5 hover:border-white/10 hover:bg-white/[0.04]'
      }`}
    >
      {/* Absolute indicator line */}
      <div className={`absolute -left-1 top-1/2 -translate-y-1/2 w-1 h-12 bg-cyan-400 rounded-full transition-all duration-350 ${isSelected ? 'opacity-100 scale-y-100' : 'opacity-0 scale-y-50'}`}></div>

      {/* Absolute positioning Rank Tag */}
      <div className="absolute top-0 left-0 bg-white/10 border-r border-b border-white/10 text-slate-300 font-mono text-[9px] font-bold px-2 py-0.5 rounded-br-xl shadow-xs">
        0{rank}
      </div>

      {/* Profile Column */}
      <div className="flex items-start space-x-4 max-w-full md:max-w-[40%] mt-2 md:mt-0">
        <div className="relative shrink-0 mt-1">
          <img
            src={candidate.avatar}
            alt={candidate.name}
            referrerPolicy="no-referrer"
            className="w-12 h-12 rounded-xl object-cover bg-slate-800 border border-white/10"
          />
          {candidate.isOpenToWork && (
            <span
              id={`open-to-work-${candidate.id}`}
              className="absolute -bottom-1 -right-1 bg-cyan-400 border-2 border-[#05070a] w-4.5 h-4.5 rounded-full flex items-center justify-center shadow-[0_0_8px_rgba(34,211,238,0.5)]"
              title="Open-to-work signal actively broadcasted"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse"></span>
            </span>
          )}
        </div>

        <div className="space-y-1 overflow-hidden">
          <div className="flex items-center space-x-2">
            <h3 className="font-bold text-white text-sm leading-tight truncate group-hover:text-cyan-400 transition-colors">
              {candidate.name}
            </h3>
            {score >= 90 && (
              <span className="bg-amber-500/10 text-amber-300 border border-amber-500/20 text-[9px] font-extrabold px-1.5 py-0.5 rounded tracking-wide uppercase flex items-center shrink-0">
                <Award className="w-2.5 h-2.5 mr-0.5" /> ROCKSTAR
              </span>
            )}
          </div>
          <p className="text-xs text-slate-300 font-medium truncate leading-none">
            {candidate.title}
          </p>
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] text-slate-400 pt-0.5">
            <span className="flex items-center">
              <MapPin className="w-3.5 h-3.5 text-slate-500 mr-1 shrink-0" />
              <span className="truncate">{candidate.location}</span>
            </span>
            <span className="text-white/10">•</span>
            <span className="flex items-center shrink-0">
              <Briefcase className="w-3.5 h-3.5 text-slate-500 mr-1 shrink-0" />
              <span>{candidate.yearsOfExperience}y Exp</span>
            </span>
          </div>

          {/* Current Experience detail */}
          {candidate.history && candidate.history[0] && (
            <div className="text-[10.5px] text-slate-400 flex items-center pt-1.5 font-sans">
              <span className="font-semibold text-slate-300 shrink-0">Latest:</span>
              <span className="truncate ml-1">{candidate.history[0].title} at {candidate.history[0].name}</span>
            </div>
          )}
        </div>
      </div>

      {/* Signal metrics display */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-5 shrink-0 flex-1 justify-end w-full md:w-auto">
        
        {/* Dynamic score pill */}
        <div className="flex items-center space-x-3.5 sm:border-r sm:border-white/5 pr-0 sm:pr-5 shrink-0">
          <div className={`border px-3.5 py-2 rounded-xl text-center flex flex-col justify-center min-w-[76px] ${getScoreColor(score)}`}>
            <span className="text-[9px] font-bold uppercase tracking-wider opacity-60 leading-none">Neural Fit</span>
            <span className="text-xl font-bold font-mono tracking-tight mt-1 leading-none">{score}</span>
          </div>

          <div className="space-y-1.5 w-28 sm:w-24">
            <div className="flex items-center justify-between text-[10px] text-slate-400">
              <span>Semantic Fit</span>
              <span className="font-mono text-cyan-400 font-bold">{breakdown?.semanticFit || 0}%</span>
            </div>
            <div className="w-full bg-white/5 h-1 rounded-full overflow-hidden">
              <div 
                className="bg-cyan-400 h-full rounded-full transition-all duration-500 shadow-[0_0_8px_rgba(34,211,238,0.5)]" 
                style={{ width: `${breakdown?.semanticFit || 0}%` }}
              ></div>
            </div>

            <div className="flex items-center justify-between text-[10px] text-slate-400">
              <span>Technical Fit</span>
              <span className="font-mono text-indigo-400 font-bold">{breakdown?.technicalSignals || 0}%</span>
            </div>
            <div className="w-full bg-white/5 h-1 rounded-full overflow-hidden">
              <div 
                className="bg-indigo-400 h-full rounded-full transition-all duration-500 shadow-[0_0_8px_rgba(99,102,241,0.5)]" 
                style={{ width: `${breakdown?.technicalSignals || 0}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* Highlighted Signal Badges */}
        <div className="flex flex-col gap-1.5 flex-1 min-w-[130px] sm:min-w-[160px] max-w-full md:max-w-[260px]">
          <div className="flex flex-wrap gap-1.5">
            {/* Outreach responsiveness badge */}
            <span className="inline-flex items-center text-[10px] bg-rose-500/10 text-rose-300 border border-rose-500/20 px-2.5 py-0.5 rounded-md font-medium leading-none shrink-0">
              <span className="w-1.5 h-1.5 rounded-full bg-rose-400 mr-1.5 animate-ping"></span>
              <span>Engage: {candidate.signals.outreachEngagementSpeed}</span>
            </span>

            {/* GitHub density badge */}
            {candidate.signals.gitHubActivity.commitDensity !== 'None' && (
              <span className="inline-flex items-center text-[10px] bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 px-2.5 py-0.5 rounded-md font-medium leading-none shrink-0 animate-pulse">
                <GitCommit className="w-3 h-3 text-emerald-400 mr-1" />
                <span>GitHub: {candidate.signals.gitHubActivity.commitDensity}</span>
              </span>
            )}
          </div>

          {/* Core tech tags matching */}
          <div className="flex flex-wrap gap-1 max-h-[38px] overflow-hidden pt-1">
            {candidate.skills.slice(0, 4).map((skill, idx) => (
              <span key={idx} className="text-[9.5px] bg-white/5 text-slate-300 border border-white/5 px-2 py-0.5 rounded font-sans">
                {skill}
              </span>
            ))}
            {candidate.skills.length > 4 && (
              <span className="text-[9.5px] text-slate-500 font-semibold px-1 py-0.5">
                +{candidate.skills.length - 4} more
              </span>
            )}
          </div>
        </div>

      </div>

      {/* Recruiter selection toggle right arrow */}
      <div className="shrink-0 flex items-center justify-end pl-2 sm:border-l sm:border-white/5 py-1">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onSelect();
          }}
          className={`p-2 rounded-xl transition-all border ${
            isSelected
              ? 'bg-cyan-500 text-[#05070a] border-cyan-400 font-bold shadow-lg shadow-cyan-500/20'
              : 'bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white border-white/5'
          }`}
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Explainer Summary underlay banner */}
      {candidate.assessment?.synthesizedReason && (
        <div className="w-full border-t border-white/5 pt-3 mt-3 md:hidden overflow-hidden">
          <p className="text-[10.5px] leading-normal text-slate-400 font-sans flex items-start italic">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400 mr-1.5 shrink-0 mt-0.5" />
            <span>{candidate.assessment.synthesizedReason}</span>
          </p>
        </div>
      )}
    </div>
  );
}
