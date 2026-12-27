export interface GeoPoint {
  lat: number;
  lng: number;
}

export interface RouteResult {
  km: number;
  path: [number, number][];
}

/** بيشيل الأجزاء الفاضية والمكررة من العنوان */
export const uniqueParts = (parts: (string | undefined)[]): string[] => [
  ...new Set(parts.map((part) => part?.trim() ?? "").filter(Boolean)),
];

/**
 * عنوان Nominatim طويل: "شارع، قسم، حي، مدينة، 11712، مصر".
 * بنسيب أول 3 أجزاء والمدينة، من غير الرمز البريدي والدولة.
 */
export function shortAddress(displayName: string): string {
  const parts = displayName.split(/[,،]/);
  const local = uniqueParts(
    parts.slice(0, Math.max(1, parts.length - 1)),
  ).filter((part) => !/^[\d٠-٩]+$/.test(part));
  const kept =
    local.length > 4 ? [...local.slice(0, 3), local[local.length - 1]] : local;
  if (kept.length === 0) return displayName;
  return kept.join(/[\u0600-\u06FF]/.test(displayName) ? "، " : ", ");
}

/** يحوّل إحداثيات لعنوان مقروء بلغة المستخدم، ولو فشل يرجّع الإحداثيات نفسها */
export async function reverseGeocode(
  { lat, lng }: GeoPoint,
  locale: string,
): Promise<string> {
  const fallback = `${lat.toFixed(5)}, ${lng.toFixed(5)}`;
  try {
    const res = await fetch(
      `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json&accept-language=${locale}`,
    );
    if (!res.ok) return fallback;
    const data = await res.json();
    return data.display_name ? shortAddress(data.display_name) : fallback;
  } catch {
    return fallback;
  }
}

export function straightLineKm(a: GeoPoint, b: GeoPoint): number {
  const rad = Math.PI / 180;
  const h =
    Math.sin(((b.lat - a.lat) * rad) / 2) ** 2 +
    Math.cos(a.lat * rad) *
      Math.cos(b.lat * rad) *
      Math.sin(((b.lng - a.lng) * rad) / 2) ** 2;
  return 6371 * 2 * Math.atan2(Math.sqrt(h), Math.sqrt(1 - h));
}

/** مسار القيادة بين نقطتين، ولو الخدمة مش متاحة أو مفيش طريق يرجّع خط مستقيم */
export async function fetchDrivingRoute(
  a: GeoPoint,
  b: GeoPoint,
  signal?: AbortSignal,
): Promise<RouteResult> {
  try {
    const res = await fetch(
      `https://router.project-osrm.org/route/v1/driving/${a.lng},${a.lat};${b.lng},${b.lat}?overview=full&geometries=geojson`,
      { signal },
    );
    const route = (await res.json()).routes?.[0];
    if (route) {
      return {
        km: Math.round(route.distance / 1000),
        path: route.geometry.coordinates.map(([lng, lat]: [number, number]) => [
          lat,
          lng,
        ]),
      };
    }
  } catch {
    // نكمّل بالخط المستقيم
  }
  return {
    km: Math.round(straightLineKm(a, b)),
    path: [
      [a.lat, a.lng],
      [b.lat, b.lng],
    ],
  };
}
