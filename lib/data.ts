import type { Application, Job, UserProfile } from "@/lib/types";

export const demoUser: UserProfile = {
  id: "user-demo",
  email: "candidate@example.com",
  name: "Tushar Candidate",
  phone: "+91-90000-00000",
  location: "Bengaluru, India",
  yearsOfExperience: 5,
  skills: ["Next.js", "React", "TypeScript", "Node.js", "Tailwind CSS", "PostgreSQL"],
  desiredRoles: ["Frontend Engineer", "Full Stack Engineer", "Founding Engineer"],
  salaryRange: "25-35 LPA",
  industries: ["SaaS", "Fintech", "AI Tooling"],
  noticePeriod: "30 days",
  resumeText:
    "Frontend-heavy full stack engineer with five years of experience building SaaS products, internal platforms, and analytics dashboards.",
  preferences: {
    blacklistCompanies: ["Stealth MLM"],
    minMatchScore: 60,
    dailyApplicationLimit: 10,
    preferredJobType: "remote",
    desiredRoles: ["Frontend Engineer", "Founding Engineer"]
  }
};

export const demoJobs: Job[] = [
  {
    id: "job-1",
    title: "Senior Frontend Engineer",
    company: "Northstar AI",
    location: "Remote",
    type: "remote",
    salary: "INR 32-42 LPA",
    description: "Own the product surface for an AI workflow platform.",
    requirements: ["Next.js", "TypeScript", "Design systems", "Product thinking"],
    postedAt: new Date(Date.now() - 1000 * 60 * 60 * 8).toISOString(),
    applyUrl: "https://example.com/jobs/northstar-ai",
    source: "linkedin",
    sourceType: "job_board",
    matchScore: 91,
    matchData: {
      matchScore: 91,
      matchReasons: ["Strong React and Next.js background", "Remote preference matches"],
      gaps: ["No explicit AI workflow experience listed"],
      recommendApply: true,
      customCoverLetterPoints: ["Mention dashboard ownership", "Highlight TypeScript rigor"]
    },
    status: "new",
    scrapedAt: new Date().toISOString()
  },
  {
    id: "job-2",
    title: "Founding Product Engineer",
    company: "Ledger Loop",
    location: "Bengaluru / Hybrid",
    type: "full-time",
    salary: "INR 28-36 LPA",
    description: "Build zero-to-one fintech workflows with AI copilots.",
    requirements: ["React", "Node.js", "PostgreSQL", "Startup experience"],
    postedAt: new Date(Date.now() - 1000 * 60 * 60 * 30).toISOString(),
    applyUrl: "https://example.com/jobs/ledger-loop",
    source: "twitter",
    sourceType: "social_post",
    matchScore: 84,
    matchData: {
      matchScore: 84,
      matchReasons: ["Startup product fit", "Fintech narrative is relevant"],
      gaps: ["Hybrid preference is weaker than remote"],
      recommendApply: true,
      customCoverLetterPoints: ["Emphasize speed", "Reference stakeholder ownership"]
    },
    status: "reviewed",
    scrapedAt: new Date().toISOString()
  },
  {
    id: "job-3",
    title: "Platform UI Engineer",
    company: "WaveGrid",
    location: "Pune",
    type: "contract",
    salary: "INR 18-22 LPA",
    description: "Build admin surfaces for grid analytics tooling.",
    requirements: ["React", "Charts", "Contract role"],
    postedAt: new Date(Date.now() - 1000 * 60 * 60 * 56).toISOString(),
    applyUrl: "https://example.com/jobs/wavegrid",
    source: "indeed",
    sourceType: "job_board",
    matchScore: 58,
    matchData: {
      matchScore: 58,
      matchReasons: ["UI dashboard experience is relevant"],
      gaps: ["Compensation below preference", "Contract role mismatch"],
      recommendApply: false,
      customCoverLetterPoints: ["Stress analytics UI work"]
    },
    status: "new",
    scrapedAt: new Date().toISOString()
  }
];

export const demoApplications: Application[] = [
  {
    id: "app-1",
    jobId: "job-1",
    userId: "user-demo",
    appliedAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
    platform: "linkedin",
    status: "screening",
    coverLetterText: "I build product-facing interfaces with a strong focus on speed and clarity.",
    notes: "Recruiter replied and asked for availability."
  },
  {
    id: "app-2",
    jobId: "job-2",
    userId: "user-demo",
    appliedAt: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(),
    platform: "twitter",
    status: "interview",
    coverLetterText: "I enjoy zero-to-one product work and balancing delivery with clean systems.",
    notes: "Round 1 scheduled for Thursday."
  }
];
