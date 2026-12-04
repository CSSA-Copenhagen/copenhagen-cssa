import type { Locale } from "../locales";
import { da } from "./da";
import { en } from "./en";
import { zh, type Dictionary } from "./zh";

export type { Dictionary };
export const dictionaries: Record<Locale, Dictionary> = { zh, en, da };
