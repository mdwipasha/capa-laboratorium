import { createServerSupabaseClient } from '../supabase/server';
import type { CurrentlyEntry } from '../../types/entities';

export async function getActiveCurrentlyEntries(limit?: number) {
	try {
		let query = createServerSupabaseClient()
			.from('currently_entries')
			.select('*')
			.eq('active', true)
			.order('display_order', { ascending: true })
			.order('created_at', { ascending: false });

		if (limit) {
			query = query.limit(limit);
		}

		const { data, error } = await query;

		if (error) {
			throw error;
		}

		return (data ?? []) as CurrentlyEntry[];
	} catch (error) {
		console.error('Currently entries could not be loaded.', error);
		return [];
	}
}
