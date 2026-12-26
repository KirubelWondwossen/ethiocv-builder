import { z } from "zod";
import { personalSchema, cvSchema } from "./cvSchema";
import type { CVData, Personal } from "./cvSchema";

// Matches UserForm's actual step grouping:
// 0: Personal | 1: Objective + Education | 2: Experience + Skills | 3: Languages + References
export const stepSchemas = [
  personalSchema,
  z.object({
    objective: cvSchema.shape.objective,
    education: cvSchema.shape.education,
  }),
  z.object({
    experience: cvSchema.shape.experience,
    skills: cvSchema.shape.skills,
  }),
  z.object({
    languages: cvSchema.shape.languages,
    references: cvSchema.shape.references,
  }),
] as const;

type StepData =
  | Personal
  | Pick<CVData, "objective" | "education">
  | Pick<CVData, "experience" | "skills">
  | Pick<CVData, "languages" | "references">
  | Record<string, never>;

// Pulls just the slice of the full CV object that the given step needs,
// so we validate (and show errors for) only what's on screen right now.
export function getStepData(pos: number, data: CVData): StepData {
  switch (pos) {
    case 0:
      return data.personal;
    case 1:
      return { objective: data.objective, education: data.education };
    case 2:
      return { experience: data.experience, skills: data.skills };
    case 3:
      return { languages: data.languages, references: data.references };
    default:
      return {};
  }
}
