import List "mo:core/List";
import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import Storage "mo:caffeineai-object-storage/Storage";
import Time "mo:core/Time";
import Types "../types/resume";
import CommonTypes "../types/common";
import ResumeLib "../lib/resume";

mixin (
  resumes : Map.Map<CommonTypes.ResumeId, Types.Resume>,
  pdfs : Map.Map<CommonTypes.ResumeId, Types.PdfRecord>,
  tailorings : Map.Map<CommonTypes.ResumeId, List.List<Types.TailoringSession>>,
  nextResumeId : [var Nat],
  nextTailoringId : [var Nat],
) {

  // ── Resume CRUD ────────────────────────────────────────────────────────────

  public shared ({ caller }) func createResume(input : Types.ResumeInput) : async Types.Resume {
    let (resume, newId) = ResumeLib.createResume(resumes, nextResumeId[0], caller, input);
    nextResumeId[0] := newId;
    resume;
  };

  public shared query ({ caller }) func getResume(id : CommonTypes.ResumeId) : async ?Types.Resume {
    ResumeLib.getResume(resumes, id, caller);
  };

  public shared ({ caller }) func updateResume(
    id : CommonTypes.ResumeId,
    input : Types.ResumeInput,
  ) : async Bool {
    ResumeLib.updateResume(resumes, id, caller, input);
  };

  public shared ({ caller }) func deleteResume(id : CommonTypes.ResumeId) : async Bool {
    ResumeLib.deleteResume(resumes, pdfs, tailorings, id, caller);
  };

  public shared query ({ caller }) func listResumes() : async [Types.Resume] {
    ResumeLib.listResumes(resumes, caller);
  };

  public shared ({ caller }) func duplicateResume(id : CommonTypes.ResumeId) : async ?Types.Resume {
    switch (ResumeLib.duplicateResume(resumes, nextResumeId[0], id, caller)) {
      case (?(copy, newId)) {
        nextResumeId[0] := newId;
        ?copy;
      };
      case null null;
    };
  };

  // ── Templates ──────────────────────────────────────────────────────────────

  public query func listTemplates() : async [Types.ResumeTemplate] {
    ResumeLib.allTemplates();
  };

  // ── Public share ───────────────────────────────────────────────────────────

  public shared ({ caller }) func setResumePublic(
    id : CommonTypes.ResumeId,
    isPublic : Bool,
  ) : async Bool {
    ResumeLib.setResumePublic(resumes, id, caller, isPublic);
  };

  public query func getPublicResume(shareToken : CommonTypes.ShareToken) : async ?Types.Resume {
    ResumeLib.getPublicResume(resumes, shareToken);
  };

  // ── PDF ────────────────────────────────────────────────────────────────────

  public shared ({ caller }) func storePDF(
    resumeId : CommonTypes.ResumeId,
    pdfBlob : Storage.ExternalBlob,
  ) : async Bool {
    // Verify the resume belongs to this caller before storing
    switch (resumes.get(resumeId)) {
      case (?r) {
        if (r.owner != caller) return false;
        let record : Types.PdfRecord = {
          resumeId;
          owner = caller;
          blob = pdfBlob;
          updatedAt = Time.now();
        };
        ResumeLib.storePdf(pdfs, resumeId, caller, record);
        true;
      };
      case null false;
    };
  };

  public shared query ({ caller }) func getPDF(resumeId : CommonTypes.ResumeId) : async ?Types.PdfRecord {
    ResumeLib.getPdf(pdfs, resumeId, caller);
  };

  public shared ({ caller }) func deletePDF(resumeId : CommonTypes.ResumeId) : async Bool {
    ResumeLib.deletePdf(pdfs, resumeId, caller);
  };

  // ── Tailoring ──────────────────────────────────────────────────────────────

  // Analyse a job description against a resume and persist the session.
  public shared ({ caller }) func tailorResume(
    resumeId : CommonTypes.ResumeId,
    jobDescription : Text,
  ) : async Types.TailoringSession {
    let resume = switch (ResumeLib.getResume(resumes, resumeId, caller)) {
      case (?r) r;
      case null Runtime.trap("Resume not found or access denied");
    };
    let (suggestions, matchScore) = ResumeLib.analyzeTailor(jobDescription, resume.sections);
    let (session, newId) = ResumeLib.storeTailoringResult(
      tailorings, nextTailoringId[0], resumeId, caller, jobDescription, suggestions, matchScore,
    );
    nextTailoringId[0] := newId;
    session;
  };

  // Persist a pre-computed tailoring session (caller provides suggestions and score).
  public shared ({ caller }) func storeTailoringResult(
    resumeId : CommonTypes.ResumeId,
    jobDescription : Text,
    suggestions : [Types.TailoringSuggestion],
    matchScore : Nat,
  ) : async Types.TailoringSession {
    let (session, newId) = ResumeLib.storeTailoringResult(
      tailorings, nextTailoringId[0], resumeId, caller, jobDescription, suggestions, matchScore,
    );
    nextTailoringId[0] := newId;
    session;
  };

  public shared query ({ caller }) func listTailoringSessions(
    resumeId : CommonTypes.ResumeId,
  ) : async [Types.TailoringSession] {
    ResumeLib.getTailoringSessionsForResume(tailorings, resumeId, caller);
  };
};
