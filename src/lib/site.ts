import type {Locale} from '@/i18n/routing';

function resolveSiteUrl(): string {
	const raw =
		process.env.NEXT_PUBLIC_SITE_URL ??
		process.env.VERCEL_PROJECT_PRODUCTION_URL ??
		process.env.VERCEL_URL ??
		'https://accounting-volkovysk.vercel.app';

	if (raw.startsWith('http://') || raw.startsWith('https://')) {
		return raw.replace(/\/$/, '');
	}
	return `https://${raw.replace(/\/$/, '')}`;
}

export const site = {
	name: 'Бухгалтерские услуги · Волковыск',
	url: resolveSiteUrl(),
	digitalBelarus: 'https://digital-belarus.vercel.app/',
	authorUrl: 'https://kuzminklk.vercel.app/about',
	sourceCode: 'https://github.com/kuzminklk/accounting-volkovysk',
	ogImageWidth: 1200,
	ogImageHeight: 630,
	ogImages: {
		ru: '/og/og-ru.png',
		be: '/og/og-be.png',
		en: '/og/og-en.png',
	} satisfies Record<Locale, string>,
	routes: ['', '/services', '/pricing', '/calendar', '/about', '/contacts', '/privacy'] as const,
};
