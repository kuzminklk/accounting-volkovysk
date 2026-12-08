import type {Metadata} from 'next';
import {getTranslations, setRequestLocale} from 'next-intl/server';
import type {Locale} from '@/i18n/routing';
import {pageMetadata} from '@/lib/seo';
import PageHero from '@/components/ui/PageHero';
import TaxCalendarExplorer from '@/components/sections/TaxCalendarExplorer';
import CtaBand from '@/components/sections/CtaBand';
import styles from './CalendarPage.module.css';

type PageProps = {
	params: Promise<{locale: string}>;
};

export async function generateMetadata({params}: PageProps): Promise<Metadata> {
	const {locale: rawLocale} = await params;
	const locale = rawLocale as Locale;
	const tSeo = await getTranslations({locale, namespace: 'seo'});

	return pageMetadata({
		locale,
		path: '/calendar',
		title: tSeo('calendarTitle'),
		description: tSeo('calendarDescription'),
	});
}

export default async function CalendarPage({params}: PageProps) {
	const {locale: rawLocale} = await params;
	const locale = rawLocale as Locale;
	setRequestLocale(locale);

	const [tPage, tHome] = await Promise.all([
		getTranslations({locale, namespace: 'calendarPage'}),
		getTranslations({locale, namespace: 'home'}),
	]);

	return (
		<>
			<PageHero
				kicker={tPage('kicker')}
				title={tPage('title')}
				lead={tPage('lead')}
				badge="РБ · 2026"
			/>

			<section className="section ledger-grid">
				<div className="container">
					<TaxCalendarExplorer />

					<aside className={styles.noteBox}>
						<h2 className={`display ${styles.noteTitle}`}>{tPage('noteTitle')}</h2>
						<p className={styles.noteText}>{tPage('noteText')}</p>
					</aside>
				</div>
			</section>

			<CtaBand
				kicker={tHome('cta.kicker')}
				title={tHome('cta.title')}
				text={tHome('cta.text')}
				primaryLabel={tHome('cta.primary')}
				secondaryLabel={tHome('cta.secondary')}
			/>
		</>
	);
}
