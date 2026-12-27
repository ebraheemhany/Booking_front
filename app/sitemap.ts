import type { MetadataRoute } from "next";
import { mockHotelDetails } from "@/component_items/hotels/mockHotelDetails";
import { mockCars } from "@/data/mockCars";
import { routing } from "@/i18n/routing";
import { languageUrls, SITE_URL } from "@/lib/seo";

const paths = [
  "",
  "/feature/lemozeen",
  "/feature/fast-track",
  "/feature/fast-track/packages",
  "/feature/stays",
  ...mockCars.map(({ specs }) => `/feature/lemozeen/${specs.id}`),
  ...mockHotelDetails.map(({ id }) => `/feature/stays/${id}`),
  "/terms",
  "/privacy",
  "/credits",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.flatMap((path) =>
    routing.locales.map((locale) => ({
      url: `${SITE_URL}/${locale}${path}`,
      alternates: { languages: languageUrls(path) },
    })),
  );
}
