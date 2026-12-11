import type { Vendor } from "./menu.ts";

export function isOpenAt(vendor: Vendor, time: string): boolean {
  return time >= vendor.opensAt && time < vendor.closesAt;
}
