import { CustomerInfo } from "./types";

export interface SavedAddress extends CustomerInfo {
  id: string;
  label: string;
}

const STORAGE_KEY = "fastOrder_addresses";
const LEGACY_KEY = "fastOrder_customer";
const MAX_ADDRESSES = 5;

const createId = (): string =>
  typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

function write(list: SavedAddress[]): SavedAddress[] {
  if (typeof window !== "undefined") {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  }

  return list;
}

export function getSavedAddresses(): SavedAddress[] {
  if (typeof window === "undefined") return [];

  const stored = localStorage.getItem(STORAGE_KEY);

  if (stored) {
    try {
      const parsed = JSON.parse(stored);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  // ترحيل بيانات العميل القديمة إلى أول عنوان محفوظ
  const legacy = localStorage.getItem(LEGACY_KEY);
  if (!legacy) return [];

  try {
    const info = JSON.parse(legacy) as CustomerInfo;
    if (!info?.address) return [];

    return write([
      {
        ...info,
        id: createId(),
        label: info.area || "عنوان محفوظ",
      },
    ]);
  } catch {
    return [];
  }
}

export function upsertAddress(info: CustomerInfo): SavedAddress[] {
  const list = getSavedAddresses();

  const sameAddress = list.find(
    (item) =>
      item.phone === info.phone &&
      item.address.trim() === info.address.trim() &&
      item.name.trim() === info.name.trim(),
  );

  if (sameAddress) {
    sameAddress.area = info.area;
    sameAddress.label = info.area || sameAddress.label;
    return write(list);
  }

  const next: SavedAddress = {
    ...info,
    id: createId(),
    label: info.area || "عنوان محفوظ",
  };

  return write([next, ...list].slice(0, MAX_ADDRESSES));
}

export function deleteAddress(id: string): SavedAddress[] {
  return write(getSavedAddresses().filter((item) => item.id !== id));
}
