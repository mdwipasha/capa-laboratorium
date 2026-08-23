import type { AstroCookies } from 'astro';
import type { User } from '@supabase/supabase-js';

import { isAdminUser } from '../supabase/auth';
import {
	createServerSupabaseClient,
	createServiceRoleSupabaseClient,
} from '../supabase/server';

const ACCESS_COOKIE = 'capa_admin_access_token';
const REFRESH_COOKIE = 'capa_admin_refresh_token';

const cookieOptions = {
	httpOnly: true,
	secure: import.meta.env.PROD,
	sameSite: 'strict' as const,
	path: '/',
};

export interface AdminSession {
	user: User;
	accessToken: string;
}

export function clearAdminSession(cookies: AstroCookies) {
	cookies.delete(ACCESS_COOKIE, { path: '/' });
	cookies.delete(REFRESH_COOKIE, { path: '/' });
}

export async function signInAdmin(
	cookies: AstroCookies,
	email: string,
	password: string,
) {
	const supabase = createServerSupabaseClient();
	const { data, error } = await supabase.auth.signInWithPassword({
		email,
		password,
	});

	if (error || !data.session || !isAdminUser(data.user)) {
		clearAdminSession(cookies);
		return {
			ok: false,
			message: 'Login failed, or this account is not authorized for admin.',
		};
	}

	cookies.set(ACCESS_COOKIE, data.session.access_token, {
		...cookieOptions,
		maxAge: data.session.expires_in,
	});
	cookies.set(REFRESH_COOKIE, data.session.refresh_token, {
		...cookieOptions,
		maxAge: 60 * 60 * 24 * 30,
	});

	return { ok: true, message: 'Logged in.' };
}

export async function getAdminSession(
	cookies: AstroCookies,
): Promise<AdminSession | null> {
	const accessToken = cookies.get(ACCESS_COOKIE)?.value;

	if (!accessToken) {
		return null;
	}

	const supabase = createServerSupabaseClient(accessToken);
	const { data, error } = await supabase.auth.getUser();

	if (error || !isAdminUser(data.user)) {
		clearAdminSession(cookies);
		return null;
	}

	return {
		user: data.user,
		accessToken,
	};
}

export async function getAdminDb(cookies: AstroCookies) {
	const session = await getAdminSession(cookies);

	if (!session) {
		return null;
	}

	return {
		session,
		supabase: createServiceRoleSupabaseClient(),
	};
}
