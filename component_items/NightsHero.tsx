import Image from "next/image";
import { useTranslations } from "next-intl";
import { Users } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import { SHOW_SOCIAL_PROOF, whatsappUrl } from "@/lib/site";

export function NightsHero() {
  const t = useTranslations("NightsHero");
  const tWhatsApp = useTranslations("WhatsApp");

  return (
    <section className="bg-[#0b1e3d] text-white dark:bg-[#101b2d]">
      <div className="grid lg:grid-cols-2">
        <div className="flex items-center px-4 py-14 sm:px-6 md:py-20 lg:ps-[max(2rem,calc((100vw-80rem)/2+2rem))] lg:pe-16">
          <div>
            <h2 className="text-3xl font-bold leading-tight md:text-4xl">
              {t("title")}
            </h2>
            <p className="mt-4 max-w-lg leading-relaxed text-white/75 md:text-lg">
              {t("description")}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <a
                href={whatsappUrl(tWhatsApp("general"))}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-12 items-center gap-2.5 rounded-lg bg-primary px-6 font-bold text-primary-foreground transition-colors hover:bg-[#d8bc86]"
              >
                <FaWhatsapp className="h-5 w-5" />
                {t("chatWithUs")}
              </a>
              {SHOW_SOCIAL_PROOF && (
                <p className="flex items-center gap-2 text-sm text-white/75">
                  <Users className="h-4 w-4 text-primary" />
                  {t("trustedBy")}
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="relative min-h-72 lg:min-h-[28rem]">
          <Image
            src="/image/car_2.webp"
            alt=""
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
