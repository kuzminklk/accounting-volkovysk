import {describe, expect, it} from 'vitest';
import {locales} from '@/i18n/routing';
import {OFFICE_CONFIG, getOfficeInfo} from '@/content/office';
import {SERVICE_DEFINITIONS} from '@/content/services';
import {TAX_DEADLINES} from '@/content/calendar';
import {buildAccountingJsonLd} from '@/lib/jsonld';

describe('domain content contracts', () => {
	it('provides complete localized office info and Volkovysk coordinates', () => {
		expect(OFFICE_CONFIG.coordinates.lat).toBeCloseTo(53.1563, 3);
		expect(OFFICE_CONFIG.coordinates.lng).toBeCloseTo(24.4513, 3);

		for (const locale of locales) {
			const info = getOfficeInfo(locale);
			expect(info.brandTitle.length).toBeGreaterThan(3);
			expect(info.brandLines).toHaveLength(2);
			expect(info.city.length).toBeGreaterThan(3);
		}
	});

	it('exposes six unique accounting services with localized tags and positive BYN prices', () => {
		expect(SERVICE_DEFINITIONS).toHaveLength(6);
		const ids = new Set(SERVICE_DEFINITIONS.map((s) => s.id));
		expect(ids.size).toBe(6);

		for (const svc of SERVICE_DEFINITIONS) {
			expect(svc.priceFromByn).toBeGreaterThan(0);
			for (const locale of locales) {
				expect(svc.tags[locale].length).toBeGreaterThanOrEqual(2);
			}
		}
	});

	it('exposes ten Belarus tax deadlines with localized day badges', () => {
		expect(TAX_DEADLINES).toHaveLength(10);
		for (const item of TAX_DEADLINES) {
			expect(item.entities.length).toBeGreaterThan(0);
			for (const locale of locales) {
				expect(item.dayBadge[locale].trim().length).toBeGreaterThan(0);
			}
		}
	});

	it('builds valid AccountingService JSON-LD per locale', () => {
		for (const locale of locales) {
			const ld = buildAccountingJsonLd(locale);
			expect(ld['@type']).toBe('AccountingService');
			expect(ld.address.addressCountry).toBe('BY');
			expect(ld.url).toMatch(new RegExp(`/${locale}$`));
		}
	});
});
