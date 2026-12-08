import {getLocale, getTranslations} from 'next-intl/server';
import {Link} from '@/i18n/navigation';
import type {Locale} from '@/i18n/routing';
import {OFFICE_CONFIG, getOfficeInfo} from '@/content/office';
import {site} from '@/lib/site';
import BrandMark from '@/components/ui/BrandMark';
import {ArrowRight, Clock, Mail, MapPin, Phone} from '@/components/ui/Icons';
import styles from './SiteFooter.module.css';

export default async function SiteFooter() {
	const [tFooter, tNav, tCommon, tA11y, locale] = await Promise.all([
		getTranslations('footer'),
		getTranslations('nav'),
		getTranslations('common'),
		getTranslations('a11y'),
		getLocale(),
	]);

	const currentLocale = locale as Locale;
	const office = getOfficeInfo(currentLocale);

	const navItems = [
		{href: '/' as const, label: tNav('home')},
		{href: '/services' as const, label: tNav('services')},
		{href: '/pricing' as const, label: tNav('pricing')},
		{href: '/calendar' as const, label: tNav('calendar')},
		{href: '/about' as const, label: tNav('about')},
		{href: '/contacts' as const, label: tNav('contacts')},
		{href: '/privacy' as const, label: tNav('privacy')},
	];

	return (
		<footer className={styles.footer}>
			<div className="signal-stripe" aria-hidden="true" />
			<div className={`container ${styles.inner}`}>
				<div className={styles.top}>
					<div className={styles.brandCol}>
						<Link href="/" aria-label={office.brandTitle}>
							<BrandMark
								line1={tCommon('brandLine1')}
								line2={tCommon('brandLine2')}
								city={tCommon('brandCity')}
								tone="dark"
							/>
						</Link>
						<p className={styles.about}>{tFooter('about')}</p>
						<p className={styles.demoNote}>{tCommon('demoNotice')}</p>
					</div>

					<div className={styles.ctaBox}>
						<p className={`mono ${styles.hoursLine}`}>
							<Clock size={15} />
							<span>{office.hoursShort}</span>
						</p>
						<Link href="/contacts" className="btn btn--yellow">
							<span>{tCommon('ctaConsult')}</span>
							<ArrowRight size={17} />
						</Link>
						<Link href="/pricing" className="btn btn--outline-dark">
							<span>{tCommon('ctaCalculate')}</span>
						</Link>
					</div>
				</div>

				<div className={styles.grid}>
					<nav className={styles.column} aria-label={tFooter('navLabel')}>
						<h2 className={`mono ${styles.colTitle}`}>{tFooter('navLabel')}</h2>
						<ul className={styles.navList}>
							{navItems.map((item) => (
								<li key={item.href}>
									<Link href={item.href} className={styles.navLink}>
										{item.label}
									</Link>
								</li>
							))}
						</ul>
					</nav>

					<div className={styles.column}>
						<h2 className={`mono ${styles.colTitle}`}>{tFooter('contactsLabel')}</h2>
						<dl className={styles.contactList}>
							<div className={styles.contactRow}>
								<dt className="mono">{tFooter('addressLabel')}</dt>
								<dd>
									<a
										href={OFFICE_CONFIG.maps.google}
										target="_blank"
										rel="noopener noreferrer"
										className={styles.inlineLink}
									>
										<MapPin size={15} />
										<span>{office.addressShort}</span>
										<span className="visually-hidden"> ({tA11y('externalLink')})</span>
									</a>
								</dd>
							</div>
							<div className={styles.contactRow}>
								<dt className="mono">{tFooter('hoursLabel')}</dt>
								<dd className="tabular">{office.hoursDetail}</dd>
							</div>
							<div className={styles.contactRow}>
								<dt className="mono">{tFooter('phoneLabel')}</dt>
								<dd>
									<a href={OFFICE_CONFIG.phoneHref} className={`tabular ${styles.inlineLink}`}>
										<Phone size={15} />
										<span>{OFFICE_CONFIG.phoneDisplay}</span>
									</a>
								</dd>
							</div>
							<div className={styles.contactRow}>
								<dt className="mono">{tFooter('emailLabel')}</dt>
								<dd>
									<a href={OFFICE_CONFIG.emailHref} className={styles.inlineLink}>
										<Mail size={15} />
										<span>{OFFICE_CONFIG.email}</span>
									</a>
								</dd>
							</div>
						</dl>
					</div>
				</div>

				<div className={styles.bottom}>
					<p>{tFooter('copyright')}</p>
					<p>{tFooter('legal')}</p>
				</div>

				<p className={styles.credit}>
					<span>{tFooter('creditProjectPrefix')} </span>
					<a href={site.digitalBelarus} target="_blank" rel="noopener noreferrer">
						{tFooter('creditProject')}
						<span className="visually-hidden"> ({tA11y('externalLink')})</span>
					</a>
					<span className={styles.sep} aria-hidden="true">
						·
					</span>
					<a href={site.authorUrl} target="_blank" rel="noopener noreferrer">
						{tFooter('creditAuthor')}
						<span className="visually-hidden"> ({tA11y('externalLink')})</span>
					</a>
					<span className={styles.sep} aria-hidden="true">
						·
					</span>
					<a href={site.sourceCode} target="_blank" rel="noopener noreferrer">
						{tFooter('creditSource')}
						<span className="visually-hidden"> ({tA11y('externalLink')})</span>
					</a>
				</p>
			</div>
		</footer>
	);
}
