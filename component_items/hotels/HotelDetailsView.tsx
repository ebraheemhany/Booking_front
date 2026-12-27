"use client";

import { useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useSelector } from "react-redux";
import { Check } from "lucide-react";
import { useContentLocale } from "@/hooks/useContentLocale";
import type { RootState } from "@/store/store";
import { HotelBookingCard } from "./HotelBookingCard";
import type { HotelDetails } from "./HotelCard";
import { RoomListItem } from "./RoomListItem";
import { StayStage } from "./StayStage";

export function HotelDetailsView({ hotel }: { hotel: HotelDetails }) {
  const t = useTranslations("Hotels");
  const locale = useContentLocale();

  const guests = useSelector(
    ({ staySearch }: RootState) => staySearch.adults + staySearch.children,
  );
  const [choice, setChoice] = useState<{
    roomId: string;
    breakfast: boolean;
  } | null>(null);

  // لحد ما العميل يختار: أول غرفة تكفي عدد الضيوف
  const selectedRoom = choice
    ? hotel.rooms.find((room) => room.id === choice.roomId)
    : hotel.rooms.find((room) => room.maxGuests >= guests);
  const withBreakfast = choice?.breakfast ?? false;

  return (
    <>
      <StayStage hotel={hotel} />

      <div className="container-page grid grid-cols-1 gap-8 py-8 md:py-12 lg:grid-cols-[minmax(0,1fr)_28rem]">
        <div className="min-w-0 space-y-10">
          <section>
            <h2 className="text-3xl">{t("chooseRoom")}</h2>
            <p className="mt-2 leading-relaxed text-muted-foreground">
              {locale === "ar"
                ? "الصور للوجهة والأسعار تقديرية. نرسل لك اسم المكان وصور الغرف ونؤكد السعر النهائي عبر واتساب قبل الدفع."
                : "Photos show the destination and prices are estimates. We send you the property name and room photos, and confirm the final price on WhatsApp before you pay."}
            </p>
            <div className="mt-6 space-y-4">
              {hotel.rooms.map((room) => (
                <RoomListItem
                  key={room.id}
                  room={room}
                  guests={guests}
                  isSelected={selectedRoom?.id === room.id}
                  withBreakfast={withBreakfast}
                  onSelect={(breakfast) =>
                    setChoice({ roomId: room.id, breakfast })
                  }
                />
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-3xl">{t("tabFacilities")}</h2>
            <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-3">
              {hotel.facilities.map((facility) => (
                <li key={facility} className="flex items-center gap-2.5">
                  <Check className="h-4 w-4 shrink-0 text-brand" />
                  {t(`amenity_${facility}`)}
                </li>
              ))}
            </ul>
          </section>

          {hotel.images.slice(1).map((src) => (
            <div
              key={src}
              className="relative aspect-video overflow-hidden rounded-3xl"
            >
              <Image
                src={src}
                alt={hotel.location[locale]}
                fill
                sizes="(max-width: 1024px) 100vw, 740px"
                className="object-cover"
              />
            </div>
          ))}
        </div>

        <div className="lg:sticky lg:top-24 lg:self-start">
          <HotelBookingCard
            hotel={hotel}
            selectedRoom={selectedRoom}
            withBreakfast={withBreakfast}
          />
        </div>
      </div>
    </>
  );
}
