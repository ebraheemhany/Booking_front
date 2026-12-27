"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { Pause, Play } from "lucide-react";
import { useContentLocale } from "@/hooks/useContentLocale";

const slides = [
  {
    image: "/image/egypt-giza-sunset.webp",
    place: { ar: "الأهرامات، الجيزة", en: "The Pyramids, Giza" },
    position: "object-[65%_100%]",
  },
  {
    image: "/image/egypt-felucca.webp",
    place: { ar: "النيل، أسوان", en: "The Nile, Aswan" },
    position: "object-[30%_60%]",
  },
  {
    image: "/image/egypt-philae.webp",
    place: { ar: "معبد فيلة، أسوان", en: "Philae Temple, Aswan" },
    position: "object-center",
  },
];
const SLIDE_MS = 7000;

/** صور مصر في خلفية الصفحة الرئيسية */
export function HeroSlides() {
  const t = useTranslations("Common");
  const locale = useContentLocale();
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  // باقي الصور بتتحمّل بعد الأولى عشان الصفحة تفتح بسرعة
  const [loaded, setLoaded] = useState(1);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoaded(slides.length);
      setPlaying(
        !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
      );
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(
      () => setActive((index) => (index + 1) % slides.length),
      SLIDE_MS,
    );
    return () => clearTimeout(timer);
  }, [playing, active]);

  const PlayIcon = playing ? Pause : Play;

  return (
    <>
      <div className="absolute inset-0 -z-20 bg-night">
        {slides.slice(0, loaded).map(({ image, position }, index) => (
          <Image
            key={image}
            src={image}
            alt=""
            fill
            preload={index === 0}
            fetchPriority={index === 0 ? "high" : "low"}
            sizes="100vw"
            className={`object-cover transition-opacity duration-[1600ms] ${position} ${
              index === active ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
      </div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/75 via-black/20 to-black/45" />

      <div className="flex items-center gap-4 text-sm text-white">
        <button
          type="button"
          onClick={() => {
            setLoaded(slides.length);
            setPlaying(!playing);
          }}
          aria-label={playing ? t("pauseSlides") : t("playSlides")}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-white/50 transition-colors hover:bg-white/15"
        >
          <PlayIcon className="h-3.5 w-3.5 fill-current" />
        </button>
        {slides.map(({ image, place }, index) => (
          <button
            key={image}
            type="button"
            aria-current={index === active}
            onClick={() => {
              setLoaded(slides.length);
              setActive(index);
            }}
            className={`border-b py-1.5 transition-colors ${
              index === active
                ? "border-white"
                : "border-transparent text-white/75 hover:text-white max-md:hidden"
            }`}
          >
            {place[locale]}
          </button>
        ))}
      </div>
    </>
  );
}
