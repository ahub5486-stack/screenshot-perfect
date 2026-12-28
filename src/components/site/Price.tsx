import { usePrefs } from "@/lib/prefs";
import { formatPrice, priceFor, type Billing, type Plan } from "@/lib/pricing";

export function Price({ plan, billing = "monthly" }: { plan: Plan; billing?: Billing }) {
  const { currency, t } = usePrefs();
  if (plan === "free") return <>{t("free")}</>;
  return (
    <>
      {formatPrice(priceFor(plan, billing, currency), currency)}
      <span className="font-normal text-muted-foreground">{billing === "monthly" ? "/month" : "/year"}</span>
    </>
  );
}
