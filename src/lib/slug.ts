import { customAlphabet } from "nanoid";

const nanoidSlug = customAlphabet("abcdefghjkmnpqrstuvwxyz23456789", 7);
const nanoidId = customAlphabet("abcdefghijklmnopqrstuvwxyz0123456789", 12);

export function generateId(prefix = "crd"): string {
  return `${prefix}_${nanoidId()}`;
}

export function slugifyText(input: string, maxLength = 28): string {
  const cleaned = input
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, maxLength)
    .replace(/-+$/g, "");

  return cleaned || "card";
}

export function generateUniqueSlug(title: string, recipientName: string): string {
  const base = slugifyText(`${title}-${recipientName}`, 32);
  return `${base}-${nanoidSlug()}`;
}

export function isValidSlug(slug: string): boolean {
  return /^[a-z0-9][a-z0-9-]{2,78}[a-z0-9]$/.test(slug);
}
