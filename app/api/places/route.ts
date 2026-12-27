import { NextRequest, NextResponse } from "next/server";
import { uniqueParts } from "@/lib/geo";

interface PhotonFeature {
  properties: Partial<
    Record<
      | "name"
      | "housenumber"
      | "street"
      | "district"
      | "city"
      | "state"
      | "countrycode",
      string
    >
  >;
  geometry: { coordinates: [number, number] };
}

/** Photon مابيترجمش غير للغات دي، وdefault بيرجّع الاسم المحلي (عربي في مصر) */
const PHOTON_LANGS = ["en", "de"];
const EGYPT_BOX = "24.6,21.9,37,31.9";

/** اقتراحات أماكن في مصر أثناء الكتابة */
export async function GET(req: NextRequest) {
  const params = req.nextUrl.searchParams;
  const query = params.get("q")?.trim().slice(0, 100) ?? "";
  if (query.length < 2) return NextResponse.json({ results: [] });

  const locale = params.get("locale") ?? "ar";
  const lang =
    locale === "ar" ? "default" : PHOTON_LANGS.includes(locale) ? locale : "en";
  const search = new URLSearchParams({
    q: query,
    limit: "8",
    bbox: EGYPT_BOX,
    lang,
    // الأماكن القريبة من القاهرة الأول
    lat: "30.05",
    lon: "31.24",
  });

  try {
    const res = await fetch(`https://photon.komoot.io/api/?${search}`, {
      headers: { "User-Agent": "Masar-App/1.0" },
      next: { revalidate: 86400 },
      signal: AbortSignal.timeout(6000),
    });
    if (!res.ok) throw new Error(`Photon ${res.status}`);

    const { features } = (await res.json()) as { features: PhotonFeature[] };
    const seen = new Set<string>();
    const results = features.flatMap(({ properties: p, geometry }) => {
      if (p.countrycode !== "EG") return [];
      const street = [p.street, p.housenumber].filter(Boolean).join(" ");
      const parts = uniqueParts([p.name, street, p.district, p.city, p.state]);
      const address = parts.join(locale === "ar" ? "، " : ", ");
      if (!address || seen.has(address)) return [];
      seen.add(address);
      const [lng, lat] = geometry.coordinates;
      return [{ address, lat, lng }];
    });
    return NextResponse.json({ results: results.slice(0, 5) });
  } catch (err) {
    console.error("Place suggestions failed:", err);
    return NextResponse.json({ error: "Search unavailable" }, { status: 502 });
  }
}
