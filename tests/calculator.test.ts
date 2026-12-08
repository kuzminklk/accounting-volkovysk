import {describe, expect, it} from 'vitest';
import {
	MAX_EMPLOYEES,
	buildConsultationBrief,
	calculateAccountingEstimate,
	formatByn,
} from '@/lib/calculator';

describe('calculateAccountingEstimate', () => {
	it('returns flat base rate for zero reporting regardless of docs or staff', () => {
		const res = calculateAccountingEstimate({
			entity: 'zero',
			documents: '150plus',
			employees: 12,
			addons: ['vat', 'ved', 'hr'],
		});

		expect(res.baseByn).toBe(110);
		expect(res.documentsByn).toBe(0);
		expect(res.employeesByn).toBe(0);
		expect(res.monthlyAddonsByn).toBe(0);
		expect(res.oneTimeRestorationByn).toBe(0);
		expect(res.monthlyMinByn).toBe(110);
		expect(res.monthlyMaxByn).toBe(130);
	});

	it('allows one-time restoration even on zero reporting', () => {
		const res = calculateAccountingEstimate({
			entity: 'zero',
			documents: 'up20',
			employees: 0,
			addons: ['restoration'],
		});

		expect(res.oneTimeRestorationByn).toBe(290);
		expect(res.monthlyMinByn).toBe(110);
	});

	it('calculates USN retainer with documents, staff, and addons', () => {
		const res = calculateAccountingEstimate({
			entity: 'usn',
			documents: '21to60',
			employees: 5,
			addons: ['hr'],
		});

		expect(res.baseByn).toBe(340);
		expect(res.documentsByn).toBe(90);
		expect(res.employeesByn).toBe(140);
		expect(res.monthlyAddonsByn).toBe(85);
		expect(res.monthlyMinByn).toBe(660);
		expect(res.monthlyMaxByn).toBeGreaterThan(res.monthlyMinByn);
	});

	it('clamps negative and excessive employee counts cleanly', () => {
		const low = calculateAccountingEstimate({
			entity: 'ip',
			documents: 'up20',
			employees: -4,
			addons: [],
		});
		const high = calculateAccountingEstimate({
			entity: 'ip',
			documents: 'up20',
			employees: MAX_EMPLOYEES + 99,
			addons: [],
		});

		expect(low.employeesByn).toBe(0);
		expect(high.employeesByn).toBe(MAX_EMPLOYEES * 28);
	});
});

describe('formatByn & buildConsultationBrief', () => {
	it('formats amounts with BYN suffix across locales', () => {
		expect(formatByn(340, 'ru')).toContain('340');
		expect(formatByn(340, 'ru')).toContain('BYN');
		expect(formatByn(1250, 'en')).toBe('1,250 BYN');
	});

	it('builds localized briefs with optional estimate and notes', () => {
		const briefBe = buildConsultationBrief({
			locale: 'be',
			entityLabel: 'ТАА / ПУП (ССП)',
			serviceLabel: 'Комплекснае вядзенне бухгалтэрыі',
			estimateSummary: '430 BYN — 490 BYN / мес',
			name: 'Аляксей',
			contact: '+375 29 111 22 33',
			notes: 'Рознічны гандаль у Ваўкавыску',
		});

		expect(briefBe).toContain('Заяўка на бухгалтарскую кансультацыю (Ваўкавыск)');
		expect(briefBe).toContain('Арыенцір па калькулятары: 430 BYN — 490 BYN / мес');
		expect(briefBe).toContain('Аляксей');
	});
});
