import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { CarDetails } from "@/component_items/cars/CarDetails";
import { getCarDetails } from "@/data/carDetails";
import { mockCars } from "@/data/mockCars";
import { buildMetadata, type LocaleParams } from "@/lib/seo";

type Props = LocaleParams<{ id: string }>;

export function generateStaticParams() {
  return mockCars.map((car) => ({ id: car.specs.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, id } = await params;
  const car = getCarDetails(id);
  if (!car) return {};
  const t = await getTranslations({ locale, namespace: "Nav" });
  const contentLocale = locale === "ar" ? "ar" : "en";

  return buildMetadata({
    locale,
    path: `/feature/lemozeen/${id}`,
    title: `${car.specs.name[contentLocale]} — ${t("limousine")}`,
    description: car.description[contentLocale],
  });
}

export default async function CarDetailsPage({ params }: Props) {
  const { locale, id } = await params;
  setRequestLocale(locale);
  const car = getCarDetails(id);
  if (!car) notFound();

  return <CarDetails car={car} />;
}
