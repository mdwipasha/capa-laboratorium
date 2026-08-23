import type { User } from '@supabase/supabase-js';

type AdminAppMetadata = {
	admin?: boolean;
};

export function isAdminUser(user: User | null): user is User {
	if (!user) {
		return false;
	}

	return (user.app_metadata as AdminAppMetadata).admin === true;
}
