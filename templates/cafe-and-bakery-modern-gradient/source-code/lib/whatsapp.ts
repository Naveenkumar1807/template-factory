import { siteConfig } from "@/site.config";

export interface CartItem {
  id: string;
  name: string;
  priceInr: number;
  unitLabel: string;
  quantity: number;
}

export function formatInr(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function buildWhatsAppLink(message: string): string {
  const digits = siteConfig.contact.whatsappNumber.replace(/[^0-9]/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function buildOrderWhatsAppMessage(params: {
  items: CartItem[];
  fulfillment: "pickup" | "delivery";
  pickupSlot: string;
  customerName: string;
  notes: string;
}): string {
  const { items, fulfillment, pickupSlot, customerName, notes } = params;
  const subtotal = items.reduce(
    (sum, item) => sum + item.priceInr * item.quantity,
    0,
  );
  const gstEstimate = Math.round(subtotal * 0.05);
  const deliveryFee = fulfillment === "delivery" && items.length > 0 ? 60 : 0;
  const total = subtotal + gstEstimate + deliveryFee;

  if (items.length === 0) {
    return siteConfig.contact.whatsappDefaultMessage;
  }

  const lines: string[] = [
    `Namaste ${siteConfig.brand.name}!`,
    customerName.trim()
      ? `Order for: ${customerName.trim()}`
      : "New Bakery & Cafe Order:",
    `Mode: ${
      fulfillment === "pickup"
        ? `Counter Pickup (${pickupSlot})`
        : `Local Delivery — Bandra/Within 5 km (${pickupSlot})`
    }`,
    "",
    "Items:",
    ...items.map(
      (item) =>
        `- ${item.quantity}x ${item.name} (${item.unitLabel}) — ${formatInr(
          item.priceInr * item.quantity,
        )}`,
    ),
    "",
    `Subtotal: ${formatInr(subtotal)}`,
    `Est. 5% GST: ${formatInr(gstEstimate)}`,
    ...(deliveryFee > 0
      ? [`Local Dispatch: ${formatInr(deliveryFee)}`]
      : []),
    `Estimated Total: ${formatInr(total)}`,
  ];

  if (notes.trim()) {
    lines.push("", `Baking / Coffee Notes: ${notes.trim()}`);
  }

  lines.push("", "Please confirm availability from today's batch. Thank you!");
  return lines.join("\n");
}
