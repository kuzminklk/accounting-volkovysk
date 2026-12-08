'use client';

import {useState} from 'react';
import {useLocale, useTranslations} from 'next-intl';
import type {Locale} from '@/i18n/routing';
import {CALENDAR_FILTERS, TAX_DEADLINES, type CalendarEntity} from '@/content/calendar';
import styles from './TaxCalendarExplorer.module.css';

export default function TaxCalendarExplorer() {
	const locale = useLocale() as Locale;
	const t = useTranslations('calendarPage');
	const [activeFilter, setActiveFilter] = useState<'all' | CalendarEntity>('all');

	const visibleItems =
		activeFilter === 'all'
			? TAX_DEADLINES
			: TAX_DEADLINES.filter((item) => item.entities.includes(activeFilter));

	return (
		<div className={styles.wrap}>
			<div className={styles.filterBar} role="group" aria-label={t('filterLabel')}>
				{CALENDAR_FILTERS.map((filter) => (
					<button
						key={filter}
						type="button"
						className={`${styles.filterBtn} ${activeFilter === filter ? styles.filterActive : ''}`}
						aria-pressed={activeFilter === filter}
						onClick={() => setActiveFilter(filter)}
					>
						{t(`filters.${filter}`)}
					</button>
				))}
			</div>

			<ol className={styles.list}>
				{visibleItems.map((item) => (
					<li key={item.id} className={styles.row}>
						<div className={styles.dateBox}>
							<span className={`display tabular ${styles.day}`}>{item.dayBadge[locale]}</span>
							<span className={`mono ${styles.cadence}`}>{t(`cadences.${item.cadence}`)}</span>
						</div>

						<div className={styles.content}>
							<div className={styles.meta}>
								<span className="tag tag--dark">{t(`authorities.${item.authorityCode}`)}</span>
								{item.entities.map((ent) => (
									<span key={ent} className="tag">
										{t(`filters.${ent}`)}
									</span>
								))}
							</div>
							<h2 className={`display ${styles.title}`}>{t(`items.${item.id}.title`)}</h2>
							<p className={styles.desc}>{t(`items.${item.id}.desc`)}</p>
						</div>
					</li>
				))}
			</ol>
		</div>
	);
}
