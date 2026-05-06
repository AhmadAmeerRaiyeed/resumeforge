import CommonTypes "common";
import Storage "mo:caffeineai-object-storage/Storage";

module {
  public type UserId = CommonTypes.UserId;
  public type Timestamp = CommonTypes.Timestamp;
  public type ResumeId = CommonTypes.ResumeId;
  public type TailoringId = CommonTypes.TailoringId;
  public type ShareToken = CommonTypes.ShareToken;

  // ── Section types ──────────────────────────────────────────────────────────

  public type ContactSection = {
    fullName : Text;
    email : Text;
    phone : Text;
    location : Text;
    website : Text;
    linkedIn : Text;
    github : Text;
  };

  public type SummarySection = {
    content : Text;
  };

  public type ExperienceEntry = {
    company : Text;
    title : Text;
    location : Text;
    startDate : Text;
    endDate : Text;
    isCurrent : Bool;
    bullets : [Text];
  };

  public type EducationEntry = {
    institution : Text;
    degree : Text;
    field : Text;
    startDate : Text;
    endDate : Text;
    gpa : ?Text;
  };

  public type SkillGroup = {
    category : Text;
    skills : [Text];
  };

  public type ProjectEntry = {
    name : Text;
    description : Text;
    url : ?Text;
    technologies : [Text];
    bullets : [Text];
  };

  public type CertificationEntry = {
    name : Text;
    issuer : Text;
    date : Text;
    credentialId : ?Text;
    url : ?Text;
  };

  public type LanguageEntry = {
    language : Text;
    proficiency : Text;
  };

  public type VolunteerEntry = {
    organization : Text;
    role : Text;
    startDate : Text;
    endDate : Text;
    description : Text;
  };

  public type TechSkillProficiency = {
    skill : Text;
    level : Nat; // 1-5
  };

  public type PublicationEntry = {
    title : Text;
    publisher : Text;
    date : Text;
    url : ?Text;
    description : Text;
  };

  public type AwardEntry = {
    title : Text;
    issuer : Text;
    date : Text;
    description : Text;
  };

  public type OpenSourceEntry = {
    project : Text;
    role : Text;
    url : ?Text;
    description : Text;
    contributions : [Text];
  };

  // ── Resume sections container ───────────────────────────────────────────────

  public type ResumeSections = {
    contact : ?ContactSection;
    summary : ?SummarySection;
    experience : [ExperienceEntry];
    education : [EducationEntry];
    skills : [SkillGroup];
    projects : [ProjectEntry];
    certifications : [CertificationEntry];
    languages : [LanguageEntry];
    volunteerWork : [VolunteerEntry];
    techSkillsProficiency : [TechSkillProficiency];
    publications : [PublicationEntry];
    awards : [AwardEntry];
    openSourceContributions : [OpenSourceEntry];
  };

  // ── Resume ─────────────────────────────────────────────────────────────────

  public type Resume = {
    id : ResumeId;
    owner : UserId;
    title : Text;
    targetRole : Text;
    templateId : Nat;
    sections : ResumeSections;
    shareToken : ShareToken;
    isPublic : Bool;
    createdAt : Timestamp;
    updatedAt : Timestamp;
  };

  public type ResumeInput = {
    title : Text;
    targetRole : Text;
    templateId : Nat;
    sections : ResumeSections;
  };

  // ── Template ───────────────────────────────────────────────────────────────

  public type TemplateCategory = { #modern; #minimal; #creative; #ats };

  public type ResumeTemplate = {
    id : Nat;
    name : Text;
    category : TemplateCategory;
    description : Text;
    colorScheme : Text;
  };

  // ── Tailoring session ──────────────────────────────────────────────────────

  public type TailoringSuggestion = {
    sectionName : Text;
    original : Text;
    suggested : Text;
    reason : Text;
  };

  public type TailoringSession = {
    id : TailoringId;
    resumeId : ResumeId;
    owner : UserId;
    jobDescription : Text;
    suggestions : [TailoringSuggestion];
    matchScore : Nat; // 0-100
    createdAt : Timestamp;
  };

  // ── PDF reference ──────────────────────────────────────────────────────────

  public type PdfRecord = {
    resumeId : ResumeId;
    owner : UserId;
    blob : Storage.ExternalBlob;
    updatedAt : Timestamp;
  };
};
