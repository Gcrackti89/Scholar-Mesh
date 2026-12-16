import Dexie, { type EntityTable } from "dexie";
import type { StudentProfile } from "@scholarmesh/domain";

export type SavedProfile = StudentProfile & { id: "current" };

class ScholarMeshDatabase extends Dexie {
  profiles!: EntityTable<SavedProfile, "id">;

  constructor() {
    super("ScholarMeshLocal");
    this.version(1).stores({ profiles: "id" });
  }
}

export const localDb = new ScholarMeshDatabase();

export const emptyProfile: StudentProfile = {
  target_degree_level: null,
  target_fields: [],
  target_countries: [],
  citizenship_category: null,
  academic_score: null,
  grading_scale: null,
  language_tests: [],
  funding_preference: "any",
  annual_budget: null,
};
