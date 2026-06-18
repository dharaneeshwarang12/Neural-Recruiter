import { Candidate, JobDescription, SignalWeights } from '../types';

export const DEFAULTSIGNALWEIGHTS: SignalWeights = {
  semanticFitWeight: 4,
  experienceYearsWeight: 2,
  githubActivityWeight: 3,
  technicalAssessmentWeight: 4,
  engagementSpeedWeight: 3,
};

export const PRESETJOBS: JobDescription[] = [
  {
    id: 'job-1',
    title: 'Staff Distributed Systems Engineer (Rust)',
    department: 'Infrastructure Core',
    rawText: `We are building a next-generation high-throughput database engine. 
Role details:
- Focus on low-latency state-machine replication, custom consensus (Raft/Paxos variants), and high-performance I/O patterns.
- Strong memory management background in Rust; must avoid GC penalties and write highly safe multi-threaded code.
- Deep familiarity with lock-free data structures, ring buffers, and network communication layers (Tokio or raw epoll).
- Looking for active signal of open source contribution to distributed storage, consensus libraries, or high-performance networking engines. We prioritize practical proof of work above high school pedigree.`
  },
  {
    id: 'job-2',
    title: 'Senior growth Product Manager (Fintech)',
    department: 'Lending & Conversion Growth',
    rawText: `Seeking a highly quantitative Growth PM to optimize our digital lending onboarding funnel.
Role details:
- Core mission is to increase sign-up-to-loan-origination rates through extreme A/B testing, micro-conversion optimizations, and credit-score presentation refinements.
- Must possess direct Fintech lending, digital credit cards, or buy-now-pay-later (BNPL) background. Relies on understanding credit-checking mechanics and user risk profiles.
- Must be hands-on with data analysis: writing native SQL queries directly to pull cohort data, not just relying on dashboards.
- Highly interactive and responsive candidate speed is essential: we move incredibly fast. Open and collaborative communication is key.`
  },
  {
    id: 'job-3',
    title: 'Lead Clinical AI Researcher (Bio-NLP)',
    department: 'R&D Clinical Intelligence',
    rawText: `We are pioneering medical note summarization models for intensive care clinical doctors.
Role details:
- Designing custom Fine-Tuning pipelines for massive medical LLMs specifically focused on unstructured clinic notes, medical terminology (SNOMED-CT, RxNorm, ICD-10).
- Expertise in clinical validation, bias correction in safety-critical diagnostic prompts, and understanding clinical triage workflows.
- PhD or equivalent research caliber in Bioinformatics, Biomedical ML, or Medicine + Computer Science.
- Requires candidate with high professional accuracy and alignment to research safety standards. Pedigree or research paper publications in medical journals is a major signal.`
  }
];

