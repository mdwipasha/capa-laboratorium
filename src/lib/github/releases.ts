import { getGitHubToken } from '../supabase/config';

const CACHE_TTL_MS = 10 * 60 * 1000;
const FAILURE_CACHE_TTL_MS = 60 * 1000;
const repositoryPattern = /^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/;

export interface GitHubReleaseAsset {
	id: number;
	name: string;
	downloadUrl: string;
	size: number;
	contentType: string | null;
	downloadCount: number;
}

export interface GitHubRelease {
	name: string;
	tagName: string;
	publishedAt: string | null;
	url: string;
	assets: GitHubReleaseAsset[];
}

interface CachedRelease {
	expiresAt: number;
	release: GitHubRelease | null;
}

interface GitHubReleaseResponse {
	name?: unknown;
	tag_name?: unknown;
	published_at?: unknown;
	html_url?: unknown;
	assets?: unknown;
}

interface GitHubReleaseAssetResponse {
	id?: unknown;
	name?: unknown;
	browser_download_url?: unknown;
	size?: unknown;
	content_type?: unknown;
	download_count?: unknown;
}

const releaseCache = new Map<string, CachedRelease>();
const inFlightRequests = new Map<string, Promise<GitHubRelease | null>>();

function asString(value: unknown) {
	return typeof value === 'string' ? value : null;
}

function asNumber(value: unknown) {
	return typeof value === 'number' && Number.isFinite(value) ? value : 0;
}

function asDate(value: unknown) {
	const date = asString(value);

	return date && Number.isFinite(Date.parse(date)) ? date : null;
}

function parseAsset(value: unknown): GitHubReleaseAsset | null {
	if (!value || typeof value !== 'object') {
		return null;
	}

	const asset = value as GitHubReleaseAssetResponse;
	const name = asString(asset.name);
	const downloadUrl = asString(asset.browser_download_url);

	if (!name || !downloadUrl) {
		return null;
	}

	return {
		id: asNumber(asset.id),
		name,
		downloadUrl,
		size: asNumber(asset.size),
		contentType: asString(asset.content_type),
		downloadCount: asNumber(asset.download_count),
	};
}

function parseRelease(value: unknown): GitHubRelease | null {
	if (!value || typeof value !== 'object') {
		return null;
	}

	const release = value as GitHubReleaseResponse;
	const tagName = asString(release.tag_name);
	const url = asString(release.html_url);

	if (!tagName || !url) {
		return null;
	}

	return {
		name: asString(release.name) || tagName,
		tagName,
		publishedAt: asDate(release.published_at),
		url,
		assets: Array.isArray(release.assets)
			? release.assets
					.map(parseAsset)
					.filter((asset): asset is GitHubReleaseAsset => Boolean(asset))
			: [],
	};
}

async function fetchLatestRelease(repository: string) {
	try {
		const token = getGitHubToken();
		const response = await fetch(
			`https://api.github.com/repos/${encodeURIComponent(repository.split('/')[0])}/${encodeURIComponent(repository.split('/')[1])}/releases/latest`,
			{
				headers: {
					Accept: 'application/vnd.github+json',
					'X-GitHub-Api-Version': '2022-11-28',
					...(token ? { Authorization: `Bearer ${token}` } : {}),
				},
			},
		);

		if (response.status === 404) {
			return { release: null, ttl: CACHE_TTL_MS };
		}

		if (!response.ok) {
			console.warn(
				`GitHub latest-release lookup failed for ${repository} (HTTP ${response.status}).`,
			);
			return { release: null, ttl: FAILURE_CACHE_TTL_MS };
		}

		const release = parseRelease(await response.json());
		return { release, ttl: release ? CACHE_TTL_MS : FAILURE_CACHE_TTL_MS };
	} catch {
		console.warn(`GitHub latest-release lookup failed for ${repository}.`);
		return { release: null, ttl: FAILURE_CACHE_TTL_MS };
	}
}

/**
 * Gets a repository's latest published release. Errors and malformed responses
 * intentionally resolve to null so an external outage cannot affect a project page.
 */
export async function getLatestGitHubRelease(repository: string) {
	if (!repositoryPattern.test(repository)) {
		return null;
	}

	const cacheKey = repository.toLowerCase();
	const cached = releaseCache.get(cacheKey);

	if (cached && cached.expiresAt > Date.now()) {
		return cached.release;
	}

	const pending = inFlightRequests.get(cacheKey);
	if (pending) {
		return pending;
	}

	const request = fetchLatestRelease(repository).then(({ release, ttl }) => {
		releaseCache.set(cacheKey, {
			release,
			expiresAt: Date.now() + ttl,
		});
		return release;
	});

	inFlightRequests.set(cacheKey, request);

	try {
		return await request;
	} finally {
		inFlightRequests.delete(cacheKey);
	}
}
