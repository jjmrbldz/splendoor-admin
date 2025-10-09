import { create } from "zustand";
import { persist } from "zustand/middleware";

export type Language = "en" | "kr"; // Add more languages if needed

interface TranslationState {
  language: Language;
  setLanguage: (lang: Language) => void;
}

export const useTranslationStore = create(
  persist<TranslationState>(
    (set) => ({
      language: "en", // Default language
      setLanguage: (lang) => set({ language: lang }),
    }),
    {
      name: "language", // Key for localStorage
    }
  )
);
