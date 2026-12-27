"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { mockCars } from "@/data/mockCars";
import { useContentLocale } from "@/hooks/useContentLocale";
import { whatsappUrl } from "@/lib/site";
import { SectionHeader } from "../SectionHeader";
import { CarShowroom, type ShowroomCar } from "./CarShowroom";
import { OfferCard, type Offer } from "./OfferCard";

// السعر والصورة والاسم من بيانات الموقع نفسها، فالعرض بيطابق الصفحة اللي بيفتحها
const CAR_OFFERS = [
  { id: "3", key: "mercedes", faces: "right" },
  { id: "2", key: "fortuner", faces: "right" },
  { id: "5", key: "hyundai", faces: "right" },
  { id: "4", key: "optra", faces: "left" },
] as const;
const lowestPrice = (tripType: "arrival" | "departure") =>
  Math.min(...mockCars.map((car) => car.pricing[tripType]?.price ?? Infinity));

function useOffers() {
  const t = useTranslations("HeroSections");
  const tBooking = useTranslations("Booking");
  const tCard = useTranslations("CarCard");
  const tWhatsApp = useTranslations("WhatsApp");
  const locale = useContentLocale();

  const cars: ShowroomCar[] = CAR_OFFERS.flatMap(({ id, key, faces }) => {
    const car = mockCars.find(({ specs }) => specs.id === id);
    if (!car) return [];
    return {
      id,
      cutout: car.specs.cutout,
      faces,
      name: car.specs.name[locale],
      badge: t(`carRental.offers.${key}.badgeLabel`),
      seats: tCard("seatsCount", { count: car.specs.seats }),
      luggage: tCard("luggageCount", { count: car.specs.luggage }),
      price: car.pricing.arrival?.price ?? 0,
      priceUnit: tBooking("tripArrival"),
      ctaLabel: t("carRental.offerCommon.ctaLabel"),
    };
  });

  const travelOffer = (
    key: "cairoPickup" | "borgElArabDropoff" | "sharmTickets" | "dubaiTickets",
    offer: Pick<Offer, "image" | "from" | "to" | "priceFrom" | "href">,
  ): Offer => ({
    ...offer,
    badgeLabel: t(`travel.offers.${key}.badgeLabel`),
    title: t(`travel.offers.${key}.title`),
    subtitle: t(`travel.offers.${key}.subtitle`),
    priceUnit: t(`travel.offers.${key}.priceUnit`),
    ctaLabel: t(`travel.offers.${key}.ctaLabel`),
  });
  // مفيش صفحة لتذاكر الطيران، فالعرض بيفتح واتساب باسم الرحلة
  const ticketHref = (key: "sharmTickets" | "dubaiTickets") =>
    whatsappUrl(
      tWhatsApp("offer", { offer: t(`travel.offers.${key}.title`) }),
    );

  const airport: Offer[] = [
    travelOffer("cairoPickup", {
      image: "/image/air_1.jpg",
      from: "CAI",
      priceFrom: lowestPrice("arrival"),
      href: "/feature/fast-track?trip=arrival&airport=cai#cars",
    }),
    travelOffer("borgElArabDropoff", {
      image: "/image/air_2.jpg",
      to: "HBE",
      priceFrom: lowestPrice("departure"),
      href: "/feature/fast-track?trip=departure&airport=hbe#cars",
    }),
    travelOffer("sharmTickets", {
      image: "/image/air_3.jpg",
      from: "CAI",
      to: "SSH",
      priceFrom: 2800,
      href: ticketHref("sharmTickets"),
    }),
    travelOffer("dubaiTickets", {
      image: "/image/air_4.jpeg",
      from: "CAI",
      to: "DXB",
      priceFrom: 6200,
      href: ticketHref("dubaiTickets"),
    }),
  ];

  return { cars, airport };
}

const TABS = [
  { id: "carRental", navKey: "limousine", href: "/feature/lemozeen" },
  { id: "travel", navKey: "fastTrack", href: "/feature/fast-track" },
] as const;

export function OffersSection() {
  const t = useTranslations("HomeOffers");
  const tSections = useTranslations("HeroSections");
  const tNav = useTranslations("Nav");
  const { cars, airport } = useOffers();
  const [active, setActive] = useState<(typeof TABS)[number]>(TABS[0]);

  return (
    <section className="overflow-x-clip bg-secondary pt-20 dark:bg-background md:pt-28">
      <div className="container-page">
        <SectionHeader
          title={t("eyebrow")}
          action={
            <div role="tablist" className="flex rounded-full bg-card p-1">
              {TABS.map((tab) => {
                const isActive = tab.id === active.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    id={`offers-tab-${tab.id}`}
                    aria-selected={isActive}
                    aria-controls="offers-panel"
                    onClick={() => setActive(tab)}
                    className={`h-11 rounded-full px-5 text-sm font-semibold transition-colors ${
                      isActive
                        ? "bg-night text-white dark:bg-gold dark:text-night"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {tNav(tab.navKey)}
                  </button>
                );
              })}
            </div>
          }
        />
      </div>

      <div
        role="tabpanel"
        id="offers-panel"
        aria-labelledby={`offers-tab-${active.id}`}
      >
        <div className="container-page mb-8 flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
          <p className="max-w-2xl text-muted-foreground">
            {tSections(`${active.id}.description`)}
          </p>
          <Link
            href={active.href}
            className="flex items-center gap-1.5 text-sm font-semibold text-brand hover:underline"
          >
            {tSections(`${active.id}.cta`)}
            <ArrowRight className="h-4 w-4 rtl:rotate-180" />
          </Link>
        </div>

        {active.id === "carRental" ? (
          <CarShowroom cars={cars} />
        ) : (
          <div className="container-page grid gap-6 pb-20 md:pb-28 xl:grid-cols-2">
            {airport.map((offer) => (
              <OfferCard key={offer.title} {...offer} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
