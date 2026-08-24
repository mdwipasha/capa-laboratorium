const missingEnvironmentMessage = (name: string) =>
	`Missing required environment variable: ${name}`;

function getEnvVar(name: string): string | undefined {
	const metaEnv = import.meta.env as
		| Record<string, string | undefined>
		| undefined;
	if (metaEnv && metaEnv[name]) {
		return metaEnv[name];
	}

	const globalProc = (
		globalThis as unknown as {
			process?: { env?: Record<string, string | undefined> };
		}
	).process;

	return globalProc?.env?.[name];
}

export function getPublicSupabaseConfig() {
	const url = getEnvVar('PUBLIC_SUPABASE_URL');
	const anonKey = getEnvVar('PUBLIC_SUPABASE_ANON_KEY');

	if (!url) {
		throw new Error(missingEnvironmentMessage('PUBLIC_SUPABASE_URL'));
	}

	if (!anonKey) {
		throw new Error(missingEnvironmentMessage('PUBLIC_SUPABASE_ANON_KEY'));
	}

	return { url, anonKey };
}

export function getServiceRoleKey() {
	const serviceRoleKey = getEnvVar('SUPABASE_SERVICE_ROLE_KEY');

	if (!serviceRoleKey) {
		throw new Error(missingEnvironmentMessage('SUPABASE_SERVICE_ROLE_KEY'));
	}

	return serviceRoleKey;
}

export function getGitHubToken() {
	assertServerOnly();

	return getEnvVar('GITHUB_TOKEN') || null;
}

export function assertServerOnly() {
	if (typeof window !== 'undefined') {
		throw new Error('This Supabase client is server-only.');
	}
}
