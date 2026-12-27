import { wizzzard } from "../data/wizzzard";

const TRACKING_KEY = "kvn:wizzzard:attribution";
const allowedParameter = (key: string) =>
  key.startsWith("utm_") ||
  ["fbclid", "gclid", "ttclid", "src", "sck"].includes(key);
type AnalyticsWindow = Window & {
  dataLayer?: Record<string, unknown>[];
  fbq?: (...args: unknown[]) => void;
};

export function retainAttribution(search: string): URLSearchParams {
  let remembered: Record<string, string> = {};
  try {
    remembered = JSON.parse(sessionStorage.getItem(TRACKING_KEY) ?? "{}");
  } catch {
    /* Storage is optional. */
  }
  if (
    !remembered ||
    typeof remembered !== "object" ||
    Array.isArray(remembered)
  )
    remembered = {};
  const parameters = new URLSearchParams();
  for (const [key, value] of Object.entries(remembered))
    if (allowedParameter(key) && typeof value === "string")
      parameters.set(key, value);
  for (const [key, value] of new URLSearchParams(search))
    if (allowedParameter(key)) parameters.set(key, value);
  try {
    sessionStorage.setItem(
      TRACKING_KEY,
      JSON.stringify(Object.fromEntries(parameters)),
    );
  } catch {
    /* Keep current-query attribution when storage is disabled. */
  }
  return parameters;
}

export function getWizzzardPurchaseHref(search: string): string {
  const attribution = retainAttribution(search);
  if (wizzzard.checkoutUrl) {
    try {
      const checkout = new URL(wizzzard.checkoutUrl);
      if (checkout.protocol === "https:") {
        for (const [key, value] of attribution)
          if (!checkout.searchParams.has(key))
            checkout.searchParams.set(key, value);
        return checkout.href;
      }
    } catch {
      /* Preserve the existing contact flow until a valid checkout is configured. */
    }
  }
  const reference = attribution.size
    ? `\n\nReferência: ${attribution.toString()}`
    : "";
  return `mailto:${wizzzard.supportEmail}?subject=${encodeURIComponent("Comprar WIZZZARD — R$ 39,90")}&body=${encodeURIComponent(`Olá! Quero adquirir o WIZZZARD por R$ 39,90.${reference}`)}`;
}

export function trackWizzzard(
  event: "product_view" | "demo_open" | "demo_play" | "checkout_click",
  details: Record<string, unknown> = {},
) {
  const payload = {
    event: `kvn_${event}`,
    product_id: "wizzzard",
    value: wizzzard.price,
    currency: wizzzard.currency,
    ...details,
  };
  const analytics = window as AnalyticsWindow;
  analytics.dataLayer?.push(payload);
  window.dispatchEvent(new CustomEvent("kvn:analytics", { detail: payload }));
  if (analytics.fbq) {
    if (event === "product_view")
      analytics.fbq("track", "ViewContent", {
        content_ids: ["wizzzard"],
        content_type: "product",
        value: wizzzard.price,
        currency: wizzzard.currency,
      });
    else analytics.fbq("trackCustom", `Wizzzard_${event}`, details);
  }
  // Purchases and accepted order bumps belong to the payment platform, never a CTA click.
}

export const bundlePrice = 57.9;
export function getBundleHref(search: string) {
  const reference = retainAttribution(search).toString();
  const subject = "Comprar todos os plugins KVN";
  const body =
    "Olá! Quero adquirir o combo de todos os plugins KVN por " +
    bundlePrice.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
    }) +
    "." +
    (reference ? "\n\nReferência: " + reference : "");
  return (
    "mailto:" +
    wizzzard.supportEmail +
    "?subject=" +
    encodeURIComponent(subject) +
    "&body=" +
    encodeURIComponent(body)
  );
}
