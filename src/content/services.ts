import type {Locale} from '@/i18n/routing';

export type ServiceCategory = 'bookkeeping' | 'taxes' | 'payroll' | 'audit';

export type ServiceId =
	| 'full-bookkeeping'
	| 'ip-support'
	| 'tax-reporting'
	| 'payroll-hr'
	| 'restoration-audit'
	| 'launch-ved';

export interface ServiceDefinition {
	id: ServiceId;
	code: string;
	category: ServiceCategory;
	priceFromByn: number;
	unit: 'month' | 'once';
	tags: Record<Locale, readonly string[]>;
	featured?: boolean;
}

export const SERVICE_DEFINITIONS: readonly ServiceDefinition[] = [
	{
		id: 'full-bookkeeping',
		code: '01',
		category: 'bookkeeping',
		priceFromByn: 340,
		unit: 'month',
		tags: {
			ru: ['ООО / ЧУП', 'ОСН · УСН', '1С:8'],
			be: ['ТАА / ПУП', 'АСП · ССП', '1С:8'],
			en: ['LLC / UE', 'OSN · USN', '1C:8'],
		},
		featured: true,
	},
	{
		id: 'ip-support',
		code: '02',
		category: 'bookkeeping',
		priceFromByn: 170,
		unit: 'month',
		tags: {
			ru: ['ИП', 'КУДиР', 'ФСЗН'],
			be: ['ІП', 'КУДіВ', 'ФСАН'],
			en: ['Sole Prop', 'KUDiR', 'FSZN'],
		},
		featured: true,
	},
	{
		id: 'tax-reporting',
		code: '03',
		category: 'taxes',
		priceFromByn: 210,
		unit: 'month',
		tags: {
			ru: ['НДС', 'ЭСЧФ', 'ИМНС'],
			be: ['ПДВ', 'ЭРЧФ', 'ІМПЗ'],
			en: ['VAT', 'ESChF', 'IMNS'],
		},
		featured: true,
	},
	{
		id: 'payroll-hr',
		code: '04',
		category: 'payroll',
		priceFromByn: 140,
		unit: 'month',
		tags: {
			ru: ['ПУ-1 / ПУ-2 / ПУ-3', '4-фонд', 'Кадры'],
			be: ['ПУ-1 / ПУ-2 / ПУ-3', '4-фонд', 'Кадры'],
			en: ['PU-1 / PU-2 / PU-3', '4-fond', 'HR'],
		},
		featured: true,
	},
	{
		id: 'restoration-audit',
		code: '05',
		category: 'audit',
		priceFromByn: 290,
		unit: 'once',
		tags: {
			ru: ['Сверка', 'Экспресс-аудит', 'Проверки'],
			be: ['Зверка', 'Экспрэс-аўдыт', 'Праверкі'],
			en: ['Reconciliation', 'Express Audit', 'Inspections'],
		},
	},
	{
		id: 'launch-ved',
		code: '06',
		category: 'audit',
		priceFromByn: 190,
		unit: 'once',
		tags: {
			ru: ['Регистрация', 'ЕАЭС / ВЭД', 'Учётная политика'],
			be: ['Рэгістрацыя', 'ЕАЭС / ЗЭД', 'Уліковая палітыка'],
			en: ['Company Launch', 'EAEU Trade', '1C Setup'],
		},
	},
] as const;

export const SERVICE_CATEGORIES: readonly ('all' | ServiceCategory)[] = [
	'all',
	'bookkeeping',
	'taxes',
	'payroll',
	'audit',
];
