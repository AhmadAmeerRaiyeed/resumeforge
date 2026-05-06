export type SectionName =
  | "contact"
  | "summary"
  | "experience"
  | "education"
  | "skills"
  | "projects"
  | "certifications"
  | "languages"
  | "volunteerWork"
  | "techSkillsProficiency"
  | "publications"
  | "awards"
  | "openSourceContributions";

export interface ContactSection {
  name: string;
  email: string;
  phone: string;
  location: string;
  linkedin?: string;
  github?: string;
  website?: string;
}

export interface ExperienceEntry {
  company: string;
  title: string;
  location?: string;
  startDate: string;
  endDate: string;
  isCurrent: boolean;
  bullets: string[];
}

export interface EducationEntry {
  institution: string;
  degree: string;
  field: string;
  startDate: string;
  endDate: string;
  gpa?: string;
}

export interface ProjectEntry {
  name: string;
  description: string;
  technologies: string[];
  bullets?: string[];
  url?: string;
}

export interface CertificationEntry {
  name: string;
  issuer: string;
  date: string;
  url?: string;
}

export interface PublicationEntry {
  title: string;
  publisher: string;
  date: string;
  url?: string;
}

export interface AwardEntry {
  title: string;
  issuer: string;
  date: string;
  description?: string;
}

export interface OpenSourceEntry {
  project: string;
  role: string;
  description: string;
  url?: string;
}

export interface TechSkillEntry {
  skill: string;
  proficiency: "beginner" | "intermediate" | "advanced" | "expert";
}

export interface VolunteerEntry {
  organization: string;
  role: string;
  startDate: string;
  endDate: string;
  description: string;
}

export interface SummarySection {
  content: string;
}

export interface SkillGroup {
  category: string;
  skills: string[];
}

export interface ResumeSections {
  contact?: ContactSection;
  summary?: SummarySection;
  experience?: ExperienceEntry[];
  education?: EducationEntry[];
  skills?: SkillGroup[];
  projects?: ProjectEntry[];
  certifications?: CertificationEntry[];
  languages?: { language: string; proficiency: string }[];
  volunteerWork?: VolunteerEntry[];
  techSkillsProficiency?: TechSkillEntry[];
  publications?: PublicationEntry[];
  awards?: AwardEntry[];
  openSourceContributions?: OpenSourceEntry[];
}

export interface ResumeData {
  id: string;
  owner: string;
  title: string;
  targetRole: string;
  templateId: number;
  sections: ResumeSections;
  shareToken?: string;
  isPublic: boolean;
  createdAt: bigint;
  updatedAt: bigint;
}

export interface TemplateDef {
  id: string;
  name: string;
  category: string;
  description: string;
  colorScheme: string;
  previewUrl?: string;
}

export interface TailoredSuggestion {
  section: SectionName;
  original?: string;
  suggested: string;
  reason: string;
  score: number;
}

export interface TailoringSession {
  resumeId: string;
  jobDescription: string;
  suggestions: TailoredSuggestion[];
  matchScore: number;
  createdAt: bigint;
}
