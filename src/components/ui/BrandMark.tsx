import styles from './BrandMark.module.css';

interface BrandMarkProps {
	line1: string;
	line2: string;
	city: string;
	tone?: 'auto' | 'dark';
}

/**
 * Architectural signboard emblem derived directly from the vivid yellow-and-black
 * «БУХГАЛТЕРСКИЕ УСЛУГИ» facade plate in Volkovysk.
 */
export default function BrandMark({line1, line2, city, tone = 'auto'}: BrandMarkProps) {
	return (
		<span className={`${styles.wrap} ${tone === 'dark' ? styles.onDark : ''}`}>
			<span className={styles.plaque} aria-hidden="true">
				<span className={styles.bar} />
				<span className={styles.bar} />
				<span className={styles.barShort} />
			</span>
			<span className={styles.text}>
				<span className={styles.title}>
					{line1} {line2}
				</span>
				<span className={styles.city}>{city}</span>
			</span>
		</span>
	);
}
