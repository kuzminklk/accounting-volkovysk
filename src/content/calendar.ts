import type {Locale} from '@/i18n/routing';

export type CalendarEntity = 'ip' | 'usn' | 'osn' | 'payroll';

export interface TaxDeadlineItem {
	id: string;
	dayBadge: Record<Locale, string>;
	cadence: 'monthly' | 'quarterly' | 'annual' | 'event';
	authorityCode: 'IMNS' | 'FSZN' | 'ESCHF' | 'BGS' | 'BELSTAT';
	entities: readonly CalendarEntity[];
}

/**
 * Standard recurring statutory deadlines under Belarusian tax and social
 * security legislation (informational reference on /calendar).
 */
export const TAX_DEADLINES: readonly TaxDeadlineItem[] = [
	{
		id: 'pu2-hiring',
		dayBadge: {ru: '5 ДН.', be: '5 ДЗ.', en: '5 DAYS'},
		cadence: 'event',
		authorityCode: 'FSZN',
		entities: ['payroll', 'osn', 'usn'],
	},
	{
		id: 'eschf-issue',
		dayBadge: {ru: '10-е', be: '10-е', en: '10TH'},
		cadence: 'monthly',
		authorityCode: 'ESCHF',
		entities: ['osn'],
	},
	{
		id: 'belstat-reports',
		dayBadge: {ru: '12–15', be: '12–15', en: '12–15TH'},
		cadence: 'monthly',
		authorityCode: 'BELSTAT',
		entities: ['osn', 'usn'],
	},
	{
		id: 'vat-profit-usn-decl',
		dayBadge: {ru: '20-е', be: '20-е', en: '20TH'},
		cadence: 'quarterly',
		authorityCode: 'IMNS',
		entities: ['usn', 'osn', 'ip'],
	},
	{
		id: 'fszn-4fond',
		dayBadge: {ru: '20-е', be: '20-е', en: '20TH'},
		cadence: 'quarterly',
		authorityCode: 'FSZN',
		entities: ['payroll', 'osn', 'usn'],
	},
	{
		id: 'eaeu-import-vat',
		dayBadge: {ru: '20-е', be: '20-е', en: '20TH'},
		cadence: 'monthly',
		authorityCode: 'IMNS',
		entities: ['osn', 'usn', 'ip'],
	},
	{
		id: 'tax-payment',
		dayBadge: {ru: '22-е', be: '22-е', en: '22ND'},
		cadence: 'quarterly',
		authorityCode: 'IMNS',
		entities: ['usn', 'osn', 'ip'],
	},
	{
		id: 'bgs-annual',
		dayBadge: {ru: '25 ЯНВ', be: '25 СТУ', en: '25 JAN'},
		cadence: 'annual',
		authorityCode: 'BGS',
		entities: ['payroll', 'osn', 'usn'],
	},
	{
		id: 'ip-fszn-annual',
		dayBadge: {ru: '01 МАР', be: '01 САК', en: '01 MAR'},
		cadence: 'annual',
		authorityCode: 'FSZN',
		entities: ['ip'],
	},
	{
		id: 'annual-balance',
		dayBadge: {ru: '31 МАР', be: '31 САК', en: '31 MAR'},
		cadence: 'annual',
		authorityCode: 'IMNS',
		entities: ['osn', 'usn'],
	},
] as const;

export const CALENDAR_FILTERS: readonly ('all' | CalendarEntity)[] = [
	'all',
	'ip',
	'usn',
	'osn',
	'payroll',
];
