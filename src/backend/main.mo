import Map "mo:core/Map";
import List "mo:core/List";
import MixinObjectStorage "mo:caffeineai-object-storage/Mixin";
import ResumeApiMixin "mixins/resume-api";
import Types "types/resume";
import CommonTypes "types/common";

actor {
  // ─── State ──────────────────────────────────────────────────────────────────
  let resumes = Map.empty<CommonTypes.ResumeId, Types.Resume>();
  let pdfs = Map.empty<CommonTypes.ResumeId, Types.PdfRecord>();
  let tailorings = Map.empty<CommonTypes.ResumeId, List.List<Types.TailoringSession>>();
  let nextResumeId = [var 1 : Nat];
  let nextTailoringId = [var 1 : Nat];

  // ─── Mixins ─────────────────────────────────────────────────────────────────
  include MixinObjectStorage();
  include ResumeApiMixin(resumes, pdfs, tailorings, nextResumeId, nextTailoringId);
};
