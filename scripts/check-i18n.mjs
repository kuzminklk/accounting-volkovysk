#!/usr/bin/env node
/**
 * Verifies that every message key in ru.json exists identically in be.json
 * and en.json, with matching array lengths, ICU placeholders, and non-empty
 * strings. Run with `pnpm check:i18n`.
 */
import {readFile} from 'node:fs/promises';
import path from 'node:path';

const locales = ['ru', 'be', 'en'];
const messagesRoot = path.join(process.cwd(), 'messages');

const extractPlaceholders = (text) => {
	const matches = text.match(/\{[a-zA-Z0-9_]+\}/g) ?? [];
	return [...new Set(matches)].sort();
};

const walk = (value, prefix = '') => {
	if (Array.isArray(value)) {
		return [
			[`${prefix}.__len__`, value.length],
			...value.flatMap((item, idx) => walk(item, `${prefix}[${idx}]`)),
		];
	}
	if (value && typeof value === 'object') {
		return Object.entries(value).flatMap(([key, child]) =>
			walk(child, prefix ? `${prefix}.${key}` : key),
		);
	}
	return [[prefix, value]];
};

const catalogues = Object.fromEntries(
	await Promise.all(
		locales.map(async (locale) => {
			const raw = await readFile(path.join(messagesRoot, `${locale}.json`), 'utf8');
			return [locale, JSON.parse(raw)];
		}),
	),
);

const sourceEntries = walk(catalogues.ru);
const sourceMap = new Map(sourceEntries);
const problems = [];

for (const [key, val] of sourceEntries) {
	if (typeof val === 'string' && val.trim().length === 0) {
		problems.push(`empty ru: ${key}`);
	}
}

for (const locale of locales) {
	if (locale === 'ru') continue;
	const entries = walk(catalogues[locale]);
	const localeMap = new Map(entries);

	for (const [key, srcVal] of sourceMap) {
		if (!localeMap.has(key)) {
			problems.push(`missing ${locale}: ${key}`);
			continue;
		}
		const locVal = localeMap.get(key);
		if (key.endsWith('.__len__') && srcVal !== locVal) {
			problems.push(`array length mismatch ${locale}: ${key} (${locVal} !== ${srcVal})`);
		}
		if (typeof srcVal === 'string' && typeof locVal === 'string') {
			if (locVal.trim().length === 0) {
				problems.push(`empty ${locale}: ${key}`);
			}
			const srcPlaceholders = extractPlaceholders(srcVal);
			const locPlaceholders = extractPlaceholders(locVal);
			if (srcPlaceholders.join(',') !== locPlaceholders.join(',')) {
				problems.push(
					`placeholder mismatch ${locale}: ${key} (${locPlaceholders.join(',')} !== ${srcPlaceholders.join(',')})`,
				);
			}
		}
	}

	for (const key of localeMap.keys()) {
		if (!sourceMap.has(key)) {
			problems.push(`extra ${locale}: ${key}`);
		}
	}
}

if (problems.length) {
	console.error(`i18n check failed with ${problems.length} problem(s):`);
	for (const problem of problems) console.error(`  - ${problem}`);
	process.exit(1);
}

const leafCount = sourceEntries.filter(([k]) => !k.endsWith('.__len__')).length;
console.log(`i18n check passed: ${leafCount} leaf entries across ${locales.length} locales.`);
