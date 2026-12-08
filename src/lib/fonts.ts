import {Golos_Text, JetBrains_Mono, Oswald} from 'next/font/google';

const display = Oswald({
	subsets: ['latin', 'cyrillic', 'cyrillic-ext'],
	weight: ['500', '600', '700'],
	variable: '--font-display',
	display: 'swap',
});

const body = Golos_Text({
	subsets: ['latin', 'cyrillic', 'cyrillic-ext'],
	weight: ['400', '500', '600', '700'],
	variable: '--font-body',
	display: 'swap',
});

const mono = JetBrains_Mono({
	subsets: ['latin', 'cyrillic', 'cyrillic-ext'],
	weight: ['400', '500', '600', '700'],
	variable: '--font-mono',
	display: 'swap',
});

export const fontVariables = `${display.variable} ${body.variable} ${mono.variable}`;
