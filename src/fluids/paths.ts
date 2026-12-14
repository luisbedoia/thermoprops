import { folder, localizedPath, locale } from "../i18n";

/** The fluids' index, or a fluid's page, in the page's language, to link. */
export const fluidsPath = (slug?: string) =>
  folder(localizedPath(slug ? `/fluids/${slug}` : "/fluids", locale)!);
