import type {Metadata} from 'next';
import {routing, type Locale} from '@/i18n/routing';
import {site} from './site';

const ogLocales: Record<Locale, string> = {
	ru: 'ru_RU',
	be: 'be_BY',
	en: 'en_US',
};

export function pageMetadata(params: {
	locale: Locale;
	path: string;
	title: string;
	description: string;
}): Metadata {
	const {locale, path, title, description} = params;
	const cleanPath = path === '/' ? '' : path;
	const canonical = `/${locale}${cleanPath}`;

	return {
		title,
		description,
		alternates: {
			canonical,
			languages: Object.fromEntries([
				...routing.locales.map((item) => [item, `/${item}${cleanPath}`]),
				['x-default', `/${routing.defaultLocale}${cleanPath}`],
			]),
		},
		openGraph: {
			type: 'website',
			siteName: site.name,
			title,
			description,
			url: canonical,
			locale: ogLocales[locale],
			alternateLocale: routing.locales
				.filter((item) => item !== locale)
				.map((item) => ogLocales[item]),
			images: [
				{
					url: site.ogImages[locale],
					width: site.ogImageWidth,
					height: site.ogImageHeight,
					alt: title,
				},
			],
		},
		twitter: {
			card: 'summary_large_image',
			title,
			description,
			images: [site.ogImages[locale]],
		},
	};
}
