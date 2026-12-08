'use client';

import {useEffect, useRef, useState, type ReactNode} from 'react';
import styles from './Reveal.module.css';

interface RevealProps {
	children: ReactNode;
	delayMs?: number;
	className?: string;
}

export default function Reveal({children, delayMs = 0, className = ''}: RevealProps) {
	const ref = useRef<HTMLDivElement>(null);
	const [visible, setVisible] = useState(false);

	useEffect(() => {
		const el = ref.current;
		if (!el) return;

		if (
			typeof IntersectionObserver === 'undefined' ||
			window.matchMedia('(prefers-reduced-motion: reduce)').matches
		) {
			// eslint-disable-next-line react-hooks/set-state-in-effect
			setVisible(true);
			return;
		}

		const observer = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) {
					if (entry.isIntersecting) {
						setVisible(true);
						observer.unobserve(entry.target);
					}
				}
			},
			{rootMargin: '0px 0px -8% 0px', threshold: 0.05},
		);

		observer.observe(el);
		return () => observer.disconnect();
	}, []);

	return (
		<div
			ref={ref}
			className={`${styles.reveal} ${visible ? styles.visible : ''} ${className}`}
			style={delayMs ? {transitionDelay: `${delayMs}ms`} : undefined}
		>
			{children}
		</div>
	);
}
