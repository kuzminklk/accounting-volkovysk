import type {Metadata} from 'next';
import {getTranslations, setRequestLocale} from 'next-intl/server';
import type {Locale} from '@/i18n/routing';
import {pageMetadata} from '@/lib/seo';
import PageHero from '@/components/ui/PageHero';
import styles from './PrivacyPage.module.css';

type PageProps = {
	params: Promise<{locale: string}>;
};

interface PolicySection {
	title: string;
	text: string;
}

export async function generateMetadata({params}: PageProps): Promise<Metadata> {
	const {locale: rawLocale} = await params;
	const locale = rawLocale as Locale;
	const tSeo = await getTranslations({locale, namespace: 'seo'});

	return pageMetadata({
		locale,
		path: '/privacy',
		title: tSeo('privacyTitle'),
		description: tSeo('privacyDescription'),
	});
}

export default async function PrivacyPage({params}: PageProps) {
	const {locale: rawLocale} = await params;
	const locale = rawLocale as Locale;
	setRequestLocale(locale);

	const tPage = await getTranslations({locale, namespace: 'privacyPage'});
	const sections = tPage.raw('sections') as PolicySection[];

	return (
		<>
			<PageHero
				kicker={tPage('kicker')}
				title={tPage('title')}
				lead={tPage('lead')}
				badge="ZERO COOKIES"
			/>

			<section className="section">
				<div className="container">
					<div className={styles.stack}>
						{sections.map((section) => (
							<article key={section.title} className={styles.card}>
								<h2 className={`display ${styles.title}`}>{section.title}</h2>
								<p className={styles.text}>{section.text}</p>
							</article>
						))}
					</div>
				</div>
			</section>
		</>
	);
}
