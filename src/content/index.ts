/**
 * Active locale. When an Urdu file exists (`ur.ts`, typed as `Content`),
 * switch this export — or select by route/locale — without touching components.
 */
export { en as content } from "./en";
export type { Content } from "./en";
export { site, whatsappLink, minLeadWeeks, formatPhone } from "./site";
