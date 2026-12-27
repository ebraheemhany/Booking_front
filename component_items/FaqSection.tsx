"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import {
  ArrowRight,
  CalendarCheck,
  CarFront,
  Compass,
  Languages,
  PlaneLanding,
  PlaneTakeoff,
  Sparkles,
  UserRound,
  Waves,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import logo from "@/public/image/logo.png";
import { Link } from "@/i18n/navigation";
import { whatsappUrl } from "@/lib/site";

// محطات الرحلة بالترتيب، ومن غير target الزرار بيفتح واتساب
const stops = [
  {
    key: "howToBook",
    icon: CalendarCheck,
    image: "/image/hero_2.jpg",
    target: "cars",
  },
  {
    key: "aiTripPlanner",
    icon: Sparkles,
    image: "/image/egypt-giza-sunset.webp",
    target: "stays",
  },
  {
    key: "flightTickets",
    icon: PlaneTakeoff,
    image: "/image/air_4.jpeg",
    target: null,
  },
  {
    key: "airportPickup",
    icon: PlaneLanding,
    image: "/image/air_1.jpg",
    target: "fastTrack",
  },
  {
    key: "carClasses",
    icon: CarFront,
    image: "/image/car_2.webp",
    target: "cars",
  },
  {
    key: "hireDriver",
    icon: UserRound,
    image: "/image/hero_car.webp",
    target: "cars",
  },
  {
    key: "englishDrivers",
    icon: Compass,
    image: "/image/egypt-philae.webp",
    target: "cars",
  },
  {
    key: "northCoastTrips",
    icon: Waves,
    image: "/image/stay-matrouh.webp",
    target: "cars",
  },
  {
    key: "arabicSupport",
    icon: Languages,
    image: "/image/stay-cairo.webp",
    target: null,
  },
] as const;

const targets = {
  cars: { href: "/feature/lemozeen", label: "carRental.cta" },
  fastTrack: { href: "/feature/fast-track", label: "travel.cta" },
  stays: { href: "/feature/stays", label: "stays.cta" },
} as const;

// أبعاد الطريق: المحطات الزوجي على القمة والفردي على القاع
const WIDTH = 1200;
const HEIGHT = 300;
const FIRST_X = 72;
const STEP = (WIDTH - FIRST_X * 2) / (stops.length - 1);
const pointAt = (index: number, rtl: boolean) => {
  const x = FIRST_X + index * STEP;
  return { x: rtl ? WIDTH - x : x, y: index % 2 ? 185 : 115 };
};
/** منحنى ناعم بين كل محطتين، وكل المنحنيات بنفس الطول */
const roadPath = (from: number, to: number, rtl: boolean) => {
  let path = "";
  for (let i = from; i <= to; i++) {
    const { x, y } = pointAt(i, rtl);
    if (i === from) {
      path = `M ${x} ${y}`;
      continue;
    }
    const previous = pointAt(i - 1, rtl);
    const middle = (previous.x + x) / 2;
    path += ` C ${middle} ${previous.y} ${middle} ${y} ${x} ${y}`;
  }
  return path;
};

