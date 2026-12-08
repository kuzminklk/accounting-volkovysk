'use client';

import {useEffect, useState} from 'react';
import {Moon, Sun} from '@/components/ui/Icons';
import styles from './ThemeSwitcher.module.css';

type Theme = 'light' | 'dark';

interface ThemeSwitcherProps {
	toDarkLabel: string;
	toLightLabel: string;
}

export default function ThemeSwitcher({toDarkLabel, toLightLabel}: ThemeSwitcherProps) {
	const [theme, setTheme] = useState<Theme>('light');
	const [mounted, setMounted] = useState(false);

	useEffect(() => {
		const current = document.documentElement.getAttribute('data-theme');
		// eslint-disable-next-line react-hooks/set-state-in-effect
		setTheme(current === 'dark' ? 'dark' : 'light');
		setMounted(true);
	}, []);

	const toggle = () => {
		const next: Theme = theme === 'dark' ? 'light' : 'dark';
		setTheme(next);
		document.documentElement.setAttribute('data-theme', next);
		try {
			localStorage.setItem('av-theme', next);
		} catch {
			// Ignore storage errors in private contexts.
		}
	};

	const label = theme === 'dark' ? toLightLabel : toDarkLabel;

	return (
		<button
			type="button"
			className={styles.button}
			onClick={toggle}
			aria-label={label}
			title={label}
			aria-pressed={mounted ? theme === 'dark' : undefined}
		>
			{mounted && theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
		</button>
	);
}
