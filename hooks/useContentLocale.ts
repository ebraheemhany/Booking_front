import { useLocale } from "next-intl";

/**
 * بيانات العربيات والفنادق متوفرة بالعربي والإنجليزي بس،
 * فأي لغة تانية في الموقع بتعرض النسخة الإنجليزية.
 */
export function useContentLocale(): "ar" | "en" {
  return useLocale() === "ar" ? "ar" : "en";
}
