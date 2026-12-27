import { NextRequest, NextResponse } from "next/server";
import { hasLocale } from "next-intl";
import { routing } from "@/i18n/routing";
import { shortAddress } from "@/lib/geo";

interface NominatimPlace {
  display_name: string;
  lat: string;
  lon: string;
}

export async function GET(req: NextRequest) {
  const params = req.nextUrl.searchParams;
  const query = params.get("q")?.trim().slice(0, 200);
  if (!query) {
    return NextResponse.json({ error: "Missing query" }, { status: 400 });
  }
  const requested = params.get("locale");
  const locale = hasLocale(routing.locales, requested)
    ? requested
    : routing.defaultLocale;

  const search = new URLSearchParams({
    q: query,
    format: "json",
    limit: "5",
    countrycodes: "eg",
    "accept-language": locale,
  });

  try {
    const res = await fetch(
      `https://nominatim.openstreetmap.org/search?${search}`,
      {
        headers: { "User-Agent": "Masar-App/1.0" },
        next: { revalidate: 86400 },
      },
    );

    if (!res.ok) {
      console.error("Nominatim error:", res.status, await res.text());
      return NextResponse.json({ error: "Search unavailable" }, { status: 502 });
    }

    const results = ((await res.json()) as NominatimPlace[]).map((place) => ({
      address: shortAddress(place.display_name),
      lat: parseFloat(place.lat),
      lng: parseFloat(place.lon),
    }));

    return NextResponse.json({
      result: results[0] ? { ...results[0], address: query } : null,
      results,
    });
  } catch (err) {
    console.error("Geocode fetch failed:", err);
    return NextResponse.json({ error: "Search unavailable" }, { status: 502 });
  }
}
