import type {Locale} from '@/i18n/routing';

export type EntityType = 'zero' | 'ip' | 'usn' | 'osn';
export type DocumentTier = 'up20' | '21to60' | '61to150' | '150plus';
export type AddonKey = 'vat' | 'ved' | 'hr' | 'restoration';

export interface EstimateInput {
	entity: EntityType;
	documents: DocumentTier;
	employees: number;
	addons: readonly AddonKey[];
}

export interface EstimateBreakdown {
	baseByn: number;
	documentsByn: number;
	employeesByn: number;
	monthlyAddonsByn: number;
	oneTimeRestorationByn: number;
	monthlyMinByn: number;
	monthlyMaxByn: number;
}

const BASE_RATES: Record<EntityType, number> = {
	zero: 110,
	ip: 170,
	usn: 340,
	osn: 490,
};

const DOCUMENT_ADDITIONS: Record<DocumentTier, number> = {
	up20: 0,
	'21to60': 90,
	'61to150': 210,
	'150plus': 360,
};

/** Monthly payroll + FSZN reporting fee per salaried employee in regional Belarus (BYN). */
const PER_EMPLOYEE_BYN = 28;

const MONTHLY_ADDON_RATES: Record<Exclude<AddonKey, 'restoration'>, number> = {
	vat: 130,
	ved: 160,
	hr: 85,
};

const RESTORATION_ONE_TIME_BYN = 290;

export const MAX_EMPLOYEES = 30;

/**
 * Computes a transparent monthly BYN estimate range for a Volkovysk / Grodno Region
 * accounting engagement, plus an optional one-time accounting restoration estimate.
 */
export function calculateAccountingEstimate(input: EstimateInput): EstimateBreakdown {
	const safeEmployees = Math.max(0, Math.min(MAX_EMPLOYEES, Math.round(input.employees)));
	const baseByn = BASE_RATES[input.entity];
	const documentsByn = input.entity === 'zero' ? 0 : DOCUMENT_ADDITIONS[input.documents];
	const employeesByn = input.entity === 'zero' ? 0 : safeEmployees * PER_EMPLOYEE_BYN;

	const uniqueAddons = new Set(input.addons);
	let monthlyAddonsByn = 0;

	if (input.entity !== 'zero') {
		if (uniqueAddons.has('vat')) monthlyAddonsByn += MONTHLY_ADDON_RATES.vat;
		if (uniqueAddons.has('ved')) monthlyAddonsByn += MONTHLY_ADDON_RATES.ved;
		if (uniqueAddons.has('hr')) monthlyAddonsByn += MONTHLY_ADDON_RATES.hr;
	}

	const oneTimeRestorationByn = uniqueAddons.has('restoration') ? RESTORATION_ONE_TIME_BYN : 0;
	const subtotal = baseByn + documentsByn + employeesByn + monthlyAddonsByn;

	// Round to nearest 10 BYN for clean client-facing range (+15% upper buffer for edge cases).
	const monthlyMinByn = Math.round(subtotal / 10) * 10;
	const monthlyMaxByn = Math.round((subtotal * 1.15) / 10) * 10;

	return {
		baseByn,
		documentsByn,
		employeesByn,
		monthlyAddonsByn,
		oneTimeRestorationByn,
		monthlyMinByn,
		monthlyMaxByn,
	};
}

export function formatByn(amount: number, locale: Locale): string {
	const intlLocale = locale === 'en' ? 'en-US' : locale === 'be' ? 'be-BY' : 'ru-RU';
	return `${new Intl.NumberFormat(intlLocale, {maximumFractionDigits: 0}).format(amount)} BYN`;
}

export interface BriefPayload {
	locale: Locale;
	entityLabel: string;
	serviceLabel: string;
	name: string;
	contact: string;
	notes: string;
	estimateSummary?: string;
}

const BRIEF_HEADERS: Record<
	Locale,
	{
		title: string;
		entity: string;
		service: string;
		estimate: string;
		name: string;
		contact: string;
		notes: string;
	}
> = {
	ru: {
		title: 'Заявка на бухгалтерскую консультацию (Волковыск)',
		entity: 'Форма бизнеса',
		service: 'Интересующая задача',
		estimate: 'Ориентир по калькулятору',
		name: 'Контактное лицо',
		contact: 'Телефон / мессенджер',
		notes: 'Комментарий',
	},
	be: {
		title: 'Заяўка на бухгалтарскую кансультацыю (Ваўкавыск)',
		entity: 'Форма бізнесу',
		service: 'Задача',
		estimate: 'Арыенцір па калькулятары',
		name: 'Кантактная асоба',
		contact: 'Тэлефон / месенджар',
		notes: 'Каментарый',
	},
	en: {
		title: 'Accounting Consultation Inquiry (Volkovysk)',
		entity: 'Business structure',
		service: 'Primary focus',
		estimate: 'Calculator estimate',
		name: 'Contact name',
		contact: 'Phone / messenger',
		notes: 'Notes',
	},
};

export function buildConsultationBrief(payload: BriefPayload): string {
	const labels = BRIEF_HEADERS[payload.locale];
	const lines = [
		labels.title,
		'—',
		`${labels.entity}: ${payload.entityLabel}`,
		`${labels.service}: ${payload.serviceLabel}`,
	];

	if (payload.estimateSummary) {
		lines.push(`${labels.estimate}: ${payload.estimateSummary}`);
	}
	if (payload.name.trim()) {
		lines.push(`${labels.name}: ${payload.name.trim()}`);
	}
	if (payload.contact.trim()) {
		lines.push(`${labels.contact}: ${payload.contact.trim()}`);
	}
	if (payload.notes.trim()) {
		lines.push(`${labels.notes}: ${payload.notes.trim()}`);
	}

	return lines.join('\n');
}
