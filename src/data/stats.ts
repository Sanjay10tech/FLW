import type { Stat } from "@/lib/types";

export const heroStats: Stat[] = [
  { value: 10, suffix: "+", label: "Products shipped" },
  { value: 6, suffix: " yrs", label: "Building together" },
  { value: 99.98, suffix: "%", decimals: 2, label: "Average uptime" },
  { value: 5, suffix: "+", label: "Senior engineers" },
];

export const aboutStats: Stat[] = [
  { value: 64, suffix: "+", label: "Clients across 14 countries" },
  { value: 4.9, decimals: 1, suffix: "/5", label: "Average client rating" },
  { value: 92, suffix: "%", label: "Clients who come back" },
  { value: 2.1, decimals: 1, suffix: "B", label: "API requests served a month" },
];

export const trustNames = [
  "Meridian Bank",
  "Halcyon Health",
  "Vantage Freight",
  "Lumen Energy",
  "Paperplane",
  "Orbital Retail",
  "Kestrel Cloud",
  "Fieldnote",
];
