/** تاريخ واضح بلغة المستخدم (2 يناير 2027) بدل 1/2/2027 اللي بيتقري بشكلين */
export function formatDate(date: Date, locale: string): string {
  return new Intl.DateTimeFormat(`${locale}-u-nu-latn`, {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

/** "18:30" ← 6:30 م أو 6:30 PM أو 18:30 حسب اللغة */
export function formatTime(time: string, locale: string): string {
  const [hour, minute] = time.split(":").map(Number);
  if (Number.isNaN(hour) || Number.isNaN(minute)) return time;
  return new Intl.DateTimeFormat(`${locale}-u-nu-latn`, {
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(2000, 0, 1, hour, minute));
}

/** تاريخ الرحلة ووقتها مع بعض */
export function withTime(date: Date, time: string): Date {
  const [hour = 0, minute = 0] = time.split(":").map(Number);
  const result = new Date(date);
  result.setHours(hour, minute, 0, 0);
  return result;
}
