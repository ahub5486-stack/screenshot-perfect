export type Currency = "INR" | "USD";
export type Plan = "free" | "starter" | "pro" | "premium";
export type Billing = "monthly" | "yearly";

/** Sample monthly prices per plan. Replace with live prices from the backend. */
const MONTHLY: Record<Plan, Record<Currency, number>> = {
  free: { INR: 0, USD: 0 },
  starter: { INR: 499, USD: 6 },
  pro: { INR: 999, USD: 12 },
  premium: { INR: 1999, USD: 24 },
};

/** A yearly plan costs ten months: two months free. */
export const YEARLY_MONTHS_CHARGED = 10;

export function priceFor(plan: Plan, billing: Billing, currency: Currency): number {
  const monthly = MONTHLY[plan][currency];
  return billing === "yearly" ? monthly * YEARLY_MONTHS_CHARGED : monthly;
}

export function formatPrice(amount: number, currency: Currency): string {
  if (amount === 0) return "Free";
  return currency === "INR"
    ? `₹${amount.toLocaleString("en-IN")}`
    : `$${amount.toLocaleString("en-US")}`;
}

/** Visitors in India see rupees; everyone else sees dollars. */
export function currencyForVisitor(timeZone: string | undefined, locale: string | undefined): Currency {
  if (timeZone === "Asia/Kolkata" || timeZone === "Asia/Calcutta") return "INR";
  if (locale && /-IN$/i.test(locale)) return "INR";
  return "USD";
}
