const LOCALE: Record<string, string> = { en: "en-IE", es: "es-ES", pt: "pt-BR" };

/** The one place amountCents+currency becomes a display string — never hardcode a currency symbol next to a formatted amount elsewhere. "3,99 €" in Spanish, "€3.99" in English. */
export function formatPrice(amountCents: number, currency: string = "EUR", lang: string = "en"): string {
  return new Intl.NumberFormat(LOCALE[lang] ?? LOCALE.en, { style: "currency", currency }).format(amountCents / 100);
}
