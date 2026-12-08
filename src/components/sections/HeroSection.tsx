import {Link} from '@/i18n/navigation';
import {ArrowRight, CalculatorIcon, CalendarIcon, Shield} from '@/components/ui/Icons';
import styles from './HeroSection.module.css';

interface LedgerRow {
	label: string;
	value: string;
}

interface HeroSectionProps {
	kicker: string;
	line1: string;
	line2: string;
	plateEyebrow: string;
	plateSub: string;
	lead: string;
	primaryCta: string;
	secondaryCta: string;
	ledgerHeader: string;
	ledgerRows: readonly LedgerRow[];
	statusLive: string;
	calendarCta: string;
	tickerItems: readonly string[];
}

export default function HeroSection({
	kicker,
	line1,
	line2,
	plateEyebrow,
	plateSub,
	lead,
	primaryCta,
	secondaryCta,
	ledgerHeader,
	ledgerRows,
	statusLive,
	calendarCta,
	tickerItems,
}: HeroSectionProps) {
	return (
		<section className={styles.hero}>
			<div className={`container ${styles.grid}`}>
				<div className={styles.main}>
					<p className="kicker kicker--on-dark">{kicker}</p>

					{/* Signature vivid yellow signboard plaque inspired by the Volkovysk facade */}
					<div className={styles.signboard}>
						<div className={styles.signMeta}>
							<span className="mono">{plateEyebrow}</span>
							<span className={styles.bolts} aria-hidden="true">
								<span className={styles.bolt} />
								<span className={styles.bolt} />
							</span>
						</div>

						<h1 className={`display ${styles.headline}`}>
							<span className={styles.headlineRow}>{line1}</span>
							<span className={styles.headlineRow}>{line2}</span>
						</h1>

						<div className={styles.signFooter}>
							<span className="mono">{plateSub}</span>
						</div>
					</div>

					<p className={styles.lead}>{lead}</p>

					<div className={styles.ctaRow}>
						<Link href="/pricing#calculator" className="btn btn--yellow">
							<CalculatorIcon size={18} />
							<span>{primaryCta}</span>
							<ArrowRight size={17} />
						</Link>
						<Link href="/contacts" className="btn btn--outline-dark">
							<span>{secondaryCta}</span>
						</Link>
					</div>
				</div>

				<aside className={styles.specCard} aria-label={ledgerHeader}>
					<div className={styles.specHeader}>
						<span className="mono">{ledgerHeader}</span>
						<Shield size={18} />
					</div>

					<dl className={styles.specList}>
						{ledgerRows.map((row, idx) => (
							<div key={row.label} className={styles.specRow}>
								<dt>
									<span className={`mono ${styles.rowIndex}`}>0{idx + 1}</span>
									<span>{row.label}</span>
								</dt>
								<dd className="mono">{row.value}</dd>
							</div>
						))}
					</dl>

					<div className={styles.specFooter}>
						<p className={styles.status}>
							<span className={styles.pulseDot} aria-hidden="true" />
							<span className="mono">{statusLive}</span>
						</p>
						<Link href="/calendar" className={styles.calendarLink}>
							<CalendarIcon size={15} />
							<span>{calendarCta}</span>
							<ArrowRight size={15} />
						</Link>
					</div>
				</aside>
			</div>

			{/* Kinetic black-on-yellow ticker */}
			<div className={styles.tickerWrap} aria-hidden="true">
				<div className={styles.tickerTrack}>
					{[0, 1].map((dup) => (
						<div key={dup} className={styles.tickerGroup}>
							{tickerItems.map((item) => (
								<span key={`${dup}-${item}`} className={styles.tickerItem}>
									<span>{item}</span>
									<span className={styles.tickerDiamond}>◆</span>
								</span>
							))}
						</div>
					))}
				</div>
			</div>
		</section>
	);
}
