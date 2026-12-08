'use client';

import {useState} from 'react';
import {Plus} from '@/components/ui/Icons';
import styles from './FaqAccordion.module.css';

export interface FaqItem {
	q: string;
	a: string;
}

interface FaqAccordionProps {
	items: readonly FaqItem[];
}

export default function FaqAccordion({items}: FaqAccordionProps) {
	const [openIndex, setOpenIndex] = useState<number | null>(0);

	return (
		<div className={styles.list}>
			{items.map((item, idx) => {
				const isOpen = openIndex === idx;
				const panelId = `faq-panel-${idx}`;
				const buttonId = `faq-btn-${idx}`;

				return (
					<div key={item.q} className={`${styles.item} ${isOpen ? styles.open : ''}`}>
						<h3 className={styles.heading}>
							<button
								id={buttonId}
								type="button"
								className={styles.trigger}
								aria-expanded={isOpen}
								aria-controls={panelId}
								onClick={() => setOpenIndex(isOpen ? null : idx)}
							>
								<span className={`mono ${styles.num}`}>0{idx + 1}</span>
								<span className={styles.question}>{item.q}</span>
								<span className={styles.iconBox} aria-hidden="true">
									<Plus size={18} className={styles.plus} />
								</span>
							</button>
						</h3>
						<div
							id={panelId}
							role="region"
							aria-labelledby={buttonId}
							className={styles.panel}
							hidden={!isOpen}
						>
							<p className={styles.answer}>{item.a}</p>
						</div>
					</div>
				);
			})}
		</div>
	);
}
