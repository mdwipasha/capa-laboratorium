import type { APIRoute } from 'astro';

import { getProjectSitemapEntries } from '../lib/db/projects';

function escapeXml(value: string) {
	return value.replace(/[<>&'"]/g, (character) => {
		const entities: Record<string, string> = {
			'<': '&lt;',
			'>': '&gt;',
			'&': '&amp;',
			"'": '&apos;',
			'"': '&quot;',
		};

		return entities[character];
	});
}

function sitemapUrl(loc: string, lastmod?: string) {
	return [
		`<url><loc>${escapeXml(loc)}</loc>`,
		lastmod ? `<lastmod>${lastmod}</lastmod>` : '',
		'</url>',
	]
		.filter(Boolean)
		.join('');
}

export const GET: APIRoute = async ({ url }) => {
	const projectEntries = await getProjectSitemapEntries();
	const baseUrl = url.origin;
	const staticEntries = ['/', '/projects', '/about'].map((path) =>
		sitemapUrl(new URL(path, baseUrl).href),
	);
	const projectUrls = projectEntries.map((project) => {
		const lastmod = Number.isFinite(Date.parse(project.updated_at))
			? new Date(project.updated_at).toISOString().slice(0, 10)
			: undefined;

		return sitemapUrl(
			new URL(`/projects/${encodeURIComponent(project.slug)}`, baseUrl).href,
			lastmod,
		);
	});
	const body = `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${[...staticEntries, ...projectUrls].join('')}</urlset>`;

	return new Response(body, {
		headers: {
			'Content-Type': 'application/xml; charset=utf-8',
			'Cache-Control':
				'public, max-age=0, s-maxage=3600, stale-while-revalidate=86400',
		},
	});
};
