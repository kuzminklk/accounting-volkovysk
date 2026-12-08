'use client';

import {useState} from 'react';
import {useLocale, useTranslations} from 'next-intl';
import {Link} from '@/i18n/navigation';
import type {Locale} from '@/i18n/routing';
import {SERVICE_CATEGORIES, SERVICE_DEFINITIONS, type ServiceCategory} from '@/content/services';
import {formatByn} from '@/lib/calculator';
import {ArrowRight, Check} from '@/components/ui/Icons';
import styles from './ServicesCatalog.module.css';

export default function ServicesCatalog() {
	const locale = useLocale() as Locale;
	const tData = useTranslations('servicesData');
	const tPage = useTranslations('servicesPage');
	const tCommon = useTranslations('common');

	const [activeCategory, setActiveCategory] = useState<'all' | ServiceCategory>('all');

	const filtered =
		activeCategory === 'all'
			? SERVICE_DEFINITIONS
			: SERVICE_DEFINITIONS.filter((item) => item.category === activeCategory);

	return (
		<div className={styles.wrap}>
			<div className={styles.filterBar} role="group" aria-label={tPage('filterLabel')}>
				{SERVICE_CATEGORIES.map((category) => (
					<button
						key={category}
						type="button"
						className={`${styles.filterBtn} ${activeCategory === category ? styles.filterActive : ''}`}
						aria-pressed={activeCategory === category}
						onClick={() => setActiveCategory(category)}
					>
						{tData(`categories.${category}`)}
					</button>
				))}
			</div>

			<div className={styles.grid}>
				{filtered.map((service) => {
					const deliverables = tData.raw(`items.${service.id}.deliverables`) as string[];
					const periodLabel = service.unit === 'month' ? tCommon('perMonth') : tCommon('oneTime');

					return (
						<article key={service.id} className={styles.card}>
							<div className={styles.cardHead}>
								<span className={`mono ${styles.code}`}>{service.code}</span>
								<div className={styles.priceSlab}>
									<span className="mono">{tCommon('fromPrefix')} </span>
									<strong className="mono tabular">
										{formatByn(service.priceFromByn, locale)}
									</strong>
									<span className="mono"> {periodLabel}</span>
								</div>
							</div>

							<div className={styles.cardBody}>
								<h2 className={`display ${styles.title}`}>{tData(`items.${service.id}.title`)}</h2>
								<p className={styles.summary}>{tData(`items.${service.id}.summary`)}</p>

								<div className={styles.tags}>
									{service.tags[locale].map((tag) => (
										<span key={tag} className="tag">
											{tag}
										</span>
									))}
								</div>

								<div className={styles.deliverablesWrap}>
									<p className={`mono ${styles.delivTitle}`}>{tPage('includedTitle')}</p>
									<ul className={styles.deliverables}>
										{deliverables.map((line) => (
											<li key={line}>
												<Check size={16} className={styles.checkIcon} />
												<span>{line}</span>
											</li>
										))}
									</ul>
								</div>
							</div>

							<div className={styles.cardFoot}>
								<Link
									href={`/contacts?service=${encodeURIComponent(service.id)}`}
									className="btn btn--outline"
								>
									<span>{tPage('orderBtn')}</span>
									<ArrowRight size={16} />
								</Link>
							</div>
						</article>
					);
				})}
			</div>
		</div>
	);
}
