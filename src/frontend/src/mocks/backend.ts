import type { backendInterface, Resume, ResumeTemplate, TailoringSession, ResumeInput, TailoringSuggestion, ExternalBlob } from "../backend";
import { TemplateCategory } from "../backend";

const mockPrincipal = { toText: () => "aaaaa-aa", toHex: () => "0000" } as any;

const mockSections = {
  openSourceContributions: [],
  volunteerWork: [],
  projects: [
    {
      name: "Portfolio Site",
      description: "Personal website showcasing my work",
      bullets: ["Built with React and TypeScript", "Deployed on the Internet Computer"],
      technologies: ["React", "TypeScript", "Tailwind CSS"],
    },
  ],
  education: [
    {
      field: "Computer Science",
      endDate: "2020-05",
      institution: "State University",
      degree: "B.S.",
      startDate: "2016-09",
    },
  ],
  languages: [{ language: "English", proficiency: "Native" }],
  experience: [
    {
      title: "Senior Software Engineer",
      endDate: "",
      bullets: [
        "Led development of core platform features serving 50K+ users",
        "Reduced API latency by 40% through caching optimizations",
        "Mentored team of 4 junior engineers",
      ],
      company: "TechCorp Inc.",
      isCurrent: true,
      location: "San Francisco, CA",
      startDate: "2021-03",
    },
    {
      title: "Software Engineer",
      endDate: "2021-02",
      bullets: [
        "Built REST APIs using Node.js and PostgreSQL",
        "Delivered 12 features across 3 product verticals",
      ],
      company: "StartupXYZ",
      isCurrent: false,
      location: "Remote",
      startDate: "2019-06",
    },
  ],
  summary: { content: "Experienced software engineer with 5+ years building scalable web applications. Passionate about clean code, developer experience, and shipping products users love." },
  awards: [],
  publications: [],
  techSkillsProficiency: [
    { level: BigInt(5), skill: "TypeScript" },
    { level: BigInt(5), skill: "React" },
    { level: BigInt(4), skill: "Node.js" },
    { level: BigInt(3), skill: "Rust" },
  ],
  certifications: [],
  skills: [
    { category: "Languages", skills: ["TypeScript", "JavaScript", "Rust", "Python"] },
    { category: "Frameworks", skills: ["React", "Next.js", "Node.js", "Express"] },
    { category: "Tools", skills: ["Git", "Docker", "AWS", "PostgreSQL"] },
  ],
  contact: {
    linkedIn: "linkedin.com/in/alexjohnson",
    fullName: "Alex Johnson",
    email: "alex.johnson@email.com",
    website: "alexjohnson.dev",
    phone: "+1 (555) 123-4567",
    location: "San Francisco, CA",
    github: "github.com/alexjohnson",
  },
};

const mockResume1: Resume = {
  id: BigInt(1),
  title: "Senior Software Engineer Resume",
  owner: mockPrincipal,
  templateId: BigInt(1),
  createdAt: BigInt(Date.now() * 1_000_000),
  shareToken: "token-abc123",
  updatedAt: BigInt(Date.now() * 1_000_000),
  targetRole: "Senior Software Engineer",
  sections: mockSections,
  isPublic: false,
};

const mockResume2: Resume = {
  id: BigInt(2),
  title: "Full Stack Developer Resume",
  owner: mockPrincipal,
  templateId: BigInt(3),
  createdAt: BigInt((Date.now() - 86400000) * 1_000_000),
  shareToken: "token-def456",
  updatedAt: BigInt((Date.now() - 86400000) * 1_000_000),
  targetRole: "Full Stack Developer",
  sections: { ...mockSections, summary: { content: "Full stack developer with expertise in React and Node.js ecosystems." } },
  isPublic: true,
};

