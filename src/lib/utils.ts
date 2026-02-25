import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type { AppItem } from "@/data/appsData";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Translate app/item names (use .name for parents with children) */
export function translateAppName(item: AppItem, t: (key: string) => string): string {
  const name = item.name;
  if (name.startsWith("apps.")) {
    if (item.children?.length) {
      const nested = t(`${name}.name`);
      return nested !== `${name}.name` ? nested : t(name);
    }
    return t(name);
  }
  return name;
}
