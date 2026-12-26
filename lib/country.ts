/** اسم الدولة بلغة الموقع من المتصفح نفسه، من غير ملف ترجمة */
export function getCountryName(code: string, locale: string): string {
  try {
    return (
      new Intl.DisplayNames([locale], { type: "region" }).of(code) ?? code
    );
  } catch {
    return code;
  }
}
