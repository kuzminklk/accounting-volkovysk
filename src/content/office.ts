import type {Locale} from '@/i18n/routing';

/**
 * Single source of truth for Volkovysk office details.
 *
 * All placeholder values below are marked clearly so the business owner or
 * Digital Belarus developer can replace them in one file prior to live client
 * handoff without touching page components or message catalogues.
 */
export const OFFICE_CONFIG = {
	/** Set to `false` once real client contacts, address, and UNP are entered. */
	isDemoHandoff: true,
	/** Placeholder Belarusian mobile number (replace with client number). */
	phoneDisplay: '+375 (29) 000-00-00',
	phoneHref: 'tel:+375290000000',
	/** Placeholder contact email (replace with client email). */
	email: 'info@buh-volkovysk.example',
	emailHref: 'mailto:info@buh-volkovysk.example',
	/** Placeholder Telegram username without @ (replace with client handle). */
	telegramHandle: 'buh_volkovysk',
	telegramUrl: 'https://t.me/buh_volkovysk',
	/** Placeholder Viber deep link (replace with client number). */
	viberHref: 'viber://chat?number=%2B375290000000',
	/** Placeholder UNP (9-digit Belarusian Tax Identification Number). */
	unpPlaceholder: '590000000',
	/** Volkovysk town center coordinates (Grodno Region, Belarus). */
	coordinates: {
		lat: 53.1563,
		lng: 24.4513,
		dms: '53°09′23″N 24°27′05″E',
	},
	maps: {
		google: 'https://maps.google.com/?q=53.1563,24.4513',
		yandex: 'https://yandex.by/maps/?ll=24.451300%2C53.156300&z=15&text=Волковыск',
	},
} as const;

export type LocalizedOffice = {
	brandTitle: string;
	brandLines: [string, string];
	brandEyebrow: string;
	city: string;
	region: string;
	country: string;
	addressShort: string;
	addressFull: string;
	hoursShort: string;
	hoursDetail: string;
	unpLabel: string;
};

const localizedOffice: Record<Locale, LocalizedOffice> = {
	ru: {
		brandTitle: 'Бухгалтерские услуги',
		brandLines: ['БУХГАЛТЕРСКИЕ', 'УСЛУГИ'],
		brandEyebrow: 'Волковыск · Беларусь',
		city: 'Волковыск',
		region: 'Гродненская область',
		country: 'Беларусь',
		addressShort: 'г. Волковыск, центр (точный адрес уточняется)',
		addressFull: '231900, г. Волковыск, Гродненская область, Республика Беларусь',
		hoursShort: 'Пн–Пт 09:00–18:00',
		hoursDetail: 'Пн–Пт: 09:00–18:00 · Обед 13:00–14:00 · Сб–Вс: по предварительной записи',
		unpLabel: 'УНП (образец): 590000000',
	},
	be: {
		brandTitle: 'Бухгалтарскія паслугі',
		brandLines: ['БУХГАЛТАРСКІЯ', 'ПАСЛУГІ'],
		brandEyebrow: 'Ваўкавыск · Беларусь',
		city: 'Ваўкавыск',
		region: 'Гродзенская вобласць',
		country: 'Беларусь',
		addressShort: 'г. Ваўкавыск, цэнтр (дакладны адрас удакладняецца)',
		addressFull: '231900, г. Ваўкавыск, Гродзенская вобласць, Рэспубліка Беларусь',
		hoursShort: 'Пн–Пт 09:00–18:00',
		hoursDetail: 'Пн–Пт: 09:00–18:00 · Абед 13:00–14:00 · Сб–Нд: па папярэднім запісе',
		unpLabel: 'УНП (узор): 590000000',
	},
	en: {
		brandTitle: 'Accounting Services',
		brandLines: ['ACCOUNTING', 'SERVICES'],
		brandEyebrow: 'Volkovysk · Belarus',
		city: 'Volkovysk',
		region: 'Grodno Region',
		country: 'Belarus',
		addressShort: 'Volkovysk town center (exact street set on handoff)',
		addressFull: '231900, Volkovysk, Grodno Region, Republic of Belarus',
		hoursShort: 'Mon–Fri 09:00–18:00',
		hoursDetail: 'Mon–Fri: 09:00–18:00 · Lunch 13:00–14:00 · Sat–Sun: by appointment',
		unpLabel: 'TIN / UNP (sample): 590000000',
	},
};

export function getOfficeInfo(locale: Locale): LocalizedOffice {
	return localizedOffice[locale];
}
