import { TProp } from "@/types";
import { useTranslationStore } from "../store/lang";
import { translations } from "../translation";

export default function useTranslate(): TProp {
  const { language } = useTranslationStore();
  
  return (key: string) => translations[language]?.[key] || key;
};
