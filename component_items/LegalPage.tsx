import { useLocale } from "next-intl";
import type { LegalDocument } from "@/data/legal";
import { formatDate } from "@/lib/format";

/** النص متوفر بالعربي والإنجليزي بس، فباقي اللغات بتعرض الإنجليزي */
export function LegalPage({
  title,
  updatedLabel,
  documents,
}: {
  title: string;
  updatedLabel: string;
  documents: Record<"ar" | "en", LegalDocument>;
}) {
  const locale = useLocale();
  const contentLocale = locale === "ar" ? "ar" : "en";
  const { updatedAt, intro, sections } = documents[contentLocale];

  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-12 md:py-16">
      <h1 className="text-3xl font-bold md:text-4xl">{title}</h1>
      <p className="mt-3 text-sm text-muted-foreground">
        {updatedLabel} {formatDate(new Date(updatedAt), locale)}
      </p>
      <div lang={contentLocale} className="mt-8 leading-loose">
        <p>{intro}</p>
        {sections.map((section) => (
          <section key={section.title} className="mt-9">
            <h2 className="text-xl font-bold">{section.title}</h2>
            {section.body.map((paragraph) => (
              <p key={paragraph} className="mt-3 text-muted-foreground">
                {paragraph}
              </p>
            ))}
          </section>
        ))}
      </div>
    </div>
  );
}
