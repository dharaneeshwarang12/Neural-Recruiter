export interface CompanyHistory {
  name: string;
  title: string;
  years: string;
  scale: 'Seed Startup' | 'Growth' | 'Enterprise' | 'Big Tech';
  description: string;
}

export interface ActivitySignals {
  lastActiveDaysAgo: number;
  profileActivityIndex: 'High' | 'Medium' | 'Low';
  outreachEngagementSpeed: 'Instant (<1h)' | 'Fast (4-12h)' | 'Moderate (1-2d)' | 'Slow (3d+)';
  gitHubActivity: {
    commitDensity: 'High' | 'Medium' | 'Low' | 'None';
    recentRepos: string[];
    highlightContrib: string; // e.g. "Authored key distributed transactions module"
  };
  technicalAssessment: {
    codingScore: number; // 0-100
    systemDesignScore: number; // 0-100
    problemSolvingScore: number; // 0-100
  };
}

export interface Candidate {
  id: string;
  name: string;
  avatar: string;
  title: string;
  location: string;
  yearsOfExperience: number;
  education: string;
  skills: string[];
  techStack: string[];
  isOpenToWork: boolean;
  history: CompanyHistory[];
  signals: ActivitySignals;
  
  // Dynamically populated by AI ranking
  assessment?: {
    matchScore: number; // 0-100
    breakdown: {
      semanticFit: number; // 0-100
      technicalSignals: number; // 0-100
      behavioralSignals: number; // 0-100
    };
    strengths: string[];
    gaps: string[];
    synthesizedReason: string;
  };
}

export interface JobDescription {
  id: string;
  title: string;
  department: string;
  rawText: string;
  parsedAnalysis?: {
    keyRequirements: string[];
    implicitTraits: string[];
    optimalExperience: string;
    criticalSignals: string[];
    domainContext: string;
  };
}

export interface SignalWeights {
  semanticFitWeight: number; // 1 to 5
  experienceYearsWeight: number; // 1 to 5
  githubActivityWeight: number; // 1 to 5
  technicalAssessmentWeight: number; // 1 to 5
  engagementSpeedWeight: number; // 1 to 5
}

export interface ChatMessage {
  id: string;
  sender: 'recruiter' | 'ai';
  text: string;
  timestamp: string;
}
