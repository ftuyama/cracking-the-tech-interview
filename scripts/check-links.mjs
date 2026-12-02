#!/usr/bin/env node
// Check every internal link in the built site.
// Usage: node scripts/check-links.mjs
import { readdir, readFile, stat } from 'node:fs/promises';
import { join, extname } from 'node:path';

const BASE = '/cracking-the-tech-interview';
const DIST = new URL('../dist/', import.meta.url).pathname;

async function walk(dir) {
	const entries = await readdir(dir, { withFileTypes: true });
	const files = [];
	for (const entry of entries) {
		const full = join(dir, entry.name);
		if (entry.isDirectory()) files.push(...(await walk(full)));
		else files.push(full);
	}
	return files;
}

const exists = async (path) => {
	try {
		await stat(path);
		return true;
	} catch {
		return false;
	}
};

const files = await walk(DIST);
const htmlFiles = files.filter((f) => extname(f) === '.html');
const broken = [];

for (const file of htmlFiles) {
	const html = await readFile(file, 'utf8');
	const links = [...html.matchAll(/(?:href|src)="([^"]+)"/g)].map((m) => m[1]);

	for (const link of links) {
		if (!link.startsWith(BASE)) continue;
		if (link.startsWith('//')) continue;

		const clean = link.split('#')[0].split('?')[0];
		if (!clean) continue;

		const relative = clean.slice(BASE.length).replace(/^\/+/, '');
		const candidates = [
			join(DIST, relative),
			join(DIST, relative, 'index.html'),
			join(DIST, `${relative}.html`),
		];

		let ok = false;
		for (const candidate of candidates) {
			if (await exists(candidate)) {
				ok = true;
				break;
			}
		}

		if (!ok) {
			broken.push({ page: file.replace(DIST, ''), link });
		}
	}
}

if (broken.length > 0) {
	console.error(`Found ${broken.length} broken internal link(s):\n`);
	const seen = new Set();
	for (const { page, link } of broken) {
		const key = `${page} -> ${link}`;
		if (seen.has(key)) continue;
		seen.add(key);
		console.error(`  ${page}  ->  ${link}`);
	}
	process.exit(1);
}

console.log(`Checked ${htmlFiles.length} pages. No broken internal links.`);
