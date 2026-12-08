import type {MetadataRoute} from 'next';
import {locales} from '@/i18n/routing';
import {site} from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
	const lastModified = new Date();

	return site.routes.flatMap((route) =>
		locales.map((locale) => ({
			url: `${site.url}/${locale}${route}`,
			lastModified,
			changeFrequency: route === '' || route === '/calendar' ? 'weekly' : 'monthly',
			priority: route === '' ? 1 : route === '/services' || route === '/pricing' ? 0.9 : 0.75,
			alternates: {
				languages: Object.fromEntries(locales.map((alt) => [alt, `${site.url}/${alt}${route}`])),
			},
		})),
	);
}
