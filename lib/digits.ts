/** يسيب الأرقام بس، ويحوّل الأرقام العربية (٠-٩) لإنجليزية */
export function toDigits(value: string): string {
  return value
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660))
    .replace(/\D/g, "");
}

export function formatCardNumber(value: string): string {
  return toDigits(value)
    .slice(0, 16)
    .replace(/(\d{4})(?=\d)/g, "$1 ");
}

/** MM/YY — الـ "/" بتتكتب لوحدها لأنها مش موجودة في كيبورد الأرقام */
export function formatExpiry(value: string): string {
  const digits = toDigits(value).slice(0, 4);
  return digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits;
}
