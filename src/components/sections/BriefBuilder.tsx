'use client';

import {Suspense, useEffect, useState} from 'react';
import {useSearchParams} from 'next/navigation';
import {useLocale, useTranslations} from 'next-intl';
import type {Locale} from '@/i18n/routing';
import {OFFICE_CONFIG} from '@/content/office';
import {SERVICE_DEFINITIONS, type ServiceId} from '@/content/services';
import {buildConsultationBrief, type EntityType} from '@/lib/calculator';
import {Check, Copy, Mail, Send} from '@/components/ui/Icons';
import styles from './BriefBuilder.module.css';

const ENTITY_OPTIONS: readonly EntityType[] = ['ip', 'usn', 'osn', 'zero'];

function isEntityType(value: string | null): value is EntityType {
	return value === 'zero' || value === 'ip' || value === 'usn' || value === 'osn';
}

function isServiceId(value: string | null): value is ServiceId {
	return SERVICE_DEFINITIONS.some((item) => item.id === value);
}

function BriefBuilderInner() {
	const searchParams = useSearchParams();
	const locale = useLocale() as Locale;
	const tContacts = useTranslations('contactsPage');
	const tCalc = useTranslations('calculator');
	const tServices = useTranslations('servicesData');
	const tA11y = useTranslations('a11y');

	const [entity, setEntity] = useState<EntityType>('usn');
	const [serviceId, setServiceId] = useState<ServiceId>('full-bookkeeping');
	const [estimateSummary, setEstimateSummary] = useState<string>('');
	const [name, setName] = useState('');
	const [contact, setContact] = useState('');
	const [notes, setNotes] = useState('');
	const [copied, setCopied] = useState(false);

	useEffect(() => {
		const rawEntity = searchParams.get('entity');
		const rawService = searchParams.get('service');
		const rawEstimate = searchParams.get('estimate');

		// eslint-disable-next-line react-hooks/set-state-in-effect
		if (isEntityType(rawEntity)) setEntity(rawEntity);
		if (isServiceId(rawService)) setServiceId(rawService);
		if (rawEstimate) setEstimateSummary(rawEstimate);
	}, [searchParams]);

	const briefText = buildConsultationBrief({
		locale,
		entityLabel: tCalc(`entities.${entity}`),
		serviceLabel: tServices(`items.${serviceId}.title`),
		name,
		contact,
		notes,
		estimateSummary: estimateSummary || undefined,
	});

	const handleCopy = async () => {
		try {
			await navigator.clipboard.writeText(briefText);
			setCopied(true);
			window.setTimeout(() => setCopied(false), 2600);
		} catch {
			setCopied(false);
		}
	};

	const telegramHref = `${OFFICE_CONFIG.telegramUrl}?text=${encodeURIComponent(briefText)}`;
	const mailHref = `${OFFICE_CONFIG.emailHref}?subject=${encodeURIComponent(tContacts('briefTitle'))}&body=${encodeURIComponent(briefText)}`;

	return (
		<div className={styles.wrap}>
			<div className={styles.head}>
				<h2 className={`display ${styles.title}`}>{tContacts('briefTitle')}</h2>
				<p className={styles.subtitle}>{tContacts('briefSubtitle')}</p>
			</div>

			{estimateSummary ? (
				<div className={styles.estimateBanner}>
					<div>
						<p className={`mono ${styles.estimateLabel}`}>{tContacts('estimateAttached')}</p>
						<p className="mono tabular">{estimateSummary}</p>
					</div>
					<button type="button" className={styles.clearBtn} onClick={() => setEstimateSummary('')}>
						{tContacts('clearEstimate')}
					</button>
				</div>
			) : null}

			<div className={styles.formGrid}>
				<div className={styles.fieldGroup}>
					<label htmlFor="brief-entity" className={`mono ${styles.label}`}>
						{tContacts('fieldEntity')}
					</label>
					<select
						id="brief-entity"
						className="field"
						value={entity}
						onChange={(e) => setEntity(e.target.value as EntityType)}
					>
						{ENTITY_OPTIONS.map((opt) => (
							<option key={opt} value={opt}>
								{tCalc(`entities.${opt}`)}
							</option>
						))}
					</select>
				</div>

				<div className={styles.fieldGroup}>
					<label htmlFor="brief-service" className={`mono ${styles.label}`}>
						{tContacts('fieldService')}
					</label>
					<select
						id="brief-service"
						className="field"
						value={serviceId}
						onChange={(e) => setServiceId(e.target.value as ServiceId)}
					>
						{SERVICE_DEFINITIONS.map((svc) => (
							<option key={svc.id} value={svc.id}>
								{tServices(`items.${svc.id}.title`)}
							</option>
						))}
					</select>
				</div>

				<div className={styles.fieldGroup}>
					<label htmlFor="brief-name" className={`mono ${styles.label}`}>
						{tContacts('fieldName')}
					</label>
					<input
						id="brief-name"
						type="text"
						className="field"
						value={name}
						onChange={(e) => setName(e.target.value)}
						placeholder={tContacts('fieldNamePlaceholder')}
					/>
				</div>

				<div className={styles.fieldGroup}>
					<label htmlFor="brief-contact" className={`mono ${styles.label}`}>
						{tContacts('fieldContact')}
					</label>
					<input
						id="brief-contact"
						type="text"
						className="field"
						value={contact}
						onChange={(e) => setContact(e.target.value)}
						placeholder={tContacts('fieldContactPlaceholder')}
					/>
				</div>

				<div className={`${styles.fieldGroup} ${styles.fullWidth}`}>
					<label htmlFor="brief-notes" className={`mono ${styles.label}`}>
						{tContacts('fieldNotes')}
					</label>
					<textarea
						id="brief-notes"
						rows={3}
						className="field"
						value={notes}
						onChange={(e) => setNotes(e.target.value)}
						placeholder={tContacts('fieldNotesPlaceholder')}
					/>
				</div>
			</div>

			<div className={styles.previewBox}>
				<p className={`mono ${styles.previewLabel}`}>{tContacts('previewLabel')}</p>
				<pre className={`mono ${styles.preview}`}>{briefText}</pre>
			</div>

			<div className={styles.actions}>
				<button type="button" onClick={handleCopy} className="btn btn--yellow">
					{copied ? <Check size={17} /> : <Copy size={17} />}
					<span>{copied ? tContacts('copiedBtn') : tContacts('copyBtn')}</span>
				</button>

				<a href={telegramHref} target="_blank" rel="noopener noreferrer" className="btn btn--dark">
					<Send size={16} />
					<span>{tContacts('telegramBtn')}</span>
					<span className="visually-hidden"> ({tA11y('externalLink')})</span>
				</a>

				<a href={mailHref} className="btn btn--outline">
					<Mail size={16} />
					<span>{tContacts('emailBtn')}</span>
				</a>
			</div>

			<p className={styles.privacy}>{tContacts('privacyNote')}</p>
			<p className="visually-hidden" role="status" aria-live="polite">
				{copied ? tA11y('copied') : ''}
			</p>
		</div>
	);
}

export default function BriefBuilder() {
	return (
		<Suspense fallback={<div className={styles.skeleton} aria-hidden="true" />}>
			<BriefBuilderInner />
		</Suspense>
	);
}
