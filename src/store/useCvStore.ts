import { useSyncExternalStore } from "react";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import type {
  CV,
  CVData,
  Personal,
  Skills,
  TemplateKey,
} from "@/schema/cvSchema";

function createInitialData(): CVData {
  return {
    personal: {
      firstName: "",
      middleName: "",
      lastName: "",
      email: "",
      phone: "",
      address: "",
      age: undefined,
      placeOfBirth: "",
      dobEC: "",
      sex: undefined,
      nationality: "",
      maritalStatus: undefined,
    },
    objective: "",
    education: [],
    experience: [],
    skills: { technical: [], soft: [] },
    languages: [],
    references: [],
  };
}

const steps = [
  "personal",
  "objective",
  "education",
  "experience",
  "skills",
  "languages",
  "references",
];

type EntryField = "education" | "experience" | "languages" | "references";

type EntryTypes = {
  [K in EntryField]: CVData[K][number];
};

interface CvStore {
  templateKey: TemplateKey;
  language: CV["language"];
  currentStep: number;
  data: CVData;

  // --- template & language ---
  setTemplate: (key: TemplateKey) => void;
  setLanguage: (lang: CV["language"]) => void;

  // --- step navigation ---
  steps: string[];
  nextStep: () => void;
  prevStep: () => void;
  goToStep: (index: number) => void;

  // --- personal info (single object, partial updates) ---
  updatePersonal: (partial: Partial<Personal>) => void;

  // --- objective (plain string) ---
  setObjective: (text: string) => void;

  // --- skills (technical/soft arrays) ---
  updateSkills: (partial: Partial<Skills>) => void;

  // --- generic array helpers, reused for education/experience/languages/references ---
  addEntry: <K extends EntryField>(field: K, entry: EntryTypes[K]) => void;
  updateEntry: <K extends EntryField>(
    field: K,
    index: number,
    partial: Partial<EntryTypes[K]>,
  ) => void;
  removeEntry: <K extends EntryField>(field: K, index: number) => void;

  // --- bulk data helpers ---
  setData: (data: CVData) => void;

  // --- full payload, ready for cvSchema.parse() ---
  getFullData: () => CV;
  reset: () => void;
}

function addEntryToData<K extends EntryField>(
  data: CVData,
  field: K,
  entry: EntryTypes[K],
): CVData {
  const entries = data[field] as EntryTypes[K][];
  return {
    ...data,
    [field]: [...entries, entry],
  } as CVData;
}

function updateEntryInData<K extends EntryField>(
  data: CVData,
  field: K,
  index: number,
  partial: Partial<EntryTypes[K]>,
): CVData {
  const entries = data[field] as EntryTypes[K][];
  return {
    ...data,
    [field]: entries.map((item, i) =>
      i === index ? { ...item, ...partial } : item,
    ),
  } as CVData;
}

function removeEntryFromData<K extends EntryField>(
  data: CVData,
  field: K,
  index: number,
): CVData {
  const entries = data[field] as EntryTypes[K][];
  return {
    ...data,
    [field]: entries.filter((_, i) => i !== index),
  } as CVData;
}

export const useCvStore = create<CvStore>()(
  persist(
    (set, get) => ({
      templateKey: "classic",
      language: "en",
      currentStep: 0,
      data: createInitialData(),

      // --- template & language ---
      setTemplate: (key) => set({ templateKey: key }),
      setLanguage: (lang) => set({ language: lang }),

      // --- step navigation ---
      steps,
      nextStep: () =>
        set((state) => ({
          currentStep: Math.min(state.currentStep + 1, steps.length - 1),
        })),
      prevStep: () =>
        set((state) => ({ currentStep: Math.max(state.currentStep - 1, 0) })),
      goToStep: (index) => set({ currentStep: index }),

      // --- personal info (single object, partial updates) ---
      updatePersonal: (partial) =>
        set((state) => ({
          data: {
            ...state.data,
            personal: { ...state.data.personal, ...partial },
          },
        })),

      // --- objective (plain string) ---
      setObjective: (text) =>
        set((state) => ({ data: { ...state.data, objective: text } })),

      // --- skills (technical/soft arrays) ---
      updateSkills: (partial) =>
        set((state) => ({
          data: { ...state.data, skills: { ...state.data.skills, ...partial } },
        })),

      // --- generic array helpers, reused for education/experience/languages/references ---
      addEntry: (field, entry) =>
        set((state) => ({
          data: addEntryToData(state.data, field, entry),
        })),

      updateEntry: (field, index, partial) =>
        set((state) => ({
          data: updateEntryInData(state.data, field, index, partial),
        })),

      removeEntry: (field, index) =>
        set((state) => ({
          data: removeEntryFromData(state.data, field, index),
        })),

      // --- bulk data helpers ---
      setData: (data) => set({ data: structuredClone(data) }),

      // --- full payload, ready for cvSchema.parse() ---
      getFullData: () => ({
        templateKey: get().templateKey,
        language: get().language,
        ...get().data,
      }),

      reset: () =>
        set({
          templateKey: "classic",
          language: "en",
          currentStep: 0,
          data: createInitialData(),
        }),
    }),
    {
      name: "ethiocv-draft",
      partialize: (state) => ({
        data: state.data,
        templateKey: state.templateKey,
      }),
    },
  ),
);

export function useCvHydrated() {
  return useSyncExternalStore(
    (onStoreChange) => useCvStore.persist.onFinishHydration(onStoreChange),
    () => useCvStore.persist.hasHydrated(),
    () => false,
  );
}

export default useCvStore;
