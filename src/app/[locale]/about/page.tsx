import type {Metadata} from 'next';
import {getTranslations, setRequestLocale} from 'next-intl/server';
import type {Locale} from '@/i18n/routing';
import {pageMetadata} from '@/lib/seo';
import PageHero from '@/components/ui/PageHero';
import CtaBand from '@/components/sections/CtaBand';
import styles from './AboutPage.module.css';

type PageProps = {
	params: Promise<{locale: string}>;
};

interface Principle {
	num: string;
	title: string;
	text: string;
}

export async function generateMetadata({params}: PageProps): Promise<Metadata> {
	const {locale: rawLocale} = await params;
	const locale = rawLocale as Locale;
	const tSeo = await getTranslations({locale, namespace: 'seo'});

	return pageMetadata({
		locale,
		path: '/about',
		title: tSeo('aboutTitle'),
		description: tSeo('aboutDescription'),
	});
}

export default async function AboutPage({params}: PageProps) {
	const {locale: rawLocale} = await params;
	const locale = rawLocale as Locale;
	setRequestLocale(locale);

	const [tPage, tHome, tCommon] = await Promise.all([
		getTranslations({locale, namespace: 'aboutPage'}),
		getTranslations({locale, namespace: 'home'}),
		getTranslations({locale, namespace: 'common'}),
	]);

	const principles = tPage.raw('principles') as Principle[];

	return (
		<>
			<PageHero
				kicker={tPage('kicker')}
				title={tPage('title')}
				lead={tPage('lead')}
				badge={tCommon('brandCity')}
			/>

			<section className="section section--surface">
				<div className="container">
					<div className={styles.storyGrid}>
						<div>
							<h2 className={`display ${styles.storyTitle}`}>{tPage('storyTitle')}</h2>
						</div>
						<div className={styles.storyBody}>
							<p>{tPage('storyP1')}</p>
							<p>{tPage('storyP2')}</p>
						</div>
					</div>
				</div>
			</section>

			<section className="section ledger-grid">
				<div className="container">
					<div className={styles.head}>
						<p className="kicker">{tPage('principlesKicker')}</p>
						<h2 className={`display ${styles.sectionTitle}`}>{tPage('principlesTitle')}</h2>
					</div>

					<div className={styles.principlesGrid}>
						{principles.map((item) => (
							<article key={item.num} className={styles.principleCard}>
								<span className={`display tabular ${styles.num}`}>{item.num}</span>
								<h3 className={`display ${styles.cardTitle}`}>{item.title}</h3>
								<p className={styles.cardText}>{item.text}</p>
							</article>
						))}
					</div>

					<aside className={styles.handoffBox}>
						<span className="tag tag--yellow">{tCommon('demoBadge')}</span>
						<h2 className={`display ${styles.handoffTitle}`}>{tPage('handoffTitle')}</h2>
						<p className={styles.handoffText}>{tPage('handoffText')}</p>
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
