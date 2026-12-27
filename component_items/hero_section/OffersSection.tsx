"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { ArrowRight, BedDouble, CarFront, Plane } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { mockCars } from "@/data/mockCars";
import { useContentLocale } from "@/hooks/useContentLocale";
import { whatsappUrl } from "@/lib/site";
import { mockHotelDetails } from "../hotels/mockHotelDetails";
import { SectionHeader } from "../SectionHeader";
import { OfferCard, type Offer } from "./OfferCard";

interface OfferSection {
  id: string;
  navKey: "stays" | "limousine" | "fastTrack";
  href: string;
  icon: React.ElementType;
  description: string;
  cta: string;
  offers: Offer[];
}

// السعر والصورة والاسم من بيانات الموقع نفسها، فالعرض بيطابق الصفحة اللي بيفتحها
const HOTEL_IDS = ["3", "2", "6", "1"];
const CAR_OFFERS = [
  { id: "5", key: "hyundai" },
  { id: "2", key: "fortuner" },
  { id: "3", key: "mercedes" },
  { id: "4", key: "optra" },
];
const lowestPrice = (tripType: "arrival" | "departure") =>
  Math.min(...mockCars.map((car) => car.pricing[tripType]?.price ?? Infinity));

function useSections(): OfferSection[] {
  const t = useTranslations("HeroSections");
  const tBooking = useTranslations("Booking");
  const tCard = useTranslations("CarCard");
  const tWhatsApp = useTranslations("WhatsApp");
  const locale = useContentLocale();

  const hotelOffers: Offer[] = HOTEL_IDS.flatMap((id) => {
    const hotel = mockHotelDetails.find((h) => h.id === id);
    if (!hotel) return [];
    return {
      href: `/feature/stays/${id}`,
      image: hotel.image,
      badgeLabel: hotel.location[locale],
      title: hotel.name[locale],
      rating: hotel.stars,
      priceFrom: hotel.pricePerNight,
      priceUnit: t("stays.offerCommon.priceUnit"),
      ctaLabel: t("stays.offerCommon.ctaLabel"),
    };
  });

  const carOffers: Offer[] = CAR_OFFERS.flatMap(({ id, key }) => {
    const car = mockCars.find(({ specs }) => specs.id === id);
    if (!car) return [];
    return {
      href: `/feature/lemozeen/${id}`,
      image: car.specs.image,
      badgeLabel: t(`carRental.offers.${key}.badgeLabel`),
      title: car.specs.name[locale],
      subtitle: `${tCard("seatsCount", { count: car.specs.seats })} · ${tCard(
        "luggageCount",
        { count: car.specs.luggage },
      )}`,
      priceFrom: car.pricing.arrival?.price ?? 0,
      priceUnit: tBooking("tripArrival"),
      ctaLabel: t("carRental.offerCommon.ctaLabel"),
    };
  });

  const travelOffer = (
    key: "cairoPickup" | "borgElArabDropoff" | "sharmTickets" | "dubaiTickets",
    offer: Pick<Offer, "image" | "priceFrom" | "href">,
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

  return [
    {
      id: "stays",
      navKey: "stays",
      href: "/feature/stays",
      icon: BedDouble,
      description: t("stays.description"),
      cta: t("stays.cta"),
      offers: hotelOffers,
    },
    {
      id: "carRental",
      navKey: "limousine",
      href: "/feature/lemozeen",
      icon: CarFront,
      description: t("carRental.description"),
      cta: t("carRental.cta"),
      offers: carOffers,
    },
    {
      id: "travel",
      navKey: "fastTrack",
      href: "/feature/fast-track",
      icon: Plane,
      description: t("travel.description"),
      cta: t("travel.cta"),
      offers: [
        travelOffer("cairoPickup", {
          image: "/image/air_1.jpg",
          priceFrom: lowestPrice("arrival"),
          href: "/feature/fast-track?trip=arrival&airport=cai#cars",
        }),
        travelOffer("borgElArabDropoff", {
          image: "/image/air_2.jpg",
          priceFrom: lowestPrice("departure"),
          href: "/feature/fast-track?trip=departure&airport=hbe#cars",
        }),
        travelOffer("sharmTickets", {
          image: "/image/air_3.jpg",
          priceFrom: 2800,
          href: ticketHref("sharmTickets"),
        }),
        travelOffer("dubaiTickets", {
          image: "/image/air_4.jpeg",
          priceFrom: 6200,
          href: ticketHref("dubaiTickets"),
        }),
      ],
    },
  ];
}

export function OffersSection() {
  const t = useTranslations("HomeOffers");
  const tNav = useTranslations("Nav");
  const sections = useSections();
  const [activeId, setActiveId] = useState(sections[0].id);
  const active = sections.find((s) => s.id === activeId) ?? sections[0];

  return (
    <section className="container-page py-16 md:py-24">
      <SectionHeader
        eyebrow={t("eyebrow")}
        title={t("title")}
        action={
          <div role="tablist" className="flex rounded-xl bg-muted p-1">
            {sections.map(({ id, navKey, icon: Icon }) => {
              const isActive = id === active.id;
              return (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  id={`offers-tab-${id}`}
                  aria-selected={isActive}
                  aria-controls="offers-panel"
                  onClick={() => setActiveId(id)}
                  className={`flex h-10 items-center gap-2 rounded-lg px-3 text-sm font-semibold transition-colors sm:px-4 ${
                    isActive
                      ? "bg-card text-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <Icon className="hidden h-4 w-4 sm:block" />
                  {tNav(navKey)}
                </button>
              );
            })}
          </div>
        }
      />

      <div
        role="tabpanel"
        id="offers-panel"
        aria-labelledby={`offers-tab-${active.id}`}
      >
        <div className="mb-6 flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
          <p className="max-w-2xl text-muted-foreground">
            {active.description}
          </p>
          <Link
            href={active.href}
            className="flex items-center gap-1.5 text-sm font-semibold text-brand hover:underline"
          >
            {active.cta}
            <ArrowRight className="h-4 w-4 rtl:rotate-180" />
          </Link>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {active.offers.map((offer) => (
            <OfferCard key={offer.title} {...offer} />
          ))}
        </div>
      </div>
    </section>
  );
}
