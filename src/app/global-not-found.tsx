import type {Metadata} from 'next';
import Link from 'next/link';
import {fontVariables} from '@/lib/fonts';
import BrandMark from '@/components/ui/BrandMark';
import {ThemeScript} from '@/components/theme/ThemeScript';
import ThemeSwitcher from '@/components/theme/ThemeSwitcher';
import './globals.css';

export const metadata: Metadata = {
	title: '404 — Бухгалтерские услуги · Волковыск',
	robots: {index: false, follow: false},
};

const copy = {
	ru: {
		title: 'Страница не найдена',
		text: 'Возможно, ссылка устарела или введена с опечаткой. Вернитесь на главную страницу практики.',
		home: 'На главную',
	},
	be: {
		title: 'Старонка не знойдзена',
		text: 'Магчыма, спасылка састарэла або ўведзена з памылкай. Вярніцеся на галоўную старонку практыкі.',
		home: 'На галоўную',
	},
	en: {
		title: 'Page not found',
		text: 'That address may have moved or been mistyped. Return to the main accounting practice page.',
		home: 'Back home',
	},
} as const;

const locales = [
	{code: 'ru', label: 'Русский'},
	{code: 'be', label: 'Беларуская'},
	{code: 'en', label: 'English'},
] as const;

export default function GlobalNotFound() {
	return (
		<html lang="ru" className={fontVariables} suppressHydrationWarning>
			<head>
				<ThemeScript />
			</head>
			<body>
				<main id="main">
					<div className="container" style={{paddingBlock: 'var(--section-y)'}}>
						<div
							style={{
								display: 'flex',
								alignItems: 'center',
								justifyContent: 'space-between',
								gap: '1rem',
								marginBottom: '2.5rem',
							}}
						>
							<Link href="/ru" aria-label="Бухгалтерские услуги · Волковыск">
								<BrandMark line1="БУХГАЛТЕРСКИЕ" line2="УСЛУГИ" city="Волковыск · Беларусь" />
							</Link>
							<ThemeSwitcher
								toDarkLabel="Включить тёмную тему"
								toLightLabel="Включить светлую тему"
							/>
						</div>

						<p className="kicker">404</p>
						<h1
							className="display"
							style={{fontSize: 'var(--text-h1)', marginTop: '0.75rem', marginBottom: '2rem'}}
						>
							{copy.ru.title}
						</h1>

						<div
							style={{
								display: 'grid',
								gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
								gap: '1.5rem',
								paddingBlock: '2rem',
								borderTop: '2px solid var(--border-strong)',
								borderBottom: '2px solid var(--border-strong)',
							}}
						>
							{locales.map((loc) => (
								<div
									key={loc.code}
									style={{display: 'flex', flexDirection: 'column', gap: '0.7rem'}}
								>
									<p className="mono" style={{fontSize: '0.75rem', fontWeight: 700}}>
										{loc.label}
									</p>
									<h2 className="display" style={{fontSize: '1.45rem'}}>
										{copy[loc.code].title}
									</h2>
									<p style={{color: 'var(--fg-muted)', fontSize: 'var(--text-small)'}}>
										{copy[loc.code].text}
									</p>
									<div style={{marginTop: '0.35rem'}}>
										<Link href={`/${loc.code}`} className="btn btn--yellow">
											{copy[loc.code].home}
										</Link>
									</div>
								</div>
							))}
						</div>
					</div>
				</main>
			</body>
		</html>
	);
}
