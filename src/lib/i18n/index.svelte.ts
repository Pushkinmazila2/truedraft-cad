import type {
	FloorMaterial,
	LayerId,
	OpeningKind,
	SymbolCategory,
	UnitSystem,
	WallMaterial
} from '#lib/cad/types.js';
import { sqMetersToSqFeet } from '#lib/cad/units.js';
import { en, type TranslationDict, type TranslationKey } from './en.js';
import { ru } from './ru.js';
import {
	DEFAULT_LOCALE,
	LOCALE_STORAGE_KEY,
	SUPPORTED_LOCALES,
	type Locale
} from './types.js';

export type { Locale, TranslationKey, TranslationDict };
export { SUPPORTED_LOCALES, DEFAULT_LOCALE };

const DICTIONARIES: Record<Locale, TranslationDict> = {
	en,
	ru
};

let currentLocale = $state<Locale>(DEFAULT_LOCALE);
let initialized = false;

function isSupportedLocale(value: string | null | undefined): value is Locale {
	return value === 'en' || value === 'ru';
}

function syncDocumentLang(loc: Locale): void {
	if (typeof document !== 'undefined') {
		document.documentElement.lang = loc;
	}
}

export function initLocale(): Locale {
	if (typeof window === 'undefined') return currentLocale;
	if (!initialized) {
		initialized = true;
		let detected: Locale = DEFAULT_LOCALE;
		try {
			const saved = window.localStorage.getItem(LOCALE_STORAGE_KEY);
			if (isSupportedLocale(saved)) {
				detected = saved;
			} else if (typeof navigator !== 'undefined') {
				const navLang = (navigator.language || '').toLowerCase();
				if (navLang.startsWith('ru')) {
					detected = 'ru';
				}
			}
		} catch {
			// Ignore storage access errors in restricted contexts
		}
		currentLocale = detected;
		syncDocumentLang(detected);
	}
	return currentLocale;
}

export function getLocale(): Locale {
	return currentLocale;
}

export function setLocale(next: Locale): void {
	if (!isSupportedLocale(next)) return;
	currentLocale = next;
	initialized = true;
	syncDocumentLang(next);
	if (typeof window !== 'undefined') {
		try {
			window.localStorage.setItem(LOCALE_STORAGE_KEY, next);
		} catch {
			// Ignore storage access errors
		}
	}
}

export function t(
	key: TranslationKey,
	params?: Record<string, string | number>
): string {
	const dict = DICTIONARIES[currentLocale] ?? en;
	let text = dict[key] ?? en[key] ?? key;
	if (params) {
		for (const [k, v] of Object.entries(params)) {
			text = text.replaceAll(`{${k}}`, String(v));
		}
	}
	return text;
}

export function tSymbolCategory(category: SymbolCategory): string {
	const key = `cad.symbolCategory.${category}` as TranslationKey;
	return key in en ? t(key) : category;
}

export function tSymbolName(symbolId: string, fallback: string): string {
	const key = `cad.symbol.${symbolId}` as TranslationKey;
	return key in en ? t(key) : fallback;
}

export function tTemplateName(templateId: string, fallback: string): string {
	const key = `cad.template.${templateId}.name` as TranslationKey;
	return key in en ? t(key) : fallback;
}

export function tTemplateSubtitle(templateId: string, fallback: string): string {
	const key = `cad.template.${templateId}.subtitle` as TranslationKey;
	return key in en ? t(key) : fallback;
}

export function tTemplateCategory(category: string): string {
	const key = `cad.templateCategory.${category}` as TranslationKey;
	return key in en ? t(key) : category;
}

export function tWallMaterial(material: WallMaterial): string {
	const key = `cad.wallMaterial.${material}` as TranslationKey;
	return key in en ? t(key) : material;
}

export function tFloorMaterial(material: FloorMaterial): string {
	const key = `cad.floorMaterial.${material}` as TranslationKey;
	return key in en ? t(key) : material;
}

export function tOpeningKind(kind: OpeningKind): string {
	const key = `cad.opening.${kind}` as TranslationKey;
	return key in en ? t(key) : kind;
}

export function tLayerName(layerId: LayerId, fallback: string): string {
	const key = `cad.layer.${layerId}` as TranslationKey;
	return key in en ? t(key) : fallback;
}

export function formatAreaLocalized(sqMeters: number, units: UnitSystem): string {
	if (!Number.isFinite(sqMeters)) {
		return units === 'imperial' ? `0.0 ${t('common.sqFtUnit')}` : `0.0 ${t('common.sqMUnit')}`;
	}
	const clean = Math.abs(sqMeters) < 1e-9 ? 0 : sqMeters;
	if (units === 'metric') {
		return `${clean.toFixed(1)} ${t('common.sqMUnit')}`;
	}
	const sqFt = sqMetersToSqFeet(clean);
	if (Math.abs(sqFt) >= 100) {
		const localeTag = currentLocale === 'ru' ? 'ru-RU' : 'en-US';
		return `${Math.round(sqFt).toLocaleString(localeTag)} ${t('common.sqFtUnit')}`;
	}
	return `${sqFt.toFixed(1)} ${t('common.sqFtUnit')}`;
}
