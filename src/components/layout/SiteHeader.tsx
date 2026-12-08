'use client';

import {useEffect, useState} from 'react';
import {Link, usePathname} from '@/i18n/navigation';
import BrandMark from '@/components/ui/BrandMark';
import LocaleSwitcher from '@/components/ui/LocaleSwitcher';
import ThemeSwitcher from '@/components/theme/ThemeSwitcher';
import {ArrowRight, Close, Menu} from '@/components/ui/Icons';
import styles from './SiteHeader.module.css';

interface NavItem {
	href: '/' | '/services' | '/pricing' | '/calendar' | '/about' | '/contacts';
	label: string;
}

interface SiteHeaderProps {
	brandLine1: string;
	brandLine2: string;
	brandCity: string;
	brandAria: string;
	navItems: readonly NavItem[];
	ctaLabel: string;
	mainNavAria: string;
	localeAria: string;
	openMenuAria: string;
	closeMenuAria: string;
	toDarkLabel: string;
	toLightLabel: string;
}

export default function SiteHeader({
	brandLine1,
	brandLine2,
	brandCity,
	brandAria,
	navItems,
	ctaLabel,
	mainNavAria,
	localeAria,
	openMenuAria,
	closeMenuAria,
	toDarkLabel,
	toLightLabel,
}: SiteHeaderProps) {
	const pathname = usePathname();
	const [menuOpen, setMenuOpen] = useState(false);

	useEffect(() => {
		const onKeyDown = (event: KeyboardEvent) => {
			if (event.key === 'Escape') setMenuOpen(false);
		};
		if (menuOpen) {
			window.addEventListener('keydown', onKeyDown);
			document.body.style.overflow = 'hidden';
		} else {
			document.body.style.overflow = '';
		}
		return () => {
			window.removeEventListener('keydown', onKeyDown);
			document.body.style.overflow = '';
		};
	}, [menuOpen]);

	const isActive = (href: string) => {
		if (href === '/') return pathname === '/';
		return pathname === href || pathname.startsWith(`${href}/`);
	};

	return (
		<header className={styles.header}>
			<div className={`container ${styles.inner}`}>
				<Link
					href="/"
					className={styles.brandLink}
					aria-label={brandAria}
					onClick={() => setMenuOpen(false)}
				>
					<BrandMark line1={brandLine1} line2={brandLine2} city={brandCity} />
				</Link>

				<nav className={styles.nav} aria-label={mainNavAria}>
					{navItems.map((item) => (
						<Link
							key={item.href}
							href={item.href}
							className={`${styles.navLink} ${isActive(item.href) ? styles.navActive : ''}`}
							aria-current={isActive(item.href) ? 'page' : undefined}
						>
							{item.label}
						</Link>
					))}
				</nav>

				<div className={styles.actions}>
					<div className={styles.desktopControls}>
						<LocaleSwitcher ariaLabel={localeAria} />
						<ThemeSwitcher toDarkLabel={toDarkLabel} toLightLabel={toLightLabel} />
						<Link href="/contacts" className={`btn btn--yellow ${styles.ctaBtn}`}>
							<span>{ctaLabel}</span>
							<ArrowRight size={16} />
						</Link>
					</div>

					<div className={styles.mobileControls}>
						<ThemeSwitcher toDarkLabel={toDarkLabel} toLightLabel={toLightLabel} />
						<button
							type="button"
							className={styles.menuBtn}
							onClick={() => setMenuOpen((prev) => !prev)}
							aria-expanded={menuOpen}
							aria-controls="mobile-nav-drawer"
							aria-label={menuOpen ? closeMenuAria : openMenuAria}
						>
							{menuOpen ? <Close size={20} /> : <Menu size={20} />}
						</button>
					</div>
				</div>
			</div>

			{menuOpen ? (
				<div id="mobile-nav-drawer" className={styles.drawer}>
					<div className={`container ${styles.drawerInner}`}>
						<nav className={styles.drawerNav} aria-label={mainNavAria}>
							{navItems.map((item) => (
								<Link
									key={item.href}
									href={item.href}
									className={`${styles.drawerLink} ${isActive(item.href) ? styles.drawerActive : ''}`}
									onClick={() => setMenuOpen(false)}
								>
									<span>{item.label}</span>
									<ArrowRight size={18} />
								</Link>
							))}
						</nav>

						<div className={styles.drawerFooter}>
							<LocaleSwitcher ariaLabel={localeAria} />
							<Link href="/contacts" className="btn btn--yellow" onClick={() => setMenuOpen(false)}>
								<span>{ctaLabel}</span>
								<ArrowRight size={16} />
							</Link>
						</div>
					</div>
				</div>
			) : null}
		</header>
	);
}
