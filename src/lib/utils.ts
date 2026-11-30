import { clsx, type ClassValue } from "clsx";

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

/** True for missing content: empty or a "TODO:" placeholder string. */
export function isTodo(value: string | undefined | null): boolean {
  return !value || value.trim().length === 0 || value.trim().toUpperCase().startsWith("TODO");
}

/** Removes TODO entries from a list; returns [] when nothing real remains. */
export function realItems(items: string[] | undefined): string[] {
  return (items ?? []).filter((i) => !isTodo(i));
}

export function hasTodoItems(items: string[] | undefined): boolean {
  return (items ?? []).some((i) => isTodo(i));
}