export const PRESETCANDIDATES: Candidate[] = [
  {
    id: 'cand-1',
    name: 'Alex Rivers',
    avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=120',
    title: 'Senior Systems Engineer',
    location: 'Seattle, WA (Remote)',
    yearsOfExperience: 8,
    education: 'BS in Computer Science, University of Washington',
    skills: ['Rust', 'Distributed Systems', 'C++', 'Raft Consensus', 'Tokio', 'Memory Management', 'gRPC', 'Linux eBPF'],
    techStack: ['Rust', 'C++', 'Go', 'Kubernetes', 'Docker', 'RocksDB'],
    isOpenToWork: true,
    history: [
      {
        name: 'ScyllaDB Inc.',
        title: 'Core Systems Developer',
        years: '2023 - Present',
        scale: 'Growth',
        description: 'Optimized high-concurrency log placement engines and distributed write pipelines using Rust. Reduced tail-latencies of replica nodes by 35% through custom lock-free memory rings.'
      },
      {
        name: 'Cockroach Labs',
        title: 'Distributed Storage Engineer',
        years: '2020 - 2023',
        scale: 'Growth',
        description: 'Contributed directly to the SQL replica and Raft consensus layer. Implemented batch pre-commit protocols supporting faster WAN clustering setups.'
      }
    ],
    signals: {
      lastActiveDaysAgo: 2,
      profileActivityIndex: 'High',
      outreachEngagementSpeed: 'Instant (<1h)',
      gitHubActivity: {
        commitDensity: 'High',
        recentRepos: ['raft-consensus-rs', 'lockfree-ringbuf', 'tokio-epoll-experiment'],
        highlightContrib: 'Creator of raft-consensus-rs (640+ stars), an open-source bare-metal implementation of state-machine replication.'
      },
      technicalAssessment: {
        codingScore: 98,
        systemDesignScore: 95,
        problemSolvingScore: 97
      }
    }
  },
  {
    id: 'cand-2',
    name: 'Sarah Jenkins',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=120',
    title: 'Senior Growth & Funnel PM',
    location: 'San Francisco, CA (Hybrid)',
    yearsOfExperience: 6,
    education: 'BS in Economics & Analytics, Wharton School',
    skills: ['A/B Testing', 'Growth Loop Strategy', 'Data Analytics', 'Fintech Lending', 'SQL', 'PostgreSQL', 'User Funnel Optimization', 'Amplitude', 'Stripe Integration'],
    techStack: ['Amplitude', 'SQL', 'Mixpanel', 'Figma', 'Python', 'Jira'],
    isOpenToWork: true,
    history: [
      {
        name: 'Affirm',
        title: 'Lead Product Manager - Checkout Growth',
        years: '2022 - Present',
        scale: 'Enterprise',
        description: 'Owned BNPL micro-payments onboarding funnel. Increased checkout conversion rate by 4.2% and expanded consumer lending originations by $80M through score presentation UX updates and interactive term sliders.'
      },
      {
        name: 'Stripe',
        title: 'Growth PM - Capital Products',
        years: '2020 - 2022',
        scale: 'Big Tech',
        description: 'Ran cohort segmentation models for merchant micro-loans checkout. Designed self-serve credit application forms using custom SQL-built cohorts to optimize approval response curves.'
      }
    ],
    signals: {
      lastActiveDaysAgo: 1,
      profileActivityIndex: 'High',
      outreachEngagementSpeed: 'Fast (4-12h)',
      gitHubActivity: {
        commitDensity: 'Low',
        recentRepos: ['sql-cohort-extractor', 'fintech-growth-calculators'],
        highlightContrib: 'Shares public scripts for credit assessment UX cohort mapping and funnel telemetry simulations.'
      },
      technicalAssessment: {
        codingScore: 82,
        systemDesignScore: 91,
        problemSolvingScore: 88
      }
    }
  },
  {
    id: 'cand-3',
    name: 'Dr. Elena Rostova',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=120',
    title: 'Principal Biomedical ML Researcher',
    location: 'Boston, MA (Onsite)',
    yearsOfExperience: 10,
    education: 'MD / PhD in Clinical Informatics, Harvard Medical School & MIT',
    skills: ['Biomedical NLP', 'Clinical Language Models', 'Bio-Transformers', 'SNOMED-CT', 'Information Extraction', 'Python', 'PyTorch', 'HIPAA Validation'],
    techStack: ['PyTorch', 'HuggingFace', 'Python', 'Medical Knowledge Graphs', 'AWS Bedrock', 'SQL'],
    isOpenToWork: false,
    history: [
      {
        name: 'Mayo Clinic Center for AI',
        title: 'Lead Medical NLP Research Scientist',
        years: '2021 - Present',
        scale: 'Enterprise',
        description: 'Designed internal fine-tuning processes for large clinical note summarizers. Published 3 peer-reviewed validation papers in Lancet Digital Health on automated safety-critical EHR text Extraction.'
      },
      {
        name: 'Flatiron Health',
        title: 'Oncology NLP Scientist',
        years: '2016 - 2021',
        scale: 'Growth',
        description: 'Developed automated EHR cohort matchers for clinical trials. Extracted unstructured metastatic disease mentions from pathology narratives with 94.2% F1 precision score.'
      }
    ],
    signals: {
      lastActiveDaysAgo: 12,
      profileActivityIndex: 'Medium',
      outreachEngagementSpeed: 'Slow (3d+)',
      gitHubActivity: {
        commitDensity: 'Medium',
        recentRepos: ['snomed-fhir-linker', 'ehr-summarizer-eval'],
        highlightContrib: 'Lead contributor to medical graph libraries. Maintains clinical prompt validation metrics benchmark framework used by 12 research labs.'
      },
      technicalAssessment: {
        codingScore: 78,
        systemDesignScore: 96,
        problemSolvingScore: 94
      }
    }
  },
  {
    id: 'cand-4',
    name: 'Devansh Gupta',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=120',
    title: 'Full-Stack Software Engineer',
    location: 'Austin, TX (Remote)',
    yearsOfExperience: 5,
    education: 'BS in Computer Science, UT Austin',
    skills: ['JavaScript', 'TypeScript', 'Node.js', 'React', 'Go', 'PostgreSQL', 'Docker', 'API Design', 'AWS'],
    techStack: ['React', 'Node.js', 'Go', 'Express', 'PostgreSQL', 'Docker', 'TailwindCSS'],
    isOpenToWork: true,
    history: [
      {
        name: 'Retool',
        title: 'Product Engineer',
        years: '2022 - Present',
        scale: 'Growth',
        description: 'Built customizable enterprise data visualization widgets and admin CRUD panel grids in React and TypeScript. Improved page load efficiency by 40% using component caching.'
      },
      {
        name: 'Bill.com',
        title: 'Software Engineer II',
        years: '2021 - 2022',
        scale: 'Enterprise',
        description: 'Developed web billing history portals and invoice payment screens. Interacted with standard banking schemas. Worked on API wrappers for quick database transfers.'
      }
    ],
    signals: {
      lastActiveDaysAgo: 3,
      profileActivityIndex: 'High',
      outreachEngagementSpeed: 'Instant (<1h)',
      gitHubActivity: {
        commitDensity: 'Medium',
        recentRepos: ['retool-dynamic-grid', 'go-simple-billing'],
        highlightContrib: 'Active on front-end libraries. Focuses mostly on rich dashboards, interactive UI state managers and generic boilerplate connectors.'
      },
      technicalAssessment: {
        codingScore: 89,
        systemDesignScore: 81,
        problemSolvingScore: 85
      }
    }
  },
  {
    id: 'cand-5',
    name: 'Chloe Miller',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=120',
    title: 'C++ Systems Programmer',
    location: 'Chicago, IL (Hybrid)',
    yearsOfExperience: 4,
    education: 'MS in Computing Systems, Georgia Tech',
    skills: ['C++', 'Rust', 'Operating Systems', 'Memory Safety', 'Concurrency', 'Compiler Construction', 'Multithreading', 'gdb'],
    techStack: ['C++', 'Rust', 'CMake', 'Linux', 'Git', 'LLDB'],
    isOpenToWork: true,
    history: [
      {
        name: 'CME Group',
        title: 'C++ High-Frequency Trading Developer',
        years: '2023 - Present',
        scale: 'Enterprise',
        description: 'Maintained low-latency direct market exchange connectivity codebases in modern C++. Engineered optimal memory layout schemas for super-fast stock feed processing.'
      },
      {
        name: 'Intel Corporation',
        title: 'Firmware & Compiler Intern',
        years: '2022 - 2022',
        scale: 'Big Tech',
        description: 'Created register-allocation logic extensions in LLVM. Studied custom hardware-bound execution loops and system architecture registers.'
      }
    ],
    signals: {
      lastActiveDaysAgo: 5,
      profileActivityIndex: 'Medium',
      outreachEngagementSpeed: 'Moderate (1-2d)',
      gitHubActivity: {
        commitDensity: 'Medium',
        recentRepos: ['mini-compiler-cpp', 'learning-rust-concurrency'],
        highlightContrib: 'Sharing educational compiler components. Currently active in rebuilding core C++ network packet parsers in Rust.'
      },
      technicalAssessment: {
        codingScore: 95,
        systemDesignScore: 85,
        problemSolvingScore: 92
      }
    }
  },
  {
    id: 'cand-6',
    name: 'Marcus Thorne',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=120',
    title: 'Principal Systems Architect',
    location: 'New York, NY (Onsite / Remote)',
    yearsOfExperience: 12,
    education: 'BS in Computer Engineering, Carnegie Mellon University',
    skills: ['Distributed Databases', 'Paxos', 'Raft Consensus', 'Go', 'Rust', 'Linux Kernel', 'File Systems', 'Architecture Modeling'],
    techStack: ['Go', 'Rust', 'Linux', 'Kubernetes', 'gRPC', 'RocksDB'],
    isOpenToWork: false,
    history: [
      {
        name: 'HashiCorp',
        title: 'Principal Engineer - Consul Team',
        years: '2021 - 2024',
        scale: 'Enterprise',
        description: 'Directly maintained the core distributed clustering and Raft consensus engines powering Consul state replication across multi-region hybrid clouds. Authored partition healing fixes.'
      },
      {
        name: 'Amazon Web Services',
        title: 'Sr. Staff Engineer - DynamoDB team',
        years: '2016 - 2021',
        scale: 'Big Tech',
        description: 'Led technical definition for next-gen scalable storage metadata registries using Paxos replication. Co-authored internal whitepapers on hardware-accelerated consensus nodes.'
      }
    ],
    signals: {
      lastActiveDaysAgo: 30,
      profileActivityIndex: 'Low',
      outreachEngagementSpeed: 'Slow (3d+)',
      gitHubActivity: {
        commitDensity: 'High',
        recentRepos: ['distributed-state-paper-ref', 'custom-raft-go'],
        highlightContrib: 'Co-creator of early cluster consensus modeling simulators. Highly revered in distributed systems communities, rarely answers basic cold emails.'
      },
      technicalAssessment: {
        codingScore: 99,
        systemDesignScore: 99,
        problemSolvingScore: 98
      }
    }
  },
  {
    id: 'cand-7',
    name: 'Liam O\'Connor',
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=120',
    title: 'Product Manager',
    location: 'Boston, MA (Hybrid)',
    yearsOfExperience: 5,
    education: 'BA in Marketing, Boston University',
    skills: ['E-commerce PM', 'Agile Product Management', 'UX/UI Wireframing', 'Marketing Strategy', 'Customer Research', 'Jira', 'Analytics Dashboards'],
    techStack: ['Jira', 'Confluence', 'Figma', 'Google Analytics', 'SQL (Basic)'],
    isOpenToWork: true,
    history: [
      {
        name: 'Wayfair',
        title: 'Growth PM - Mobile app Checkout',
        years: '2023 - Present',
        scale: 'Enterprise',
        description: 'Managed product discovery cycle for digital storefront updates and shopping cart layout tests on mobile. Coordinated with marketing to design promotional voucher notifications.'
      },
      {
        name: 'HubSpot',
        title: 'Associate PM - Email Campaigns',
        years: '2021 - 2023',
        scale: 'Enterprise',
        description: 'Designed simpler configuration grids for marketing agents to define automation templates. Ran interactive customer feedback loops.'
      }
    ],
    signals: {
      lastActiveDaysAgo: 4,
      profileActivityIndex: 'High',
      outreachEngagementSpeed: 'Fast (4-12h)',
      gitHubActivity: {
        commitDensity: 'None',
        recentRepos: [],
        highlightContrib: 'No coding contributions. Focused strictly on design workflows, agile organization, and general product marketing collateral.'
      },
      technicalAssessment: {
        codingScore: 48,
        systemDesignScore: 65,
        problemSolvingScore: 57
      }
    }
  },
  {
    id: 'cand-8',
    name: 'Jasmine Vance',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=120',
    title: 'Machine Learning Engineer',
    location: 'Denver, CO (Remote)',
    yearsOfExperience: 4,
    education: 'MS in Bioinformatics, Johns Hopkins University',
    skills: ['Python', 'Machine Learning', 'PyTorch', 'Data Exploration', 'Data Cleaning', 'Health IoT Data NLP', 'Scikit-Learn', 'Feature Engineering'],
    techStack: ['Python', 'PyTorch', 'Jupyter Notebook', 'Docker', 'SQL', 'Git'],
    isOpenToWork: true,
    history: [
      {
        name: 'Whoop',
        title: 'ML Software Engineer - Sleep Intelligence',
        years: '2023 - Present',
        scale: 'Growth',
        description: 'Maintained sleep stage prediction classification models using biometric signals from wristband feedback. Performed clean pipeline extraction processing raw biosensor timeseries.'
      },
      {
        name: 'Fitbit',
        title: 'ML Intern - Health Extraction',
        years: '2022 - 2022',
        scale: 'Big Tech',
        description: 'Created basic classification maps categorizing walking versus active high-intensity cardio activities using raw acceleration signals.'
      }
    ],
    signals: {
      lastActiveDaysAgo: 3,
      profileActivityIndex: 'High',
      outreachEngagementSpeed: 'Fast (4-12h)',
      gitHubActivity: {
        commitDensity: 'Medium',
        recentRepos: ['sleep-stage-predict', 'accelerometer-cleaning-tools'],
        highlightContrib: 'Sharing timeseries data-cleaning libraries. Generalist biomedical modeling background.'
      },
      technicalAssessment: {
        codingScore: 84,
        systemDesignScore: 78,
        problemSolvingScore: 82
      }
    }
  }
];
