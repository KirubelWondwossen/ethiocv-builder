import type {
  EducationEntry,
  ExperienceEntry,
  LanguageEntry,
  Personal,
  ReferenceEntry,
} from "./cvSchema";

// Structural subsets of Zod's flatten()/format() output that the builder
// step components read. Errors are only displayed after a failed advance.

export type FieldError = { _errors?: string[] };

export type EntryFieldErrors<T> = Partial<Record<keyof T, FieldError>>;

export type ListFieldErrors<T> = FieldError & {
  [index: number]: EntryFieldErrors<T> | undefined;
};

export type PersonalFieldErrors = Partial<Record<keyof Personal, string[]>>;

export type ObjectiveErrors = {
  objective?: FieldError;
};

export type EducationErrors = {
  education?: ListFieldErrors<EducationEntry>;
};

export type ExperienceErrors = {
  experience?: ListFieldErrors<ExperienceEntry>;
};

export type SkillsErrors = {
  skills?: {
    technical?: FieldError;
    soft?: FieldError;
  };
};

export type LanguageErrors = {
  languages?: ListFieldErrors<LanguageEntry>;
};

export type ReferenceErrors = {
  references?: ListFieldErrors<ReferenceEntry>;
};

export type StepErrors = PersonalFieldErrors &
  ObjectiveErrors &
  EducationErrors &
  ExperienceErrors &
  SkillsErrors &
  LanguageErrors &
  ReferenceErrors;
