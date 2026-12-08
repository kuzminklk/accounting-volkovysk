import {Link} from '@/i18n/navigation';
import {ArrowRight, CalculatorIcon} from '@/components/ui/Icons';
import styles from './CtaBand.module.css';

interface CtaBandProps {
	kicker: string;
	title: string;
	text: string;
	primaryLabel: string;
	secondaryLabel: string;
}

export default function CtaBand({kicker, title, text, primaryLabel, secondaryLabel}: CtaBandProps) {
	return (
		<section className={styles.band}>
			<div className="container">
				<div className={styles.box}>
					<div className={styles.copy}>
						<p className="kicker kicker--on-yellow">{kicker}</p>
						<h2 className={`display ${styles.title}`}>{title}</h2>
						<p className={styles.text}>{text}</p>
					</div>
					<div className={styles.actions}>
						<Link href="/contacts" className="btn btn--dark">
							<span>{primaryLabel}</span>
							<ArrowRight size={17} />
						</Link>
						<Link href="/pricing#calculator" className="btn btn--outline-yellow">
							<CalculatorIcon size={17} />
							<span>{secondaryLabel}</span>
						</Link>
					</div>
				</div>
			</div>
		</section>
	);
}
