import type {Metadata} from 'next';
import {getTranslations, setRequestLocale} from 'next-intl/server';
import {Link} from '@/i18n/navigation';
import type {Locale} from '@/i18n/routing';
import {pageMetadata} from '@/lib/seo';
import PageHero from '@/components/ui/PageHero';
import FeeCalculator from '@/components/sections/FeeCalculator';
import {ArrowRight, Check} from '@/components/ui/Icons';
import styles from './PricingPage.module.css';

type PageProps = {
	params: Promise<{locale: string}>;
};

interface PricingPlan {
	id: string;
	name: string;
	price: string;
	period: string;
	popular?: boolean;
	desc: string;
	features: string[];
}

export async function generateMetadata({params}: PageProps): Promise<Metadata> {
	const {locale: rawLocale} = await params;
	const locale = rawLocale as Locale;
	const tSeo = await getTranslations({locale, namespace: 'seo'});

	return pageMetadata({
		locale,
		path: '/pricing',
		title: tSeo('pricingTitle'),
		description: tSeo('pricingDescription'),
	});
}

export default async function PricingPage({params}: PageProps) {
	const {locale: rawLocale} = await params;
	const locale = rawLocale as Locale;
	setRequestLocale(locale);

	const [tPage, tCalc] = await Promise.all([
		getTranslations({locale, namespace: 'pricingPage'}),
		getTranslations({locale, namespace: 'calculator'}),
	]);

	const plans = tPage.raw('plans') as PricingPlan[];
	const guarantees = tPage.raw('guarantees') as string[];

	return (
		<>
			<PageHero
				kicker={tPage('kicker')}
				title={tPage('title')}
				lead={tPage('lead')}
				badge="BYN · 2026"
			/>

			<section className="section section--surface">
				<div className="container">
					<div className={styles.plansGrid}>
						{plans.map((plan) => (
							<article
								key={plan.id}
								className={`${styles.planCard} ${plan.popular ? styles.planPopular : ''}`}
							>
								<div className={styles.planHead}>
									<h2 className={`display ${styles.planName}`}>{plan.name}</h2>
									{plan.popular ? (
										<span className="tag tag--yellow">{tPage('popularBadge')}</span>
									) : null}
								</div>

								<div className={styles.priceRow}>
									<span className={`display tabular ${styles.planPrice}`}>{plan.price}</span>
									<span className={`mono ${styles.planPeriod}`}>{plan.period}</span>
								</div>

								<p className={styles.planDesc}>{plan.desc}</p>

								<ul className={styles.features}>
									{plan.features.map((feat) => (
										<li key={feat}>
											<Check size={16} className={styles.check} />
											<span>{feat}</span>
										</li>
									))}
								</ul>

								<div className={styles.planFoot}>
									<Link
										href={`/contacts?entity=${encodeURIComponent(plan.id)}`}
										className={`btn ${plan.popular ? 'btn--yellow' : 'btn--outline'} ${styles.planBtn}`}
									>
										<span>{tPage('planCta')}</span>
										<ArrowRight size={16} />
									</Link>
								</div>
							</article>
						))}
					</div>
				</div>
			</section>

			<section className="section ledger-grid">
				<div className="container">
					<div className={styles.calcHead}>
						<p className="kicker">{tCalc('kicker')}</p>
						<h2 className={`display ${styles.calcTitle}`}>{tCalc('title')}</h2>
						<p className={styles.calcSub}>{tCalc('subtitle')}</p>
					</div>

					<FeeCalculator />
				</div>
			</section>

			<section className="section section--dark">
				<div className="container">
					<p className="kicker kicker--on-dark">{tPage('guaranteesKicker')}</p>
					<h2 className={`display ${styles.guaranteesTitle}`}>{tPage('guaranteesTitle')}</h2>

					<ul className={styles.guaranteesList}>
						{guarantees.map((line, idx) => (
							<li key={line} className={styles.guaranteeItem}>
								<span className={`mono ${styles.gNum}`}>0{idx + 1}</span>
								<span>{line}</span>
							</li>
						))}
					</ul>
				</div>
			</section>
		</>
	);
}
