const missingEnvironmentMessage = (name: string) =>
	`Missing required environment variable: ${name}`;

export function getPublicSupabaseConfig() {
	const url = import.meta.env.PUBLIC_SUPABASE_URL;
	const anonKey = import.meta.env.PUBLIC_SUPABASE_ANON_KEY;

	if (!url) {
		throw new Error(missingEnvironmentMessage('PUBLIC_SUPABASE_URL'));
	}

	if (!anonKey) {
		throw new Error(missingEnvironmentMessage('PUBLIC_SUPABASE_ANON_KEY'));
	}

	return { url, anonKey };
}

export function getServiceRoleKey() {
	const serviceRoleKey = import.meta.env.SUPABASE_SERVICE_ROLE_KEY;

	if (!serviceRoleKey) {
		throw new Error(missingEnvironmentMessage('SUPABASE_SERVICE_ROLE_KEY'));
	}

	return serviceRoleKey;
}

export function assertServerOnly() {
	if (typeof window !== 'undefined') {
		throw new Error('This Supabase client is server-only.');
	}
}
