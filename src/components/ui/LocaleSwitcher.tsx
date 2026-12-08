'use client';

import {useLocale} from 'next-intl';
import {Link, usePathname} from '@/i18n/navigation';
import {localeNames, locales, type Locale} from '@/i18n/routing';
import styles from './LocaleSwitcher.module.css';

interface LocaleSwitcherProps {
	ariaLabel: string;
}

export default function LocaleSwitcher({ariaLabel}: LocaleSwitcherProps) {
	const currentLocale = useLocale() as Locale;
	const pathname = usePathname();

	return (
		<div className={styles.group} role="group" aria-label={ariaLabel}>
			{locales.map((locale) => {
				const active = locale === currentLocale;
				return (
					<Link
						key={locale}
						href={pathname}
						locale={locale}
						className={`${styles.item} ${active ? styles.active : ''}`}
						aria-current={active ? 'page' : undefined}
						title={localeNames[locale].native}
					>
						{localeNames[locale].short}
					</Link>
				);
			})}
		</div>
	);
}
