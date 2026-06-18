import React from 'react';
import { Sliders, Zap, GitBranch, Trophy, Clock, Brain } from 'lucide-react';
import { SignalWeights } from '../types';

interface SignalControlPanelProps {
  weights: SignalWeights;
  onWeightChange: (newWeights: SignalWeights) => void;
  filters: {
    isOpenToWorkOnly: boolean;
    highActivityOnly: boolean;
    highGithubOnly: boolean;
    excellentScoreOnly: boolean;
  };
  onFilterChange: (newFilters: any) => void;
  isRecalculating: boolean;
}

export default function SignalControlPanel({
  weights,
  onWeightChange,
  filters,
  onFilterChange,
  isRecalculating,
}: SignalControlPanelProps) {
  const handleWeightSlider = (key: keyof SignalWeights, value: number) => {
    onWeightChange({
      ...weights,
      [key]: value,
    });
  };

  const handleToggleFilter = (key: string) => {
    onFilterChange({
      ...filters,
      [key]: !filters[key as keyof typeof filters],
    });
  };

  return (
    <div id="signal-control-panel-container" className="bg-white/[0.02] border border-white/5 p-6 rounded-2xl space-y-6 backdrop-blur-md">
      <div className="flex items-center justify-between border-b border-white/5 pb-4">
        <div className="flex items-center space-x-2.5">
          <Sliders className="w-5 h-5 text-cyan-400" />
          <h2 className="font-semibold text-white text-base">Signal Multipliers</h2>
        </div>
        {isRecalculating && (
          <span className="flex items-center space-x-1.5 text-xs text-cyan-300 bg-cyan-500/10 px-2.5 py-1 rounded-full animate-pulse font-medium border border-cyan-500/20">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping"></span>
            <span>AI Tuning...</span>
          </span>
        )}
      </div>

      {/* Slider Grid */}
      <div className="space-y-4">
        {/* Semantic Fit */}
        <div id="weight-slider-semantic">
          <div className="flex justify-between items-center mb-1">
            <label className="text-xs font-semibold text-slate-300 flex items-center space-x-1.5">
              <Brain className="w-3.5 h-3.5 text-cyan-400" />
              <span>Semantic Fit (LLM Scoring)</span>
            </label>
            <span className="text-xs bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 px-2 py-0.5 rounded font-mono font-bold">
              {weights.semanticFitWeight}x
            </span>
          </div>
          <input
            type="range"
            min="1"
            max="5"
            value={weights.semanticFitWeight}
            onChange={(e) => handleWeightSlider('semanticFitWeight', parseInt(e.target.value))}
            className="w-full h-1.5 bg-white/5 rounded-lg appearance-none cursor-pointer accent-cyan-400"
          />
          <p className="text-[10px] text-slate-400 mt-1">Weights deep structural matching of accomplishments & tech skills.</p>
        </div>

        {/* Technical Assessment */}
        <div id="weight-slider-assessment">
          <div className="flex justify-between items-center mb-1">
            <label className="text-xs font-semibold text-slate-300 flex items-center space-x-1.5">
              <Trophy className="w-3.5 h-3.5 text-indigo-400" />
              <span>Coding Assessment Score</span>
            </label>
            <span className="text-xs bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 px-2 py-0.5 rounded font-mono font-bold">
              {weights.technicalAssessmentWeight}x
            </span>
          </div>
          <input
            type="range"
            min="1"
            max="5"
            value={weights.technicalAssessmentWeight}
            onChange={(e) => handleWeightSlider('technicalAssessmentWeight', parseInt(e.target.value))}
            className="w-full h-1.5 bg-white/5 rounded-lg appearance-none cursor-pointer accent-indigo-400"
          />
          <p className="text-[10px] text-slate-400 mt-1 font-sans">Weights testing indices (Algorithms, Systems, Design).</p>
        </div>

        {/* GitHub / Open Source */}
        <div id="weight-slider-github">
          <div className="flex justify-between items-center mb-1">
            <label className="text-xs font-semibold text-slate-300 flex items-center space-x-1.5">
              <GitBranch className="w-3.5 h-3.5 text-emerald-400" />
              <span>GitHub / Open Source Signal</span>
            </label>
            <span className="text-xs bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded font-mono font-bold">
              {weights.githubActivityWeight}x
            </span>
          </div>
          <input
            type="range"
            min="1"
            max="5"
            value={weights.githubActivityWeight}
            onChange={(e) => handleWeightSlider('githubActivityWeight', parseInt(e.target.value))}
            className="w-full h-1.5 bg-white/5 rounded-lg appearance-none cursor-pointer accent-emerald-400"
          />
          <p className="text-[10px] text-slate-400 mt-1">Weights active, public repository contributions & star indexes.</p>
        </div>

        {/* Outreach Response Speed */}
        <div id="weight-slider-speed">
          <div className="flex justify-between items-center mb-1">
            <label className="text-xs font-semibold text-slate-300 flex items-center space-x-1.5">
              <Clock className="w-3.5 h-3.5 text-rose-400" />
              <span>Candidate Outreach Turnaround</span>
            </label>
            <span className="text-xs bg-rose-500/10 text-rose-400 border border-rose-500/20 px-2 py-0.5 rounded font-mono font-bold">
              {weights.engagementSpeedWeight}x
            </span>
          </div>
          <input
            type="range"
            min="1"
            max="5"
            value={weights.engagementSpeedWeight}
            onChange={(e) => handleWeightSlider('engagementSpeedWeight', parseInt(e.target.value))}
            className="w-full h-1.5 bg-white/5 rounded-lg appearance-none cursor-pointer accent-rose-400"
          />
          <p className="text-[10px] text-slate-400 mt-1">Weights how fast candidates respond when outreach is triggered.</p>
        </div>

        {/* Years of Experience */}
        <div id="weight-slider-experience">
          <div className="flex justify-between items-center mb-1">
            <label className="text-xs font-semibold text-slate-300 flex items-center space-x-1.5">
              <Zap className="w-3.5 h-3.5 text-sky-400" />
              <span>Years of Experience Tenure</span>
            </label>
            <span className="text-xs bg-sky-500/10 text-sky-400 border border-sky-500/20 px-2 py-0.5 rounded font-mono font-bold">
              {weights.experienceYearsWeight}x
            </span>
          </div>
          <input
            type="range"
            min="1"
            max="5"
            value={weights.experienceYearsWeight}
            onChange={(e) => handleWeightSlider('experienceYearsWeight', parseInt(e.target.value))}
            className="w-full h-1.5 bg-white/5 rounded-lg appearance-none cursor-pointer accent-sky-400"
          />
          <p className="text-[10px] text-slate-400 mt-1">Weights cumulative industry tenure timeline.</p>
        </div>
      </div>

      {/* Toggle Quick Filters */}
      <div className="border-t border-white/5 pt-5 space-y-3">
        <h3 className="text-xs font-bold text-white tracking-wider uppercase mb-2">Discovery Filters</h3>
        
        <div className="flex items-center justify-between">
          <span className="text-xs text-slate-300 font-medium">Open to Work Only</span>
          <button
            type="button"
            id="filter-toggle-open-to-work"
            onClick={() => handleToggleFilter('isOpenToWorkOnly')}
            className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
              filters.isOpenToWorkOnly ? 'bg-cyan-500' : 'bg-white/10'
            }`}
          >
            <span
              className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                filters.isOpenToWorkOnly ? 'translate-x-4' : 'translate-x-0'
              }`}
            />
          </button>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-xs text-slate-300 font-medium">Highly Active Profiles (&lt; 7 Days)</span>
          <button
            type="button"
            id="filter-toggle-recent-activity"
            onClick={() => handleToggleFilter('highActivityOnly')}
            className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
              filters.highActivityOnly ? 'bg-cyan-500' : 'bg-white/10'
            }`}
          >
            <span
              className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                filters.highActivityOnly ? 'translate-x-4' : 'translate-x-0'
              }`}
            />
          </button>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-xs text-slate-300 font-medium">High GitHub Committer Rating</span>
          <button
            type="button"
            id="filter-toggle-github"
            onClick={() => handleToggleFilter('highGithubOnly')}
            className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
              filters.highGithubOnly ? 'bg-cyan-500' : 'bg-white/10'
            }`}
          >
            <span
              className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                filters.highGithubOnly ? 'translate-x-4' : 'translate-x-0'
              }`}
            />
          </button>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-xs text-slate-300 font-medium">90+ Top Coding Score Only</span>
          <button
            type="button"
            id="filter-toggle-top-score"
            onClick={() => handleToggleFilter('excellentScoreOnly')}
            className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
              filters.excellentScoreOnly ? 'bg-cyan-500' : 'bg-white/10'
            }`}
          >
            <span
              className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                filters.excellentScoreOnly ? 'translate-x-4' : 'translate-x-0'
              }`}
            />
          </button>
        </div>
      </div>
    </div>
  );
}
