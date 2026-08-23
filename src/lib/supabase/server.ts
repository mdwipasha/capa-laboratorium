import { createClient } from '@supabase/supabase-js';

import {
	assertServerOnly,
	getPublicSupabaseConfig,
	getServiceRoleKey,
} from './config';
import type { Database } from '../../types/database';

export function createServerSupabaseClient(accessToken?: string) {
	assertServerOnly();

	const { url, anonKey } = getPublicSupabaseConfig();

	return createClient<Database>(url, anonKey, {
		auth: {
			autoRefreshToken: false,
			persistSession: false,
		},
		global: accessToken
			? {
					headers: {
						Authorization: `Bearer ${accessToken}`,
					},
				}
			: undefined,
	});
}

export function createServiceRoleSupabaseClient() {
	assertServerOnly();

	const { url } = getPublicSupabaseConfig();

	return createClient<Database>(url, getServiceRoleKey(), {
		auth: {
			autoRefreshToken: false,
			persistSession: false,
		},
	});
}
