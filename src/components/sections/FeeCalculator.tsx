'use client';

import {useState} from 'react';
import {useLocale, useTranslations} from 'next-intl';
import {Link} from '@/i18n/navigation';
import type {Locale} from '@/i18n/routing';
import {
	MAX_EMPLOYEES,
	calculateAccountingEstimate,
	formatByn,
	type AddonKey,
	type DocumentTier,
	type EntityType,
} from '@/lib/calculator';
import {ArrowRight, Check} from '@/components/ui/Icons';
import styles from './FeeCalculator.module.css';

const ENTITY_OPTIONS: readonly EntityType[] = ['zero', 'ip', 'usn', 'osn'];
const DOC_OPTIONS: readonly DocumentTier[] = ['up20', '21to60', '61to150', '150plus'];
const ADDON_OPTIONS: readonly AddonKey[] = ['vat', 'ved', 'hr', 'restoration'];

export default function FeeCalculator() {
	const locale = useLocale() as Locale;
	const t = useTranslations('calculator');
	const tCommon = useTranslations('common');

	const [entity, setEntity] = useState<EntityType>('usn');
	const [documents, setDocuments] = useState<DocumentTier>('21to60');
	const [employees, setEmployees] = useState<number>(3);
	const [addons, setAddons] = useState<AddonKey[]>([]);

	const isZero = entity === 'zero';

	const toggleAddon = (key: AddonKey) => {
		setAddons((prev) =>
			prev.includes(key) ? prev.filter((item) => item !== key) : [...prev, key],
		);
	};

	const estimate = calculateAccountingEstimate({
		entity,
		documents,
		employees,
		addons,
	});

	const monthlyRange = `${formatByn(estimate.monthlyMinByn, locale)} — ${formatByn(estimate.monthlyMaxByn, locale)}`;
	const summaryParam =
		estimate.oneTimeRestorationByn > 0
			? `${monthlyRange} ${tCommon('perMonth')} + ${formatByn(estimate.oneTimeRestorationByn, locale)} (${tCommon('oneTime')})`
			: `${monthlyRange} ${tCommon('perMonth')}`;

	const briefHref = `/contacts?entity=${encodeURIComponent(entity)}&estimate=${encodeURIComponent(summaryParam)}`;

	return (
		<div id="calculator" className={styles.wrap}>
			<div className={styles.controls}>
				{/* 1. Entity */}
				<fieldset className={styles.group}>
					<legend className={`mono ${styles.legend}`}>{t('entityLabel')}</legend>
					<div className={styles.optionGrid}>
						{ENTITY_OPTIONS.map((opt) => (
							<button
								key={opt}
								type="button"
								className={`${styles.choiceBtn} ${entity === opt ? styles.choiceActive : ''}`}
								aria-pressed={entity === opt}
								onClick={() => setEntity(opt)}
							>
								{t(`entities.${opt}`)}
							</button>
						))}
					</div>
				</fieldset>

				{/* 2. Documents */}
				<fieldset
					className={`${styles.group} ${isZero ? styles.disabledGroup : ''}`}
					disabled={isZero}
				>
					<legend className={`mono ${styles.legend}`}>{t('docsLabel')}</legend>
					<div className={styles.optionGrid}>
						{DOC_OPTIONS.map((tier) => (
							<button
								key={tier}
								type="button"
								className={`${styles.choiceBtn} ${documents === tier && !isZero ? styles.choiceActive : ''}`}
								aria-pressed={documents === tier && !isZero}
								onClick={() => setDocuments(tier)}
							>
								<span className="tabular">{t(`docs.${tier}`)}</span>
							</button>
						))}
					</div>
				</fieldset>

				{/* 3. Employees */}
				<div className={`${styles.group} ${isZero ? styles.disabledGroup : ''}`}>
					<div className={styles.rangeHead}>
						<label htmlFor="calc-employees" className={`mono ${styles.legend}`}>
							{t('employeesLabel')}
						</label>
						<span className={`mono tabular ${styles.rangeBadge}`}>
							{isZero ? 0 : employees} {t('employeesUnit')}
						</span>
					</div>
					<input
						id="calc-employees"
						type="range"
						min={0}
						max={MAX_EMPLOYEES}
						step={1}
						value={isZero ? 0 : employees}
						disabled={isZero}
						onChange={(e) => setEmployees(Number(e.target.value))}
						className={styles.slider}
					/>
					<div className={`mono tabular ${styles.rangeMarks}`} aria-hidden="true">
						<span>0</span>
						<span>10</span>
						<span>20</span>
						<span>{MAX_EMPLOYEES}+</span>
					</div>
				</div>

				{/* 4. Add-ons */}
				<fieldset className={styles.group}>
					<legend className={`mono ${styles.legend}`}>{t('addonsLabel')}</legend>
					<div className={styles.addonGrid}>
						{ADDON_OPTIONS.map((key) => {
							const disabled = isZero && key !== 'restoration';
							const active = addons.includes(key) && !disabled;
							return (
								<button
									key={key}
									type="button"
									disabled={disabled}
									aria-pressed={active}
									onClick={() => toggleAddon(key)}
									className={`${styles.addonBtn} ${active ? styles.addonActive : ''} ${disabled ? styles.disabledBtn : ''}`}
								>
									<span className={styles.checkBox} aria-hidden="true">
										{active ? <Check size={14} /> : null}
									</span>
									<span>{t(`addons.${key}`)}</span>
								</button>
							);
						})}
					</div>
				</fieldset>
			</div>

			{/* Live Receipt Summary */}
			<aside className={styles.receipt} aria-live="polite">
				<div className={styles.receiptTop}>
					<span className="mono">{t('resultLabel')}</span>
					<span className="tag tag--yellow">{t(`entities.${entity}`)}</span>
				</div>

				<div className={styles.priceBlock}>
					<p className={`mono ${styles.priceLabel}`}>{t('monthlyEstimate')}</p>
					<p className={`display tabular ${styles.priceValue}`}>{monthlyRange}</p>
					<p className={`mono ${styles.pricePeriod}`}>{tCommon('perMonth')}</p>
				</div>

				{estimate.oneTimeRestorationByn > 0 ? (
					<div className={styles.oneTimeBlock}>
						<span>{t('oneTimeEstimate')}</span>
						<strong className="mono tabular">
							+{formatByn(estimate.oneTimeRestorationByn, locale)}
						</strong>
					</div>
				) : null}

				{isZero ? (
					<p className={styles.zeroNote}>{t('zeroNote')}</p>
				) : (
					<dl className={styles.breakdown}>
						<div className={styles.breakdownRow}>
							<dt>{t('breakdownBase')}</dt>
							<dd className="mono tabular">{formatByn(estimate.baseByn, locale)}</dd>
						</div>
						<div className={styles.breakdownRow}>
							<dt>{t('breakdownDocs')}</dt>
							<dd className="mono tabular">+{formatByn(estimate.documentsByn, locale)}</dd>
						</div>
						<div className={styles.breakdownRow}>
							<dt>{t('breakdownStaff', {count: employees})}</dt>
							<dd className="mono tabular">+{formatByn(estimate.employeesByn, locale)}</dd>
						</div>
						<div className={styles.breakdownRow}>
							<dt>{t('breakdownAddons')}</dt>
							<dd className="mono tabular">+{formatByn(estimate.monthlyAddonsByn, locale)}</dd>
						</div>
					</dl>
				)}

				<div className={styles.receiptFooter}>
					<Link href={briefHref} className={`btn btn--yellow ${styles.transferBtn}`}>
						<span>{t('transferCta')}</span>
						<ArrowRight size={17} />
					</Link>
					<p className={styles.disclaimer}>{t('disclaimer')}</p>
				</div>
			</aside>
		</div>
	);
}
