import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export class ExternalBlob {
    getBytes(): Promise<Uint8Array<ArrayBuffer>>;
    getDirectURL(): string;
    static fromURL(url: string): ExternalBlob;
    static fromBytes(blob: Uint8Array<ArrayBuffer>): ExternalBlob;
    withUploadProgress(onProgress: (percentage: number) => void): ExternalBlob;
}
export interface PublicationEntry {
    url?: string;
    title: string;
    date: string;
    publisher: string;
    description: string;
}
export type Timestamp = bigint;
export interface OpenSourceEntry {
    url?: string;
    contributions: Array<string>;
    role: string;
    description: string;
    project: string;
}
export interface AwardEntry {
    title: string;
    date: string;
    description: string;
    issuer: string;
}
export interface ResumeInput {
    title: string;
    templateId: bigint;
    targetRole: string;
    sections: ResumeSections;
}
export interface ExperienceEntry {
    title: string;
    endDate: string;
    bullets: Array<string>;
    company: string;
    isCurrent: boolean;
    location: string;
    startDate: string;
}
export interface EducationEntry {
    gpa?: string;
    field: string;
    endDate: string;
    institution: string;
    degree: string;
    startDate: string;
}
export interface ResumeTemplate {
    id: bigint;
    name: string;
    description: string;
    category: TemplateCategory;
    colorScheme: string;
}
export interface ContactSection {
    linkedIn: string;
    fullName: string;
    email: string;
    website: string;
    phone: string;
    location: string;
    github: string;
}
export interface TailoringSession {
    id: TailoringId;
    suggestions: Array<TailoringSuggestion>;
    owner: UserId;
    jobDescription: string;
    createdAt: Timestamp;
    matchScore: bigint;
    resumeId: ResumeId;
}
export interface Resume {
    id: ResumeId;
    title: string;
    owner: UserId;
    templateId: bigint;
    createdAt: Timestamp;
    shareToken: ShareToken;
    updatedAt: Timestamp;
    targetRole: string;
    sections: ResumeSections;
    isPublic: boolean;
}
export interface LanguageEntry {
    language: string;
    proficiency: string;
}
export interface PdfRecord {
    owner: UserId;
    blob: ExternalBlob;
    resumeId: ResumeId;
    updatedAt: Timestamp;
}
export interface ResumeSections {
    openSourceContributions: Array<OpenSourceEntry>;
    contact?: ContactSection;
    volunteerWork: Array<VolunteerEntry>;
    projects: Array<ProjectEntry>;
    education: Array<EducationEntry>;
    languages: Array<LanguageEntry>;
    experience: Array<ExperienceEntry>;
    summary?: SummarySection;
    awards: Array<AwardEntry>;
    publications: Array<PublicationEntry>;
    techSkillsProficiency: Array<TechSkillProficiency>;
    certifications: Array<CertificationEntry>;
    skills: Array<SkillGroup>;
}
export interface VolunteerEntry {
    endDate: string;
    role: string;
    description: string;
    organization: string;
    startDate: string;
}
export interface SummarySection {
    content: string;
}
export interface TechSkillProficiency {
    level: bigint;
    skill: string;
}
export interface TailoringSuggestion {
    sectionName: string;
    suggested: string;
    original: string;
    reason: string;
}
export type ResumeId = bigint;
export type TailoringId = bigint;
export type UserId = Principal;
export interface CertificationEntry {
    url?: string;
    date: string;
    name: string;
    issuer: string;
    credentialId?: string;
}
export interface SkillGroup {
    category: string;
    skills: Array<string>;
}
export interface ProjectEntry {
    url?: string;
    bullets: Array<string>;
    name: string;
    description: string;
    technologies: Array<string>;
}
export type ShareToken = string;
export enum TemplateCategory {
    ats = "ats",
    creative = "creative",
    minimal = "minimal",
    modern = "modern"
}
export interface backendInterface {
    createResume(input: ResumeInput): Promise<Resume>;
    deletePDF(resumeId: ResumeId): Promise<boolean>;
    deleteResume(id: ResumeId): Promise<boolean>;
    duplicateResume(id: ResumeId): Promise<Resume | null>;
    getPDF(resumeId: ResumeId): Promise<PdfRecord | null>;
    getPublicResume(shareToken: ShareToken): Promise<Resume | null>;
    getResume(id: ResumeId): Promise<Resume | null>;
    listResumes(): Promise<Array<Resume>>;
    listTailoringSessions(resumeId: ResumeId): Promise<Array<TailoringSession>>;
    listTemplates(): Promise<Array<ResumeTemplate>>;
    setResumePublic(id: ResumeId, isPublic: boolean): Promise<boolean>;
    storePDF(resumeId: ResumeId, pdfBlob: ExternalBlob): Promise<boolean>;
    storeTailoringResult(resumeId: ResumeId, jobDescription: string, suggestions: Array<TailoringSuggestion>, matchScore: bigint): Promise<TailoringSession>;
    tailorResume(resumeId: ResumeId, jobDescription: string): Promise<TailoringSession>;
    updateResume(id: ResumeId, input: ResumeInput): Promise<boolean>;
}
