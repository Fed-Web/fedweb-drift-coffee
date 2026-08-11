export function formatIDR(value: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export const accentMap: Record<string, { bg: string; text: string; border: string }> = {
  rust: { bg: "bg-rust", text: "text-rust", border: "border-rust" },
  moss: { bg: "bg-moss", text: "text-moss", border: "border-moss" },
  amber: { bg: "bg-amber", text: "text-amber", border: "border-amber" },
  roast: { bg: "bg-roast", text: "text-roast", border: "border-roast" },
};
