import Array "mo:core/Array";
import List "mo:core/List";
import Map "mo:core/Map";
import Text "mo:core/Text";
import Time "mo:core/Time";
import Types "../types/resume";
import CommonTypes "../types/common";

module {
  public type ResumeId = CommonTypes.ResumeId;
  public type UserId = CommonTypes.UserId;
  public type ShareToken = CommonTypes.ShareToken;

  // ── Helpers ────────────────────────────────────────────────────────────────

  func makeShareToken(id : ResumeId, now : Int) : ShareToken {
    "r-" # id.toText() # "-" # now.toText();
  };

  // ── CRUD ───────────────────────────────────────────────────────────────────

  public func createResume(
    resumes : Map.Map<ResumeId, Types.Resume>,
    nextId : Nat,
    owner : UserId,
    input : Types.ResumeInput,
  ) : (Types.Resume, Nat) {
    let now = Time.now();
    let resume : Types.Resume = {
      id = nextId;
      owner;
      title = input.title;
      targetRole = input.targetRole;
      templateId = input.templateId;
      sections = input.sections;
      shareToken = makeShareToken(nextId, now);
      isPublic = false;
      createdAt = now;
      updatedAt = now;
    };
    resumes.add(nextId, resume);
    (resume, nextId + 1);
  };

  public func getResume(
    resumes : Map.Map<ResumeId, Types.Resume>,
    id : ResumeId,
    caller : UserId,
  ) : ?Types.Resume {
    switch (resumes.get(id)) {
      case (?r) {
        if (r.owner == caller) ?r else null;
      };
      case null null;
    };
  };

  public func updateResume(
    resumes : Map.Map<ResumeId, Types.Resume>,
    id : ResumeId,
    caller : UserId,
    input : Types.ResumeInput,
  ) : Bool {
    switch (resumes.get(id)) {
      case (?r) {
        if (r.owner != caller) return false;
        resumes.add(id, { r with
          title = input.title;
          targetRole = input.targetRole;
          templateId = input.templateId;
          sections = input.sections;
          updatedAt = Time.now();
        });
        true;
      };
      case null false;
    };
  };

  public func deleteResume(
    resumes : Map.Map<ResumeId, Types.Resume>,
    pdfs : Map.Map<ResumeId, Types.PdfRecord>,
    tailorings : Map.Map<ResumeId, List.List<Types.TailoringSession>>,
    id : ResumeId,
    caller : UserId,
  ) : Bool {
    switch (resumes.get(id)) {
      case (?r) {
        if (r.owner != caller) return false;
        resumes.remove(id);
        pdfs.remove(id);
        tailorings.remove(id);
        true;
      };
      case null false;
    };
  };

  public func listResumes(
    resumes : Map.Map<ResumeId, Types.Resume>,
    caller : UserId,
  ) : [Types.Resume] {
    resumes.entries()
      .filter(func((_, r)) { r.owner == caller })
      .map(func((_, r)) { r })
      .toArray();
  };

  // ── Duplicate ──────────────────────────────────────────────────────────────

  public func duplicateResume(
    resumes : Map.Map<ResumeId, Types.Resume>,
    nextId : Nat,
    id : ResumeId,
    caller : UserId,
  ) : ?(Types.Resume, Nat) {
    switch (resumes.get(id)) {
      case (?r) {
        if (r.owner != caller) return null;
        let now = Time.now();
        let copy : Types.Resume = { r with
          id = nextId;
          title = r.title # " (copy)";
          shareToken = makeShareToken(nextId, now);
          isPublic = false;
          createdAt = now;
          updatedAt = now;
        };
        resumes.add(nextId, copy);
        ?(copy, nextId + 1);
      };
      case null null;
    };
  };

  // ── Share ──────────────────────────────────────────────────────────────────

  public func setResumePublic(
    resumes : Map.Map<ResumeId, Types.Resume>,
    id : ResumeId,
    caller : UserId,
    isPublic : Bool,
  ) : Bool {
    switch (resumes.get(id)) {
      case (?r) {
        if (r.owner != caller) return false;
        resumes.add(id, { r with isPublic; updatedAt = Time.now() });
        true;
      };
      case null false;
    };
  };

  public func getPublicResume(
    resumes : Map.Map<ResumeId, Types.Resume>,
    shareToken : ShareToken,
  ) : ?Types.Resume {
    resumes.entries().find(func((_, r)) { r.isPublic and r.shareToken == shareToken })
      .map(func((_, r)) { r });
  };

  // ── Tailoring ──────────────────────────────────────────────────────────────

  public func storeTailoringResult(
    tailorings : Map.Map<ResumeId, List.List<Types.TailoringSession>>,
    nextId : Nat,
    resumeId : ResumeId,
    owner : UserId,
    jobDescription : Text,
    suggestions : [Types.TailoringSuggestion],
    matchScore : Nat,
  ) : (Types.TailoringSession, Nat) {
    let session : Types.TailoringSession = {
      id = nextId;
      resumeId;
      owner;
      jobDescription;
      suggestions;
      matchScore;
      createdAt = Time.now();
    };
    let existing = switch (tailorings.get(resumeId)) {
      case (?lst) lst;
      case null List.empty<Types.TailoringSession>();
    };
    existing.add(session);
    tailorings.add(resumeId, existing);
    (session, nextId + 1);
  };

  public func getTailoringSessionsForResume(
    tailorings : Map.Map<ResumeId, List.List<Types.TailoringSession>>,
    resumeId : ResumeId,
    caller : UserId,
  ) : [Types.TailoringSession] {
    switch (tailorings.get(resumeId)) {
      case (?lst) {
        lst.filter(func(s) { s.owner == caller }).toArray();
      };
      case null [];
    };
  };

  // ── Tailoring analysis ─────────────────────────────────────────────────────

  public func analyzeTailor(
    jobDescription : Text,
    sections : Types.ResumeSections,
  ) : ([Types.TailoringSuggestion], Nat) {
    let jdLower = jobDescription.toLower();
    let jdWords = jdLower.split(#char ' ').toArray();

    // Keyword extraction: words with 4+ chars from job description
    let keywords = jdWords.filter(func(w) { w.size() >= 4 });

    var totalMatches : Nat = 0;
    var possibleMatches : Nat = 0;
    let suggestions = List.empty<Types.TailoringSuggestion>();

    // Analyse summary
    switch (sections.summary) {
      case (?s) {
        let hits = countKeywordHits(keywords, s.content.toLower());
        possibleMatches += keywords.size();
        totalMatches += hits;
        if (hits < keywords.size() / 3) {
          suggestions.add({
            sectionName = "summary";
            original = s.content;
            suggested = "Incorporate key terms from the job description such as: " # keywords.values().take(5).join(", ");
            reason = "Summary lacks alignment with job description keywords.";
          });
        };
      };
      case null {
        possibleMatches += 1;
        suggestions.add({
          sectionName = "summary";
          original = "";
          suggested = "Add a professional summary highlighting relevant experience for this role.";
          reason = "A tailored summary significantly improves ATS match rate.";
        });
      };
    };

    // Analyse skills
    let skillTexts = sections.skills.flatMap(func(sg) { sg.skills.values() });
    let skillsText = skillTexts.values().map(func(t) { t.toLower() }).join(" ");
    let skillHits = countKeywordHits(keywords, skillsText);
    possibleMatches += keywords.size();
    totalMatches += skillHits;
    if (skillHits < keywords.size() / 4) {
      suggestions.add({
        sectionName = "skills";
        original = skillsText;
        suggested = "Add skills matching the job description: " # keywords.values().take(8).join(", ");
        reason = "Skills section has low keyword overlap with the job description.";
      });
    };

    // Analyse experience bullets
    let expText = sections.experience.values().flatMap(func(e) {
      e.bullets.values();
    }).map(func(t) { t.toLower() }).join(" ");
    let expHits = countKeywordHits(keywords, expText);
    possibleMatches += keywords.size();
    totalMatches += expHits;
    if (expHits < keywords.size() / 4 and sections.experience.size() > 0) {
      suggestions.add({
        sectionName = "experience";
        original = expText;
        suggested = "Rewrite bullet points to include action-oriented language and terms from the job description such as: " # keywords.values().take(5).join(", ");
        reason = "Experience bullets lack key terms found in job description.";
      });
    };

    // Compute match score (0-100)
    let score : Nat = if (possibleMatches == 0) 50
      else Nat.min(100, (totalMatches * 100) / possibleMatches);

    (suggestions.toArray(), score);
  };

  func countKeywordHits(keywords : [Text], text : Text) : Nat {
    keywords.filter<Text>(func(k) { text.contains(#text k) }).size();
  };

  // ── Templates ──────────────────────────────────────────────────────────────

  public func allTemplates() : [Types.ResumeTemplate] {
    [
      { id = 1;  name = "Modern Pro";             category = #modern;   description = "Sleek contemporary layout with bold section headers and a clean two-tone accent.";           colorScheme = "#2563EB / #F8FAFC" },
      { id = 2;  name = "Clean Minimal";           category = #minimal;  description = "Whitespace-first design, subtle dividers, perfect for creative professionals.";            colorScheme = "#111827 / #FFFFFF" },
      { id = 3;  name = "Creative Sidebar";        category = #creative; description = "Left sidebar with portrait placeholder and color block; stands out visually.";            colorScheme = "#7C3AED / #F5F3FF" },
      { id = 4;  name = "ATS Optimized";           category = #ats;      description = "Single-column, plain text friendly layout that passes all major ATS scanners.";          colorScheme = "#374151 / #FFFFFF" },
      { id = 5;  name = "Executive Dark";          category = #modern;   description = "Dark header band with gold accent, conveys authority for senior positions.";             colorScheme = "#1E293B / #F59E0B" },
      { id = 6;  name = "Tech Engineer";           category = #modern;   description = "Code-inspired monospace headings, timeline entries for work history.";                   colorScheme = "#0F172A / #22D3EE" },
      { id = 7;  name = "Academic Scholar";        category = #minimal;  description = "Publication-ready format with CV-style sections for academia and research.";            colorScheme = "#1F2937 / #E5E7EB" },
      { id = 8;  name = "Startup Bold";            category = #creative; description = "High-contrast blocks, oversized name treatment, perfect for product roles.";            colorScheme = "#EC4899 / #FDF2F8" },
      { id = 9;  name = "Classic Professional";    category = #ats;      description = "Timeless serif-style layout trusted in finance, law, and consulting.";               colorScheme = "#374151 / #F9FAFB" },
      { id = 10; name = "Two-Column Grid";         category = #modern;   description = "Balanced two-column grid that maximises information density without clutter.";          colorScheme = "#1D4ED8 / #EFF6FF" },
      { id = 11; name = "Compact Dense";           category = #ats;      description = "Compact spacing and small typography to fit an extensive career on one page.";         colorScheme = "#111827 / #F3F4F6" },
      { id = 12; name = "Creative Artisan";        category = #creative; description = "Illustrated accent elements, pastel palette — ideal for designers and artists.";       colorScheme = "#D97706 / #FFFBEB" },
    ];
  };

  // ── PDF helpers ────────────────────────────────────────────────────────────

  public func storePdf(
    pdfs : Map.Map<ResumeId, Types.PdfRecord>,
    resumeId : ResumeId,
    owner : UserId,
    record : Types.PdfRecord,
  ) : () {
    pdfs.add(resumeId, record);
  };

  public func getPdf(
    pdfs : Map.Map<ResumeId, Types.PdfRecord>,
    resumeId : ResumeId,
    caller : UserId,
  ) : ?Types.PdfRecord {
    switch (pdfs.get(resumeId)) {
      case (?p) { if (p.owner == caller) ?p else null };
      case null null;
    };
  };

  public func deletePdf(
    pdfs : Map.Map<ResumeId, Types.PdfRecord>,
    resumeId : ResumeId,
    caller : UserId,
  ) : Bool {
    switch (pdfs.get(resumeId)) {
      case (?p) {
        if (p.owner != caller) return false;
        pdfs.remove(resumeId);
        true;
      };
      case null false;
    };
  };
};