const mockTemplates: ResumeTemplate[] = [
  { id: BigInt(1), name: "Executive Pro", description: "Clean professional layout for senior roles", category: TemplateCategory.modern, colorScheme: "indigo" },
  { id: BigInt(2), name: "ATS Optimizer", description: "Maximized for applicant tracking systems", category: TemplateCategory.ats, colorScheme: "gray" },
  { id: BigInt(3), name: "Creative Edge", description: "Stand out with a bold creative design", category: TemplateCategory.creative, colorScheme: "teal" },
  { id: BigInt(4), name: "Minimal Clean", description: "Elegant minimalist design for tech professionals", category: TemplateCategory.minimal, colorScheme: "slate" },
  { id: BigInt(5), name: "Tech Leader", description: "Showcase your technical expertise prominently", category: TemplateCategory.modern, colorScheme: "violet" },
  { id: BigInt(6), name: "Corporate Elite", description: "Traditional business format with modern polish", category: TemplateCategory.ats, colorScheme: "navy" },
];

const mockTailoringSession: TailoringSession = {
  id: BigInt(1),
  suggestions: [
    { sectionName: "Summary", suggested: "Results-driven Senior Software Engineer with 5+ years building distributed systems. Expert in TypeScript, React, and cloud infrastructure aligned with your team's stack.", original: mockSections.summary!.content, reason: "Aligns with the job description's emphasis on distributed systems and cloud experience." },
    { sectionName: "Experience - TechCorp Inc.", suggested: "Led development of microservices architecture serving 50K+ users, improving system reliability to 99.9% uptime", original: "Led development of core platform features serving 50K+ users", reason: "Job description emphasizes reliability and microservices architecture." },
  ],
  owner: mockPrincipal,
  jobDescription: "We are looking for a Senior Software Engineer to join our distributed systems team...",
  createdAt: BigInt(Date.now() * 1_000_000),
  matchScore: BigInt(78),
  resumeId: BigInt(1),
};

export const mockBackend: backendInterface = {
  createResume: async (_input: ResumeInput): Promise<Resume> => mockResume1,
  deletePDF: async (_resumeId: bigint): Promise<boolean> => true,
  deleteResume: async (_id: bigint): Promise<boolean> => true,
  duplicateResume: async (_id: bigint): Promise<Resume | null> => ({ ...mockResume1, id: BigInt(99), title: mockResume1.title + " (Copy)" }),
  getPDF: async (_resumeId: bigint) => null,
  getPublicResume: async (_shareToken: string): Promise<Resume | null> => mockResume2,
  getResume: async (_id: bigint): Promise<Resume | null> => mockResume1,
  listResumes: async (): Promise<Resume[]> => [mockResume1, mockResume2],
  listTailoringSessions: async (_resumeId: bigint): Promise<TailoringSession[]> => [mockTailoringSession],
  listTemplates: async (): Promise<ResumeTemplate[]> => mockTemplates,
  setResumePublic: async (_id: bigint, _isPublic: boolean): Promise<boolean> => true,
  storePDF: async (_resumeId: bigint, _pdfBlob: ExternalBlob): Promise<boolean> => true,
  storeTailoringResult: async (_resumeId: bigint, _jobDescription: string, _suggestions: TailoringSuggestion[], _matchScore: bigint): Promise<TailoringSession> => mockTailoringSession,
  tailorResume: async (_resumeId: bigint, _jobDescription: string): Promise<TailoringSession> => mockTailoringSession,
  updateResume: async (_id: bigint, _input: ResumeInput): Promise<boolean> => true,
  _immutableObjectStorageBlobsAreLive: async (_hashes: Uint8Array[]): Promise<boolean[]> => [],
  _immutableObjectStorageBlobsToDelete: async (): Promise<Uint8Array[]> => [],
  _immutableObjectStorageConfirmBlobDeletion: async (_blobs: Uint8Array[]): Promise<void> => undefined,
  _immutableObjectStorageCreateCertificate: async (_blobHash: string) => ({ certificate: new Uint8Array(), witness: new Uint8Array() } as never),
  _immutableObjectStorageRefillCashier: async (_info: never) => ({} as never),
  _immutableObjectStorageUpdateGatewayPrincipals: async (): Promise<void> => undefined,
};
