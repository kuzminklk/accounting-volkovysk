import type {Locale} from '@/i18n/routing';
import {OFFICE_CONFIG, getOfficeInfo} from '@/content/office';
import {site} from './site';

const descriptions: Record<Locale, string> = {
	ru: 'Бухгалтерские услуги для ООО, ЧУП и ИП в Волковыске и Гродненской области: ведение учёта, налоги, ЭСЧФ, кадры и ФСЗН, восстановление бухгалтерии.',
	be: 'Бухгалтарскія паслугі для ТАА, ПУП і ІП у Ваўкавыску і Гродзенскай вобласці: вядзенне ўліку, падаткі, ЭРЧФ, кадры і ФСАН, аднаўленне бухгалтэрыі.',
	en: 'Full-cycle accounting, Belarusian tax reporting, payroll & FSZN compliance, and ledger restoration for businesses and sole proprietors in Volkovysk, Belarus.',
};

export function buildAccountingJsonLd(locale: Locale) {
	const office = getOfficeInfo(locale);

	return {
		'@context': 'https://schema.org',
		'@type': 'AccountingService',
		name: office.brandTitle,
		description: descriptions[locale],
		url: `${site.url}/${locale}`,
		image: `${site.url}${site.ogImages[locale]}`,
		telephone: OFFICE_CONFIG.phoneDisplay,
		email: OFFICE_CONFIG.email,
		priceRange: 'BYN',
		areaServed: [
			{
				'@type': 'City',
				name: office.city,
			},
			{
				'@type': 'AdministrativeArea',
				name: office.region,
			},
		],
		address: {
			'@type': 'PostalAddress',
			postalCode: '231900',
			addressLocality: office.city,
			addressRegion: office.region,
			addressCountry: 'BY',
		},
		geo: {
			'@type': 'GeoCoordinates',
			latitude: OFFICE_CONFIG.coordinates.lat,
			longitude: OFFICE_CONFIG.coordinates.lng,
		},
		openingHoursSpecification: [
			{
				'@type': 'OpeningHoursSpecification',
				dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
				opens: '09:00',
				closes: '18:00',
			},
		],
		availableLanguage: ['Russian', 'Belarusian', 'English'],
	};
}
