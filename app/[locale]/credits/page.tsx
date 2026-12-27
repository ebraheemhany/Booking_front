import type { Metadata } from "next";
import Image from "next/image";
import { setRequestLocale } from "next-intl/server";
import { imageCredits, licenseUrl, sourceUrl } from "@/data/imageCredits";
import { buildMetadata, type LocaleParams } from "@/lib/seo";

const copy = {
  ar: {
    title: "مصادر الصور",
    intro:
      "هذه الصور من Wikimedia Commons بتراخيص تسمح بالاستخدام التجاري. قصصنا الصور وغيّرنا حجمها، وأخفينا بعض لوحات السيارات، وأزلنا خلفية بعض الصور وعدّلنا ألوانها أو أضفنا إليها ظلًا. النسخ المعدلة من صور CC BY-SA متاحة بالرخصة نفسها.",
  },
  en: {
    title: "Photo credits",
    intro:
      "These photos come from Wikimedia Commons under licences that allow commercial use. We cropped and resized them and hid some number plates. For some photos we also removed the background and changed the colours or added a shadow. Our edited versions of CC BY-SA photos are available under the same licence.",
  },
};

export async function generateMetadata({
  params,
}: LocaleParams): Promise<Metadata> {
  const { locale } = await params;
  return buildMetadata({
    locale,
    path: "/credits",
    title: copy[locale === "ar" ? "ar" : "en"].title,
  });
}

export default async function CreditsPage({ params }: LocaleParams) {
  const { locale } = await params;
  setRequestLocale(locale);
  const { title, intro } = copy[locale === "ar" ? "ar" : "en"];

  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-12 md:py-16">
      <h1 className="text-3xl font-bold md:text-4xl">{title}</h1>
      <p className="mt-4 leading-relaxed text-muted-foreground">{intro}</p>
      <ul className="mt-8 divide-y divide-border">
        {imageCredits.map(({ image, file, author, license }) => (
          <li key={image} className="flex items-center gap-4 py-4">
            <div className="relative h-14 w-20 shrink-0 overflow-hidden rounded-lg">
              <Image src={image} alt="" fill sizes="80px" className="object-cover" />
            </div>
            <div dir="ltr" className="min-w-0 text-start text-sm">
              <a
                href={sourceUrl(file)}
                className="font-semibold break-words hover:underline"
              >
                {file}
              </a>
              <p className="mt-1 text-muted-foreground">
                {author} ·{" "}
                <a href={licenseUrl(license)} className="hover:underline">
                  {license}
                </a>
              </p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
