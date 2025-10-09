import { links } from "@/layout/sidebar/menu/links-list";
import dayjs from "dayjs";

export function formatDate(date: string, format: string = "YYYY-MM-DD HH:mm:ss") {
  if (!date) return '-';
  
  const newDate = dayjs(date);

  if (!newDate.isValid()) return '-';

  return newDate.format(format)
}

export function isValidJSON(str: string): boolean {
  try {
      JSON.parse(str);
      return true;
  } catch {
      return false;
  }
}

export function parseImage(str: string) {
  if (isValidJSON(str)) {
    return JSON.parse(str)[0]
  } else {
    return null;
  }
}

export function getPageLabel(pathname: string, replaceTitle?: string): string {
  if (replaceTitle) {
    return replaceTitle};
  for (const link of links) {
    if (link.subLinks) {
      const subLink = link.subLinks.find(sub => sub.to === pathname);
      if (subLink) return subLink.label;
    }
    if (link.to === pathname) {
      return link.label;
    }
  }

  return "";
  // throw new Error(`No label found for path: ${pathname}`);
}

export function extractAndTruncateFilename(
  str: string,
  start: number = 4,
  end: number = 6
): string {
  if (!str) return "";

  // Get filename after the last slash
  const filename = str.substring(str.lastIndexOf("/") + 1);
  if (!filename) return "";

  // Split filename and extension
  const lastDot = filename.lastIndexOf(".");
  const name = lastDot !== -1 ? filename.slice(0, lastDot) : filename;
  const ext = lastDot !== -1 ? filename.slice(lastDot) : "";

  // Truncate middle part if too long
  if (name.length <= start + end) return filename;

  const truncated = `${name.slice(0, start)}...${name.slice(-end)}${ext}`;
  return truncated;
}