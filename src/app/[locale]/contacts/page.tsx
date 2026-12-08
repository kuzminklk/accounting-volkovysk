import type {Metadata} from 'next';
import {getTranslations, setRequestLocale} from 'next-intl/server';
import type {Locale} from '@/i18n/routing';
import {OFFICE_CONFIG, getOfficeInfo} from '@/content/office';
import {pageMetadata} from '@/lib/seo';
import PageHero from '@/components/ui/PageHero';
import BriefBuilder from '@/components/sections/BriefBuilder';
import {ArrowUpRight, Clock, Mail, MapPin, Phone} from '@/components/ui/Icons';
import styles from './ContactsPage.module.css';

type PageProps = {
	params: Promise<{locale: string}>;
};

export async function generateMetadata({params}: PageProps): Promise<Metadata> {
	const {locale: rawLocale} = await params;
	const locale = rawLocale as Locale;
	const tSeo = await getTranslations({locale, namespace: 'seo'});

	return pageMetadata({
		locale,
		path: '/contacts',
		title: tSeo('contactsTitle'),
		description: tSeo('contactsDescription'),
	});
}

export default async function ContactsPage({params}: PageProps) {
	const {locale: rawLocale} = await params;
	const locale = rawLocale as Locale;
	setRequestLocale(locale);

	const [tPage, tCommon, tA11y] = await Promise.all([
		getTranslations({locale, namespace: 'contactsPage'}),
		getTranslations({locale, namespace: 'common'}),
		getTranslations({locale, namespace: 'a11y'}),
	]);

	const office = getOfficeInfo(locale);

	return (
		<>
			<PageHero
				kicker={tPage('kicker')}
				title={tPage('title')}
				lead={tPage('lead')}
				badge={tCommon('demoBadge')}
			/>

			<section className="section ledger-grid">
				<div className="container">
					<div className={styles.layout}>
						<aside className={styles.officeCard}>
							<div className={styles.cardTop}>
								<h2 className={`display ${styles.cardTitle}`}>{tPage('officeCardTitle')}</h2>
								<span className="mono">{OFFICE_CONFIG.coordinates.dms}</span>
							</div>

							<dl className={styles.details}>
								<div className={styles.row}>
									<dt className="mono">{tPage('addressLabel')}</dt>
									<dd>
										<address>{office.addressFull}</address>
										<p className={styles.subNote}>{office.addressShort}</p>
									</dd>
								</div>

								<div className={styles.row}>
									<dt className="mono">{tPage('hoursLabel')}</dt>
									<dd className={styles.iconRow}>
										<Clock size={16} />
										<span className="tabular">{office.hoursDetail}</span>
									</dd>
								</div>

								<div className={styles.row}>
									<dt className="mono">{tPage('phoneLabel')}</dt>
									<dd>
										<a href={OFFICE_CONFIG.phoneHref} className={`tabular ${styles.link}`}>
											<Phone size={16} />
											<span>{OFFICE_CONFIG.phoneDisplay}</span>
										</a>
									</dd>
								</div>

								<div className={styles.row}>
									<dt className="mono">{tPage('emailLabel')}</dt>
									<dd>
										<a href={OFFICE_CONFIG.emailHref} className={styles.link}>
											<Mail size={16} />
											<span>{OFFICE_CONFIG.email}</span>
										</a>
									</dd>
								</div>

								<div className={styles.row}>
									<dt className="mono">{tPage('unpLabel')}</dt>
									<dd className="mono tabular">{office.unpLabel}</dd>
								</div>
							</dl>

							<div className={styles.mapActions}>
								<a
									href={OFFICE_CONFIG.maps.google}
									target="_blank"
									rel="noopener noreferrer"
									className="btn btn--yellow"
								>
									<MapPin size={16} />
									<span>{tCommon('openGoogleMaps')}</span>
									<ArrowUpRight size={15} />
									<span className="visually-hidden"> ({tA11y('externalLink')})</span>
								</a>
								<a
									href={OFFICE_CONFIG.maps.yandex}
									target="_blank"
									rel="noopener noreferrer"
									className="btn btn--outline-dark"
								>
									<span>{tCommon('openYandexMaps')}</span>
									<ArrowUpRight size={15} />
									<span className="visually-hidden"> ({tA11y('externalLink')})</span>
								</a>
							</div>

							<p className={styles.demoNotice}>{tCommon('demoNotice')}</p>
						</aside>

						<div>
							<BriefBuilder />
						</div>
					</div>
				</div>
			</section>
		</>
	);
}
