import React, { useState, useEffect, useRef } from 'react';
import { X, Sparkles, Send, Mail, Check, Calendar, MapPin, Briefcase, GraduationCap, Trophy, GitBranch, AlertTriangle, ShieldCheck, HelpCircle, Loader2 } from 'lucide-react';
import { Candidate, ChatMessage, JobDescription } from '../types';

interface CandidateDetailsModalProps {
  candidate: Candidate;
  activeJob: JobDescription;
  isOpen: boolean;
  onClose: () => void;
}

type TabType = 'analysis' | 'outreach' | 'screener' | 'journey';

export default function CandidateDetailsModal({
  candidate,
  activeJob,
  isOpen,
  onClose,
}: CandidateDetailsModalProps) {
  const [activeTab, setActiveTab] = useState<TabType>('analysis');
  const [isCopied, setIsCopied] = useState(false);
  const [loadingInsights, setLoadingInsights] = useState(false);
  const [insights, setInsights] = useState<{
    personalizedOutreachEmail: string;
    interviewQuestions: string[];
    behavioralRisks: string[];
  } | null>(null);

  // Chat States
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isSending, setIsSending] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Load insights (Outreach and Interview prep) when candidate changes or tab switches
  useEffect(() => {
    if (!candidate) return;

    // Reset insights when candidate changes
    setInsights(null);
    setMessages([]);

    const fetchInsights = async () => {
      setLoadingInsights(true);
      try {
        const response = await fetch('/api/candidate-insights', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            jdTitle: activeJob.title,
            candidate: candidate,
          }),
        });
        if (response.ok) {
          const data = await response.json();
          setInsights(data);
        }
      } catch (error) {
        console.error('Error fetching insights:', error);
      } finally {
        setLoadingInsights(false);
      }
    };

    fetchInsights();
  }, [candidate, activeJob.title]);

  // Scroll chat messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  if (!isOpen || !candidate) return null;

  const handleCopyOutreach = () => {
    if (!insights?.personalizedOutreachEmail) return;
    navigator.clipboard.writeText(insights.personalizedOutreachEmail);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim() || isSending) return;

    const userMsg: ChatMessage = {
      id: `m-${Date.now()}`,
      sender: 'recruiter',
      text: inputValue,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue('');
    setIsSending(true);

    try {
      const response = await fetch('/api/chat-candidate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          jdText: activeJob.rawText,
          candidate: candidate,
          chatHistory: [...messages, userMsg],
          messageText: userMsg.text,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        const serverMsg: ChatMessage = {
          id: `m-${Date.now() + 1}`,
          sender: 'ai',
          text: data.text,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        };
        setMessages((prev) => [...prev, serverMsg]);
      } else {
        throw new Error('Chat response error');
      }
    } catch (error) {
      console.error('Error calling chat candidate persona:', error);
      const errorMsg: ChatMessage = {
        id: `m-${Date.now() + 1}`,
        sender: 'ai',
        text: `Uh oh, I'm experiencing connectivity issues reaching ${candidate.name}'s virtual profile agent. Please check your network and API key settings!`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div id="details-modal-overlay" className="fixed inset-0 z-50 overflow-hidden flex justify-end">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-[#03070c]/50 backdrop-blur-md transition-opacity"
        onClick={onClose}
      ></div>

      {/* Slide-over Content Container */}
      <div className="relative w-full max-w-3xl h-full bg-[#050914]/98 border-l border-white/10 shadow-2xl flex flex-col z-10 transition-transform">
        
        {/* Modal Header */}
        <div className="p-6 border-b border-white/5 flex items-start justify-between bg-black/40">
          <div className="flex items-center space-x-4">
            <img
              src={candidate.avatar}
              alt={candidate.name}
              referrerPolicy="no-referrer"
              className="w-16 h-16 rounded-2xl object-cover bg-[#070e24] border border-white/10 shadow-lg"
            />
            <div>
              <div className="flex items-center space-x-2">
                <h2 className="text-xl font-bold text-white">{candidate.name}</h2>
                <span className={`px-2.5 py-0.5 text-xs font-bold rounded-full ${
                  candidate.isOpenToWork ? 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/20' : 'bg-white/5 text-slate-400 border border-white/5'
                }`}>
                  {candidate.isOpenToWork ? 'Passive Match (Open)' : 'Active Passive Profile'}
                </span>
              </div>
              <p className="text-sm font-semibold text-cyan-400 mt-0.5">{candidate.title}</p>
              <p className="text-xs text-slate-400 mt-1 flex items-center">
                <MapPin className="w-3.5 h-3.5 mr-1 text-cyan-400/80" />
                {candidate.location} &bull; {candidate.yearsOfExperience}y Professional Tenure
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Dynamic Modal Tabs Navigation */}
        <div className="flex border-b border-white/5 px-6 bg-black/30">
          {[
            { id: 'analysis', label: 'Match Analysis' },
            { id: 'outreach', label: 'Outreach Generator' },
            { id: 'screener', label: 'Pre-Screener Chat' },
            { id: 'journey', label: 'Resumé Journey' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as TabType)}
              className={`py-3 px-4 text-xs font-bold border-b-2 transition-all cursor-pointer ${
                activeTab === tab.id
                  ? 'border-cyan-455/50 border-cyan-400 text-cyan-400'
                  : 'border-transparent text-slate-400 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Dynamic Tabs Content Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          
          {/* 1. MATCH ANALYSIS TAB */}
          {activeTab === 'analysis' && (
            <div className="space-y-6">
              {/* Strengths & Gaps Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* Strengths */}
                <div className="bg-[#0a231c]/30 border border-emerald-500/10 rounded-2xl p-5">
                  <h3 className="text-sm font-bold text-emerald-300 flex items-center mb-3">
                    <ShieldCheck className="w-4 h-4 mr-1.5 text-emerald-400" />
                    Key Sourcing Strengths
                  </h3>
                  <ul className="space-y-2.5">
                    {candidate.assessment?.strengths.map((str, idx) => (
                      <li key={idx} className="flex items-start text-xs text-slate-300 leading-normal">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mr-2.5 mt-1.5 shrink-0"></span>
                        <span>{str}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Gaps */}
                <div className="bg-[#240e16]/30 border border-rose-500/10 rounded-2xl p-5">
                  <h3 className="text-sm font-bold text-rose-300 flex items-center mb-3">
                    <AlertTriangle className="w-4 h-4 mr-1.5 text-rose-450 text-rose-400" />
                    Profile Challenges / Gaps
                  </h3>
                  <ul className="space-y-2.5">
                    {candidate.assessment?.gaps.map((gp, idx) => (
                      <li key={idx} className="flex items-start text-xs text-slate-300 leading-normal">
                        <span className="w-1.5 h-1.5 rounded-full bg-rose-450 bg-rose-400 mr-2.5 mt-1.5 shrink-0"></span>
                        <span>{gp}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Validation Interview Questions */}
              <div className="border border-white/5 rounded-2xl p-5 space-y-3 bg-black/30">
                <h3 className="text-sm font-bold text-white flex items-center pb-2 border-b border-white/5">
                  <HelpCircle className="w-4 h-4 mr-1.5 text-cyan-400" />
                  Sourcing Assessment Focus & Questions
                </h3>
                {loadingInsights ? (
                  <div className="py-8 flex items-center justify-center text-slate-400 text-xs">
                    <Loader2 className="w-5 h-5 animate-spin mr-2 text-cyan-400" />
                    Drafting tailored interview benchmarks...
                  </div>
                ) : insights?.interviewQuestions ? (
                  <div className="space-y-3.5 pt-1">
                    {insights.interviewQuestions.map((q, idx) => (
                      <div key={idx} className="flex items-start space-x-3 bg-white/[0.01] p-3 rounded-xl border border-white/5">
                        <span className="flex items-center justify-center w-5.5 h-5.5 bg-cyan-500/15 text-cyan-300 border border-cyan-550/20 border-cyan-500/30 rounded-lg text-xs font-bold leading-none shrink-0">
                          {idx + 1}
                        </span>
                        <p className="text-xs text-slate-200 leading-relaxed font-sans">{q}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-slate-450 text-slate-400">Unable to load validation questions. Connect Gemini API to generate deep-dives.</p>
                )}
              </div>

              {/* Watch outs / Alert signals */}
              <div className="border border-white/5 rounded-2xl p-5 space-y-3 bg-black/20">
                <h3 className="text-sm font-bold text-slate-200 flex items-center">
                  <AlertTriangle className="w-4 h-4 mr-1.5 text-amber-500" />
                  Recruitment Behavior Risk Audit
                </h3>
                {loadingInsights ? (
                  <div className="w-8 h-4 bg-white/5 rounded animate-pulse"></div>
                ) : insights?.behavioralRisks ? (
                  <ul className="space-y-2">
                    {insights.behavioralRisks.map((risk, idx) => (
                      <li key={idx} className="flex items-start text-xs text-slate-300 leading-relaxed font-sans">
                        <span className="text-amber-400 mr-2 font-bold shrink-0">&bull;</span>
                        <span>{risk}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-xs text-slate-400 font-sans">No immediate alerts identified.</p>
                )}
              </div>
            </div>
          )}

          {/* 2. OUTREACH GENERATOR TAB */}
          {activeTab === 'outreach' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-white/5 pb-3">
                <div>
                  <h3 className="text-sm font-bold text-white flex items-center">
                    <Mail className="w-4 h-4 mr-1.5 text-cyan-400" />
                    Personalized Cold Recruitment Dispatch
                  </h3>
                  <p className="text-[10.5px] text-slate-400 font-sans mt-0.5">References open-source projects or core history to boost response curves.</p>
                </div>
                <button
                  onClick={handleCopyOutreach}
                  disabled={!insights?.personalizedOutreachEmail}
                  className={`text-xs font-bold px-3 py-1.5 rounded-lg border transition-all flex items-center space-x-1.5 cursor-pointer ${
                    isCopied
                      ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/20'
                      : 'bg-white/5 hover:bg-white/10 text-slate-200 border-white/10'
                  }`}
                >
                  {isCopied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Copied Draft</span>
                    </>
                  ) : (
                    <span>Copy Draft</span>
                  )}
                </button>
              </div>

              {loadingInsights ? (
                <div className="py-16 flex flex-col items-center justify-center text-slate-400 text-xs gap-2">
                  <Loader2 className="w-6 h-6 animate-spin text-cyan-400" />
                  <span>Drafting hyper-custom outreach message via Gemini...</span>
                </div>
              ) : insights?.personalizedOutreachEmail ? (
                <div className="bg-black/40 border border-white/5 p-5 rounded-2xl">
                  <pre className="text-xs font-sans text-slate-200 leading-relaxed whitespace-pre-wrap select-all">
                    {insights.personalizedOutreachEmail}
                  </pre>
                </div>
              ) : (
                <div className="text-center py-12 text-slate-400 text-xs">
                  Connect your premium API Key to generate targeted recruitment layouts.
                </div>
              )}
            </div>
          )}

          {/* 3. SCREENER CHAT TAB (Virtual Candidate Persona) */}
          {activeTab === 'screener' && (
            <div className="flex flex-col h-[400px] bg-black/30 border border-white/5 rounded-2xl overflow-hidden shadow-xl">
              
              {/* Chat subheader */}
              <div className="px-4 py-3 bg-[#0b1021] border-b border-white/5 flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-550 bg-emerald-400 animate-pulse"></div>
                  <span className="text-xs font-bold text-white">Chat with {candidate.name}'s Profile Agent</span>
                </div>
                <span className="text-[10px] text-slate-400 font-sans tracking-wide">
                  Model: gemini-3.5-flash
                </span>
              </div>

              {/* Messages viewport */}
              <div className="flex-1 overflow-y-auto p-4 space-y-3.5">
                {/* Intro message */}
                <div className="flex items-start space-x-2 w-4/5 animate-fade-in">
                  <img
                    src={candidate.avatar}
                    alt={candidate.name}
                    referrerPolicy="no-referrer"
                    className="w-7 h-7 rounded-lg object-cover bg-slate-800 shrink-0 border border-white/10"
                  />
                  <div className="bg-[#0b1226]/80 border border-white/5 shadow-md px-3.5 py-2.5 rounded-2xl rounded-tl-none">
                    <p className="text-xs text-slate-200 font-sans leading-relaxed">
                      Hi there! I am {candidate.name}'s automated recruitment screener. I have full knowledge of {candidate.name}'s resume history, past projects, open-source codebases, and technical assessments.
                      <br className="mb-2" />
                      Ask me anything to pre-screen how my background fits your role: <strong>"{activeJob.title}"</strong>!
                    </p>
                  </div>
                </div>

                {/* Logged messages */}
                {messages.map((msg) => {
                  const isUser = msg.sender === 'recruiter';
                  return (
                    <div
                      key={msg.id}
                      className={`flex items-start space-x-2 ${isUser ? 'justify-end' : 'justify-start w-4/5'}`}
                    >
                      {!isUser && (
                        <img
                          src={candidate.avatar}
                          alt={candidate.name}
                          referrerPolicy="no-referrer"
                          className="w-7 h-7 rounded-lg object-cover bg-slate-800 shrink-0 border border-white/10"
                        />
                      )}
                      <div
                        className={`px-3.5 py-2.5 rounded-2xl ${
                          isUser
                            ? 'bg-cyan-500/20 text-white border border-cyan-500/30 rounded-tr-none text-right max-w-[80%]'
                            : 'bg-[#0b1226]/80 border border-white/5 text-slate-200 rounded-tl-none'
                        }`}
                      >
                        <p className="text-xs font-sans leading-relaxed text-left whitespace-pre-wrap">{msg.text}</p>
                        <span className={`block text-[9px] mt-1 font-mono ${isUser ? 'text-cyan-300/80' : 'text-slate-400'}`}>
                          {msg.timestamp}
                        </span>
                      </div>
                    </div>
                  );
                })}

                {/* Thinking indicator */}
                {isSending && (
                  <div className="flex items-start space-x-2 animate-pulse">
                    <img
                      src={candidate.avatar}
                      alt={candidate.name}
                      referrerPolicy="no-referrer"
                      className="w-7 h-7 rounded-lg object-cover bg-slate-800 shrink-0"
                    />
                    <div className="bg-[#0b1226]/80 border border-white/5 p-3 rounded-2xl rounded-tl-none flex items-center space-x-1.5 shadow-xs">
                      <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                      <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                      <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Chat Input form */}
              <form onSubmit={handleSendMessage} className="p-3 border-t border-white/5 bg-[#0b1021] flex items-center gap-2">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder={`Ask about ${candidate.name.split(' ')[0]}'s competence...`}
                  className="flex-1 text-xs px-3 py-2 border border-white/5 bg-white/[0.02] text-white placeholder-slate-500 focus:bg-[#070e24] focus:border-cyan-400 rounded-xl focus:outline-none font-sans"
                />
                <button
                  type="submit"
                  disabled={!inputValue.trim() || isSending}
                  className="bg-cyan-400 hover:bg-cyan-300 text-[#05070a] px-3.5 py-2 rounded-xl transition-all disabled:opacity-50 flex items-center justify-center shrink-0 cursor-pointer font-bold duration-200"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </div>
          )}

          {/* 4. CHRONOLOGICAL JOURNEY TIMELINE */}
          {activeTab === 'journey' && (
            <div className="space-y-6">
              {/* Timeline Header */}
              <div className="border-b border-white/5 pb-3 flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-bold text-white">Chronological Enterprise History</h3>
                  <p className="text-[10.5px] text-slate-400 font-sans mt-0.5">Chronicles past organizational tenures, titles, and scale indicators.</p>
                </div>
                <span className="inline-flex items-center text-[11px] font-bold bg-cyan-500/10 text-cyan-300 border border-cyan-500/20 px-2.5 py-1 rounded-lg">
                  Career Stability Index: High
                </span>
              </div>

              {/* Chronological loop */}
              <div className="relative border-l border-white/5 pl-5 ml-2.5 space-y-6">
                {candidate.history.map((hist, idx) => (
                  <div key={idx} className="relative">
                    {/* Circle timeline decorator */}
                    <span className="absolute -left-[26px] top-1 w-3 h-3 bg-cyan-400 ring-4 ring-cyan-950 rounded-full"></span>
                    
                    <div className="space-y-1">
                      <div className="flex flex-col sm:flex-row items-start sm:items-center sm:justify-between gap-1">
                        <div className="flex items-center space-x-2">
                          <h4 className="text-sm font-bold text-white">{hist.name}</h4>
                          <span className={`text-[9px] font-bold border rounded px-1.5 py-0.5 ${
                            hist.scale === 'Big Tech' ? 'bg-amber-500/10 text-amber-305 text-amber-300 border-amber-500/20' :
                            hist.scale === 'Growth' ? 'bg-cyan-500/10 text-cyan-305 text-cyan-300 border-cyan-500/20' :
                            'bg-white/5 text-slate-350 text-slate-300 border-white/5'
                          }`}>
                            {hist.scale}
                          </span>
                        </div>
                        <span className="text-[11px] font-semibold text-slate-400 font-sans">{hist.years}</span>
                      </div>
                      <p className="text-xs font-semibold text-cyan-400 font-sans">{hist.title}</p>
                      <p className="text-xs text-slate-300 leading-relaxed font-sans pt-1">
                        {hist.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Education and Background details */}
              <div className="border-t border-white/5 pt-5 space-y-3.5">
                <h3 className="text-xs font-bold text-slate-400 tracking-wider uppercase">Credentials & Education</h3>
                <div className="bg-black/30 border border-white/5 rounded-xl p-4 flex items-start space-x-3">
                  <div className="bg-cyan-550/15 bg-cyan-500/10 text-cyan-300 p-2 rounded-lg">
                    <GraduationCap className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white">Academic Background</h4>
                    <p className="text-xs text-slate-300 font-sans mt-0.5">{candidate.education}</p>
                  </div>
                </div>

                <h3 className="text-xs font-bold text-slate-400 tracking-wider uppercase pt-3">Tech Stack Coverage</h3>
                <div className="flex flex-wrap gap-1.5">
                  {candidate.techStack.map((tech, idx) => (
                    <span key={idx} className="text-xs bg-white/[0.02] text-slate-300 border border-white/5 px-3 py-1 rounded-xl font-medium font-mono leading-none">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
}
