import type {Metadata, Viewport} from 'next';
import {NextIntlClientProvider, hasLocale} from 'next-intl';
import {getMessages, getTranslations, setRequestLocale} from 'next-intl/server';
import {notFound} from 'next/navigation';
import {routing, type Locale} from '@/i18n/routing';
import {buildAccountingJsonLd} from '@/lib/jsonld';
import {site} from '@/lib/site';
import {fontVariables} from '@/lib/fonts';
import SiteHeader from '@/components/layout/SiteHeader';
import SiteFooter from '@/components/layout/SiteFooter';
import {ThemeScript} from '@/components/theme/ThemeScript';
import '../globals.css';

type LocaleLayoutProps = {
	children: React.ReactNode;
	params: Promise<{locale: string}>;
};

const ogLocales: Record<Locale, string> = {
	ru: 'ru_RU',
	be: 'be_BY',
	en: 'en_US',
};

export function generateStaticParams() {
	return routing.locales.map((locale) => ({locale}));
}

export const dynamicParams = false;

export const viewport: Viewport = {
	width: 'device-width',
	initialScale: 1,
	viewportFit: 'cover',
	themeColor: [
		{media: '(prefers-color-scheme: light)', color: '#ffd100'},
		{media: '(prefers-color-scheme: dark)', color: '#0b0b0c'},
	],
	colorScheme: 'light dark',
};

export async function generateMetadata({
	params,
}: Omit<LocaleLayoutProps, 'children'>): Promise<Metadata> {
	const {locale: requested} = await params;
	if (!hasLocale(routing.locales, requested)) return {};
	const locale = requested as Locale;
	const [tSeo, tCommon] = await Promise.all([
		getTranslations({locale, namespace: 'seo'}),
		getTranslations({locale, namespace: 'common'}),
	]);
	const title = tSeo('homeTitle');
	const description = tSeo('homeDescription');
	const brand = tCommon('brand');

	return {
		metadataBase: new URL(site.url),
		title: {default: title, template: `%s — ${brand}`},
		description,
		applicationName: site.name,
		formatDetection: {telephone: false, address: false, email: false},
		alternates: {
			canonical: `/${locale}`,
			languages: Object.fromEntries([
				...routing.locales.map((item) => [item, `/${item}`]),
				['x-default', `/${routing.defaultLocale}`],
			]),
		},
		openGraph: {
			type: 'website',
			siteName: site.name,
			title,
			description,
			url: `/${locale}`,
			locale: ogLocales[locale],
			alternateLocale: routing.locales
				.filter((item) => item !== locale)
				.map((item) => ogLocales[item]),
			images: [
				{
					url: site.ogImages[locale],
					width: site.ogImageWidth,
					height: site.ogImageHeight,
					alt: tSeo('siteTitle'),
				},
			],
		},
		twitter: {
			card: 'summary_large_image',
			title,
			description,
			images: [site.ogImages[locale]],
		},
		icons: {
			icon: [
				{url: '/icon.svg', type: 'image/svg+xml'},
				{url: '/icon-192.png', sizes: '192x192', type: 'image/png'},
			],
			apple: [{url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png'}],
		},
	};
}

export default async function LocaleLayout({children, params}: LocaleLayoutProps) {
	const {locale} = await params;
	if (!hasLocale(routing.locales, locale)) {
		notFound();
	}

	setRequestLocale(locale);
	const [tNav, tCommon, tA11y, messages] = await Promise.all([
		getTranslations({locale, namespace: 'nav'}),
		getTranslations({locale, namespace: 'common'}),
		getTranslations({locale, namespace: 'a11y'}),
		getMessages({locale}),
	]);

	const navItems = [
		{href: '/services' as const, label: tNav('services')},
		{href: '/pricing' as const, label: tNav('pricing')},
		{href: '/calendar' as const, label: tNav('calendar')},
		{href: '/about' as const, label: tNav('about')},
		{href: '/contacts' as const, label: tNav('contacts')},
	];

	const jsonLd = buildAccountingJsonLd(locale as Locale);

	return (
		<html lang={locale} className={fontVariables} suppressHydrationWarning>
			<head>
				<ThemeScript />
			</head>
			<body>
				<NextIntlClientProvider locale={locale} messages={messages}>
					<a className="skip-link" href="#main">
						{tA11y('skipToContent')}
					</a>
					<SiteHeader
						brandLine1={tCommon('brandLine1')}
						brandLine2={tCommon('brandLine2')}
						brandCity={tCommon('brandCity')}
						brandAria={tCommon('brand')}
						navItems={navItems}
						ctaLabel={tCommon('ctaConsult')}
						mainNavAria={tA11y('mainNav')}
						localeAria={tA11y('localeSwitcher')}
						openMenuAria={tA11y('openMenu')}
						closeMenuAria={tA11y('closeMenu')}
						toDarkLabel={tCommon('toDarkTheme')}
						toLightLabel={tCommon('toLightTheme')}
					/>
					<main id="main">{children}</main>
					<SiteFooter />
				</NextIntlClientProvider>
				<script
					type="application/ld+json"
					dangerouslySetInnerHTML={{__html: JSON.stringify(jsonLd)}}
				/>
			</body>
		</html>
	);
}