function Road({ activeIndex, rtl }: { activeIndex: number; rtl: boolean }) {
  const last = stops.length - 1;
  const progress = (activeIndex / last) * 100;
  const route = roadPath(0, last, rtl);
  // الطريق بيكمل بره الشاشة من الناحيتين
  const full = roadPath(-6, last + 6, rtl);

  return (
    <svg
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      width={WIDTH}
      height={HEIGHT}
      fill="none"
      aria-hidden
      className="absolute inset-0 overflow-visible"
    >
      <path d={full} stroke="#1d4550" strokeWidth={42} />
      <path d={full} stroke="#113640" strokeWidth={37} />
      <path
        d={full}
        stroke="#fff"
        strokeOpacity={0.35}
        strokeWidth={2}
        strokeDasharray="12 12"
      />
      <path
        d={route}
        pathLength={100}
        stroke="var(--color-gold)"
        strokeWidth={4}
        strokeDasharray="100 100"
        strokeDashoffset={100 - progress}
        className="transition-[stroke-dashoffset] duration-1000 ease-in-out"
      />
      {/* العربية من فوق، ومقدمتها دايمًا في اتجاه الطريق */}
      <g
        className="transition-[offset-distance] duration-1000 ease-in-out"
        style={{
          offsetPath: `path("${route}")`,
          offsetDistance: `${progress}%`,
        }}
      >
        <path d="M30 -9 L78 -20 L78 20 L30 9 Z" fill="url(#faq-headlights)" />
        <rect
          x={-31}
          y={-14}
          width={62}
          height={28}
          rx={10}
          fill="var(--color-gold)"
        />
        <path d="M8 -11 q8 11 0 22 h-5 v-22 Z" fill="#0a2a33" />
        <path d="M-21 -10 q-4 10 0 20 h5 v-20 Z" fill="#0a2a33" />
        <rect x={-14} y={-10} width={15} height={20} rx={3} fill="#f3d9a4" />
        <rect x={26} y={-11} width={4} height={6} rx={2} fill="#fff" />
        <rect x={26} y={5} width={4} height={6} rx={2} fill="#fff" />
      </g>
      <defs>
        <linearGradient
          id="faq-headlights"
          x1="30"
          x2="78"
          y1="0"
          y2="0"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#fff3d0" stopOpacity={0.75} />
          <stop offset={1} stopColor="#fff3d0" stopOpacity={0} />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function FaqSection() {
  const t = useTranslations("FaqSection");
  const tCta = useTranslations("HeroSections");
  const tHero = useTranslations("NightsHero");
  const tWhatsApp = useTranslations("WhatsApp");
  const rtl = useLocale() === "ar";
  const [activeIndex, setActiveIndex] = useState(0);
  const scroller = useRef<HTMLDivElement>(null);

  const active = stops[activeIndex];
  const ActiveIcon = active.icon;
  const target = active.target ? targets[active.target] : null;

  const goTo = (index: number) => {
    setActiveIndex(index);
    // على الشاشات الصغيرة الطريق أعرض من الشاشة، فبيتحرك مع العربية
    const box = scroller.current;
    const stop = box?.querySelectorAll("li")[index];
    if (!box || !stop) return;
    const stopBox = stop.getBoundingClientRect();
    const view = box.getBoundingClientRect();
    box.scrollBy({
      left: stopBox.left + stopBox.width / 2 - (view.left + view.width / 2),
      behavior: "smooth",
    });
  };

  const ctaClass =
    "mt-6 inline-flex h-12 items-center gap-2.5 self-start rounded-full bg-gold px-6 font-semibold text-night transition-colors hover:bg-night hover:text-white";

  return (
    <section className="overflow-hidden bg-night py-20 text-white">
      <h2 className="container-page text-center text-4xl leading-tight md:text-5xl rtl:leading-[1.35]">
        {t("title")}
      </h2>

      <div
        ref={scroller}
        className="mt-4 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        <div className="flex w-fit min-w-full justify-center overflow-hidden px-6">
          <ol
            className="relative shrink-0"
            style={{ width: WIDTH, height: HEIGHT }}
          >
            <Road activeIndex={activeIndex} rtl={rtl} />
            {stops.map(({ key, icon: Icon }, index) => {
              const { x, y } = pointAt(index, rtl);
              const above = index % 2 === 0;
              const isActive = index === activeIndex;
              return (
                <li
                  key={key}
                  className="absolute w-32 -translate-x-1/2"
                  style={
                    above
                      ? { left: x, bottom: HEIGHT - y + 26 }
                      : { left: x, top: y + 26 }
                  }
                >
                  <button
                    type="button"
                    aria-pressed={isActive}
                    aria-label={t(`questions.${key}.q`)}
                    onClick={() => goTo(index)}
                    className={`group flex w-full items-center gap-1.5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold ${
                      above ? "flex-col" : "flex-col-reverse"
                    } ${isActive ? "text-gold" : "text-white/75 hover:text-white"}`}
                  >
                    <span className="whitespace-nowrap">
                      {t(`stops.${key}`)}
                    </span>
                    <span
                      className={`flex h-11 w-11 items-center justify-center rounded-full border transition-[background-color,border-color,color,scale] duration-300 ${
                        isActive
                          ? "scale-110 border-gold bg-gold text-night"
                          : "border-white/30 bg-night group-hover:border-gold group-hover:text-gold"
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
      </div>

      <div className="container-page mt-6">
        {/* تذكرة السفر: صورة، والإجابة، وكعب التذكرة بعد خط القطع */}
        <article className="mx-auto grid max-w-6xl overflow-hidden rounded-3xl bg-white text-night shadow-2xl shadow-black/40 lg:min-h-[22rem] lg:grid-cols-[21rem_1fr_14rem]">
          <div className="relative min-h-52 overflow-hidden">
            <Image
              key={active.key}
              src={active.image}
              alt=""
              fill
              sizes="(max-width: 1024px) 100vw, 40rem"
              className="animate-in object-cover duration-700 fade-in zoom-in-105"
            />
          </div>

          <div aria-live="polite" className="flex overflow-hidden">
            <div
              key={active.key}
              className="flex animate-in flex-col justify-center p-6 duration-700 fade-in md:p-10 ltr:slide-in-from-right-12 rtl:slide-in-from-left-12"
            >
              <h3 className="text-2xl leading-snug rtl:leading-[1.45] md:text-3xl xl:text-4xl xl:leading-tight">
                {t(`questions.${active.key}.q`)}
              </h3>
              <p className="mt-4 max-w-xl leading-relaxed text-night/80 md:text-lg md:leading-relaxed">
                {t(`questions.${active.key}.a`)}
              </p>
              {target ? (
                <Link href={target.href} className={ctaClass}>
                  {tCta(target.label)}
                  <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                </Link>
              ) : (
                <a
                  href={whatsappUrl(tWhatsApp("general"))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={ctaClass}
                >
                  <FaWhatsapp className="h-5 w-5" />
                  {tHero("chatWithUs")}
                </a>
              )}
            </div>
          </div>

          <div className="relative flex items-center justify-between gap-4 border-t-2 border-dashed border-night/20 bg-gold/15 p-6 lg:flex-col lg:border-s-2 lg:border-t-0 lg:py-8">
            <span className="absolute -start-4 -top-4 h-8 w-8 rounded-full bg-night" />
            <span className="absolute -end-4 -top-4 h-8 w-8 rounded-full bg-night lg:-bottom-4 lg:-start-4 lg:end-auto lg:top-auto" />
            <Image
              src={logo}
              alt=""
              width={72}
              height={72}
              className="max-lg:w-12"
            />
            <p className="flex items-center gap-2 text-center font-heading text-lg font-semibold lg:flex-col lg:gap-3 lg:text-xl">
              <ActiveIcon className="h-6 w-6 lg:h-8 lg:w-8" aria-hidden />
              {t(`stops.${active.key}`)}
            </p>
            <div className="flex gap-2">
              {[-1, 1].map((direction) => {
                const next = stops[activeIndex + direction];
                return (
                  <button
                    key={direction}
                    type="button"
                    disabled={!next}
                    aria-label={next && t(`questions.${next.key}.q`)}
                    onClick={() => goTo(activeIndex + direction)}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-night/30 transition-colors enabled:hover:bg-night enabled:hover:text-white disabled:opacity-30"
                  >
                    <ArrowRight
                      className={`h-5 w-5 ${
                        direction === 1 ? "rtl:rotate-180" : "ltr:rotate-180"
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </article>

        <p className="mt-8 text-center text-white/75">
          {t("helpTitle")}{" "}
          <a
            href={whatsappUrl(tWhatsApp("general"))}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-gold underline underline-offset-4 hover:text-white"
          >
            {tHero("chatWithUs")}
          </a>
        </p>
      </div>
    </section>
  );
}
