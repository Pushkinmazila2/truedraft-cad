export type Locale = 'en' | 'ru';

export interface LocaleOption {
	code: Locale;
	shortLabel: string;
	nativeLabel: string;
}

export const SUPPORTED_LOCALES: LocaleOption[] = [
	{ code: 'en', shortLabel: 'EN', nativeLabel: 'English' },
	{ code: 'ru', shortLabel: 'RU', nativeLabel: 'Русский' }
];

export const DEFAULT_LOCALE: Locale = 'en';
export const LOCALE_STORAGE_KEY = 'truedraft_locale_v1';
