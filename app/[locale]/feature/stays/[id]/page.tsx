import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { HotelDetailsView } from "@/component_items/hotels/HotelDetailsView";
import { mockHotelDetails } from "@/component_items/hotels/mockHotelDetails";
import { buildMetadata, type LocaleParams } from "@/lib/seo";

type Props = LocaleParams<{ id: string }>;

const findHotel = (id: string) =>
  mockHotelDetails.find((hotel) => hotel.id === id);

export function generateStaticParams() {
  return mockHotelDetails.map(({ id }) => ({ id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, id } = await params;
  const hotel = findHotel(id);
  if (!hotel) return {};
  const t = await getTranslations({ locale, namespace: "Meta" });
  const contentLocale = locale === "ar" ? "ar" : "en";
  const name = hotel.name[contentLocale];
  const city = hotel.location[contentLocale];

  return buildMetadata({
    locale,
    path: `/feature/stays/${id}`,
    title: `${name} — ${city}`,
    description: t("hotelDescription", { name, city, stars: hotel.stars }),
    image: hotel.image,
  });
}

export default async function HotelPage({ params }: Props) {
  const { locale, id } = await params;
  setRequestLocale(locale);
  const hotel = findHotel(id);
  if (!hotel) notFound();

  return <HotelDetailsView hotel={hotel} />;
}
