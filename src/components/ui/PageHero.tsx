import styles from './PageHero.module.css';

interface PageHeroProps {
	kicker: string;
	title: string;
	lead: string;
	badge?: string;
}

export default function PageHero({kicker, title, lead, badge}: PageHeroProps) {
	return (
		<section className={styles.hero}>
			<div className="container">
				<div className={styles.topRow}>
					<p className="kicker kicker--on-dark">{kicker}</p>
					{badge ? <span className={styles.badge}>{badge}</span> : null}
				</div>
				<h1 className={`display ${styles.title}`}>{title}</h1>
				<p className={styles.lead}>{lead}</p>
			</div>
			<div className="signal-stripe" aria-hidden="true" />
		</section>
	);
}
