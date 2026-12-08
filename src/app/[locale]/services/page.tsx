import type {Metadata} from 'next';
import {getTranslations, setRequestLocale} from 'next-intl/server';
import type {Locale} from '@/i18n/routing';
import {pageMetadata} from '@/lib/seo';
import PageHero from '@/components/ui/PageHero';
import ServicesCatalog from '@/components/sections/ServicesCatalog';
import CtaBand from '@/components/sections/CtaBand';
import styles from './ServicesPage.module.css';

type PageProps = {
	params: Promise<{locale: string}>;
};

interface StackItem {
	name: string;
	desc: string;
}

export async function generateMetadata({params}: PageProps): Promise<Metadata> {
	const {locale: rawLocale} = await params;
	const locale = rawLocale as Locale;
	const tSeo = await getTranslations({locale, namespace: 'seo'});

	return pageMetadata({
		locale,
		path: '/services',
		title: tSeo('servicesTitle'),
		description: tSeo('servicesDescription'),
	});
}

export default async function ServicesPage({params}: PageProps) {
	const {locale: rawLocale} = await params;
	const locale = rawLocale as Locale;
	setRequestLocale(locale);

	const [tPage, tHome, tCommon] = await Promise.all([
		getTranslations({locale, namespace: 'servicesPage'}),
		getTranslations({locale, namespace: 'home'}),
		getTranslations({locale, namespace: 'common'}),
	]);

	const stackItems = tPage.raw('stackItems') as StackItem[];

	return (
		<>
			<PageHero
				kicker={tPage('kicker')}
				title={tPage('title')}
				lead={tPage('lead')}
				badge={tCommon('brandCity')}
			/>

			<section className="section ledger-grid">
				<div className="container">
					<ServicesCatalog />
				</div>
			</section>

			<section className="section section--dark">
				<div className="container">
					<div className={styles.stackHead}>
						<p className="kicker kicker--on-dark">{tPage('stackKicker')}</p>
						<h2 className={`display ${styles.stackTitle}`}>{tPage('stackTitle')}</h2>
					</div>

					<div className={styles.stackGrid}>
						{stackItems.map((item, idx) => (
							<article key={item.name} className={styles.stackCard}>
								<span className={`mono ${styles.stackNum}`}>0{idx + 1}</span>
								<h3 className={`display ${styles.stackName}`}>{item.name}</h3>
								<p className={styles.stackDesc}>{item.desc}</p>
							</article>
						))}
					</div>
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
