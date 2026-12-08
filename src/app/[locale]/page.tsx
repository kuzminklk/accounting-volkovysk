import {getTranslations, setRequestLocale} from 'next-intl/server';
import {Link} from '@/i18n/navigation';
import type {Locale} from '@/i18n/routing';
import {SERVICE_DEFINITIONS} from '@/content/services';
import {formatByn} from '@/lib/calculator';
import HeroSection from '@/components/sections/HeroSection';
import FeeCalculator from '@/components/sections/FeeCalculator';
import FaqAccordion, {type FaqItem} from '@/components/sections/FaqAccordion';
import CtaBand from '@/components/sections/CtaBand';
import Reveal from '@/components/ui/Reveal';
import {ArrowRight, ArrowUpRight} from '@/components/ui/Icons';
import styles from './Home.module.css';

type PageProps = {
	params: Promise<{locale: string}>;
};

interface PillarItem {
	metric: string;
	label: string;
	text: string;
}

interface ProcessStep {
	num: string;
	title: string;
	text: string;
}

interface SectorItem {
	code: string;
	title: string;
	text: string;
}

interface LedgerRow {
	label: string;
	value: string;
}

export default async function HomePage({params}: PageProps) {
	const {locale: rawLocale} = await params;
	const locale = rawLocale as Locale;
	setRequestLocale(locale);

	const [tHome, tCommon, tServicesData, tCalc] = await Promise.all([
		getTranslations({locale, namespace: 'home'}),
		getTranslations({locale, namespace: 'common'}),
		getTranslations({locale, namespace: 'servicesData'}),
		getTranslations({locale, namespace: 'calculator'}),
	]);

	const ledgerRows = tHome.raw('hero.ledgerRows') as LedgerRow[];
	const tickerItems = tHome.raw('ticker') as string[];
	const pillars = tHome.raw('pillars.items') as PillarItem[];
	const steps = tHome.raw('process.steps') as ProcessStep[];
	const sectors = tHome.raw('sectors.items') as SectorItem[];
	const faqItems = tHome.raw('faq.items') as FaqItem[];

	return (
		<>
			<HeroSection
				kicker={tHome('hero.kicker')}
				line1={tCommon('brandLine1')}
				line2={tCommon('brandLine2')}
				plateEyebrow={tHome('hero.plateEyebrow')}
				plateSub={tHome('hero.plateSub')}
				lead={tHome('hero.lead')}
				primaryCta={tHome('hero.primaryCta')}
				secondaryCta={tHome('hero.secondaryCta')}
				ledgerHeader={tHome('hero.ledgerHeader')}
				ledgerRows={ledgerRows}
				statusLive={tHome('hero.statusLive')}
				calendarCta={tCommon('ctaOpenCalendar')}
				tickerItems={tickerItems}
			/>

			{/* 1. Pillars / Solid numbers */}
			<section className="section ledger-grid">
				<div className="container">
					<div className={styles.sectionHead}>
						<p className="kicker">{tHome('pillars.kicker')}</p>
						<h2 className={`display ${styles.sectionTitle}`}>{tHome('pillars.title')}</h2>
					</div>

					<div className={styles.pillarsGrid}>
						{pillars.map((item, idx) => (
							<Reveal key={item.label} delayMs={idx * 55}>
								<article className={styles.pillarCard}>
									<p className={`display tabular ${styles.pillarMetric}`}>{item.metric}</p>
									<h3 className={`display ${styles.pillarLabel}`}>{item.label}</h3>
									<p className={styles.pillarText}>{item.text}</p>
								</article>
							</Reveal>
						))}
					</div>
				</div>
			</section>

			{/* 2. Core Services Grid */}
			<section className="section section--surface">
				<div className="container">
					<div className={styles.splitHead}>
						<div>
							<p className="kicker">{tHome('services.kicker')}</p>
							<h2 className={`display ${styles.sectionTitle}`}>{tHome('services.title')}</h2>
						</div>
						<p className={styles.sectionSubtitle}>{tHome('services.subtitle')}</p>
					</div>

					<div className={styles.servicesGrid}>
						{SERVICE_DEFINITIONS.map((service, idx) => {
							const periodLabel =
								service.unit === 'month' ? tCommon('perMonth') : tCommon('oneTime');
							return (
								<Reveal key={service.id} delayMs={idx * 45}>
									<article className={styles.serviceCard}>
										<div className={styles.serviceTop}>
											<span className={`mono ${styles.serviceCode}`}>{service.code}</span>
											<span className={`mono tabular ${styles.servicePrice}`}>
												{tCommon('fromPrefix')} {formatByn(service.priceFromByn, locale)}{' '}
												{periodLabel}
											</span>
										</div>

										<h3 className={`display ${styles.serviceTitle}`}>
											{tServicesData(`items.${service.id}.title`)}
										</h3>
										<p className={styles.serviceSummary}>
											{tServicesData(`items.${service.id}.summary`)}
										</p>

										<div className={styles.serviceTags}>
											{service.tags[locale].map((tag) => (
												<span key={tag} className="tag">
													{tag}
												</span>
											))}
										</div>

										<Link
											href={`/contacts?service=${encodeURIComponent(service.id)}`}
											className={styles.serviceLink}
										>
											<span>{tCommon('ctaConsult')}</span>
											<ArrowUpRight size={17} />
										</Link>
									</article>
								</Reveal>
							);
						})}
					</div>

					<div className={styles.centerAction}>
						<Link href="/services" className="btn btn--dark">
							<span>{tHome('services.viewAll')}</span>
							<ArrowRight size={17} />
						</Link>
					</div>
				</div>
			</section>

			{/* 3. Process / Four solid steps on dark architectural canvas */}
			<section className="section section--dark">
				<div className="container">
					<div className={styles.sectionHead}>
						<p className="kicker kicker--on-dark">{tHome('process.kicker')}</p>
						<h2 className={`display ${styles.sectionTitleDark}`}>{tHome('process.title')}</h2>
					</div>

					<ol className={styles.processGrid}>
						{steps.map((step, idx) => (
							<Reveal key={step.num} delayMs={idx * 60}>
								<li className={styles.stepCard}>
									<span className={`display tabular ${styles.stepNum}`}>{step.num}</span>
									<h3 className={`display ${styles.stepTitle}`}>{step.title}</h3>
									<p className={styles.stepText}>{step.text}</p>
								</li>
							</Reveal>
						))}
					</ol>
				</div>
			</section>

			{/* 4. Interactive BYN Fee Calculator */}
			<section className="section ledger-grid">
				<div className="container">
					<div className={styles.splitHead}>
						<div>
							<p className="kicker">{tCalc('kicker')}</p>
							<h2 className={`display ${styles.sectionTitle}`}>{tCalc('title')}</h2>
						</div>
						<p className={styles.sectionSubtitle}>{tCalc('subtitle')}</p>
					</div>

					<FeeCalculator />
				</div>
			</section>

			{/* 5. Volkovysk District Industry Sectors */}
			<section className="section section--surface">
				<div className="container">
					<div className={styles.sectionHead}>
						<p className="kicker">{tHome('sectors.kicker')}</p>
						<h2 className={`display ${styles.sectionTitle}`}>{tHome('sectors.title')}</h2>
					</div>

					<div className={styles.sectorsGrid}>
						{sectors.map((sector, idx) => (
							<Reveal key={sector.code} delayMs={idx * 50}>
								<article className={styles.sectorCard}>
									<span className={`mono ${styles.sectorCode}`}>{sector.code}</span>
									<h3 className={`display ${styles.sectorTitle}`}>{sector.title}</h3>
									<p className={styles.sectorText}>{sector.text}</p>
								</article>
							</Reveal>
						))}
					</div>
				</div>
			</section>

			{/* 6. FAQ */}
			<section className="section">
				<div className="container">
					<div className={styles.sectionHead}>
						<p className="kicker">{tHome('faq.kicker')}</p>
						<h2 className={`display ${styles.sectionTitle}`}>{tHome('faq.title')}</h2>
					</div>

					<FaqAccordion items={faqItems} />
				</div>
			</section>

			{/* 7. Signal-Yellow CTA Band */}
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
