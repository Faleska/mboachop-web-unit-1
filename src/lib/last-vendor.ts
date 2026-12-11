const KEY = "mboachop.lastVendor";

export function rememberVendor(
  id: string,
  storage: Storage = localStorage,
): void {
  try {
    storage.setItem(KEY, id);
  } catch {
    // Ignore storage errors (full, blocked, or disabled).
  }
}

export function lastVendor(
  storage: Storage = localStorage,
): string | undefined {
  try {
    return storage.getItem(KEY) ?? undefined;
  } catch {
    return undefined;
  }
}
