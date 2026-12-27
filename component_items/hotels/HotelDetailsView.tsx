"use client";
import { useContentLocale } from "@/hooks/useContentLocale";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { useSelector } from "react-redux";
import { HotelGallery } from "./HotelGallery";
import { HotelDetailsTabs } from "./HotelDetailsTabs";
import { HotelBookingCard } from "./HotelBookingCard";
import { RoomListItem } from "./RoomListItem";
import type { HotelDetails } from "./HotelCard";
import type { RootState } from "@/store/store";

export function HotelDetailsView({ hotel }: { hotel: HotelDetails }) {
  const t = useTranslations("Hotels");
  const locale = useContentLocale();

  const guests = useSelector(
    ({ staySearch }: RootState) => staySearch.adults + staySearch.children,
  );
  const [activeTab, setActiveTab] = useState<"rooms" | "facilities" | "photos">(
    "rooms",
  );
  const [selectedRoomId, setSelectedRoomId] = useState<string | null>(null);
  const [withBreakfast, setWithBreakfast] = useState(false);

  const selectedRoom = hotel.rooms.find((r) => r.id === selectedRoomId);

  return (
    <div className="container-page py-6 md:py-10">
      <HotelGallery
        images={hotel.images}
        hotelName={hotel.name[locale]}
        location={hotel.location[locale]}
      />
      <p className="mt-3 text-sm text-muted-foreground">
        {locale === "ar"
          ? "الصور للوجهة والأسعار تقديرية. نرسل لك اسم المكان وصور الغرف ونؤكد السعر النهائي عبر واتساب قبل الدفع."
          : "Photos show the destination and prices are estimates. We send you the property name and room photos, and confirm the final price on WhatsApp before you pay."}
      </p>

      <div className="mt-4 grid grid-cols-1 gap-6 lg:grid-cols-[1fr_340px]">
        <div>
          <HotelDetailsTabs active={activeTab} onChange={setActiveTab} />

          {activeTab === "rooms" && (
            <div className="mt-4 space-y-4">
              {hotel.rooms.map((room) => (
                <RoomListItem
                  key={room.id}
                  room={room}
                  guests={guests}
                  isSelected={selectedRoomId === room.id}
                  withBreakfast={selectedRoomId === room.id && withBreakfast}
                  onSelect={(breakfast) => {
                    setSelectedRoomId(room.id);
                    setWithBreakfast(breakfast);
                  }}
                />
              ))}
            </div>
          )}

          {activeTab === "facilities" && (
            <div className="mt-4 flex flex-wrap gap-2">
              {hotel.facilities.map((f) => (
                <span
                  key={f}
                  className="rounded-lg border border-border px-3 py-2 text-sm text-foreground/85"
                >
                  {t(`amenity_${f}`)}
                </span>
              ))}
            </div>
          )}

          {activeTab === "photos" && (
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {hotel.images.map((img, i) => (
                <div
                  key={i}
                  className="relative aspect-square overflow-hidden rounded-lg"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={img}
                    alt={`${hotel.name[locale]} ${i + 1}`}
                    className="h-full w-full object-cover"
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="lg:sticky lg:top-24 lg:self-start">
          <HotelBookingCard
            hotel={hotel}
            selectedRoom={selectedRoom}
            withBreakfast={withBreakfast}
          />
        </div>
      </div>
    </div>
  );
}
