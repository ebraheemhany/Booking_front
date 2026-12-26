import { airportCoordinates } from "@/component_items/airportData";
import type { LocationValue } from "@/component_items/search/LocationPicker";

const airportNameKeywords: Record<string, keyof typeof airportCoordinates> = {
  القاهرة: "cai",
  "برج العرب": "hbe",
  الغردقة: "hrg",
  العلمين: "aac",
  "مرسى مطروح": "mum",
  "شرم الشيخ": "ssh",
  cairo: "cai",
  hurghada: "hrg",
  sharm: "ssh",
};

const AIRPORT_WORD =
  /مطار|airport|flughafen|аэропорт|аеропорт|aeropuerto|lotnisk/i;

/**
 * بيحوّل كلام العميل لمكان على الخريطة. اسم المدينة لوحده معناه المدينة نفسها،
 * إلا لو الخانة دي بتاعة مطار (isAirport).
 */
export async function resolveLocation(
  text?: string,
  isAirport = false,
): Promise<LocationValue | null> {
  if (!text) return null;

  if (isAirport || AIRPORT_WORD.test(text)) {
    const lower = text.toLowerCase();
    for (const [keyword, code] of Object.entries(airportNameKeywords)) {
      if (lower.includes(keyword)) {
        return { address: text, ...airportCoordinates[code] };
      }
    }
  }

  try {
    const res = await fetch(`/api/geocode?q=${encodeURIComponent(text)}`);
    const data = await res.json();
    return data.result ?? null;
  } catch (err) {
    console.error("resolveLocation failed:", err);
    return null;
  }
}