import { createServerSupabaseClient } from '../supabase/server';
import type { AboutContent, AboutLink } from '../../types/entities';

export interface AboutData {
	content: AboutContent | null;
	links: AboutLink[];
}

export async function getAboutData(): Promise<AboutData> {
	try {
		const supabase = createServerSupabaseClient();
		const [
			{ data: content, error: contentError },
			{ data: links, error: linksError },
		] = await Promise.all([
			supabase.from('about_content').select('*').eq('id', 1).maybeSingle(),
			supabase
				.from('about_links')
				.select('*')
				.eq('active', true)
				.order('display_order', { ascending: true }),
		]);

		if (contentError) {
			throw contentError;
		}

		if (linksError) {
			throw linksError;
		}

		return {
			content: content as AboutContent | null,
			links: (links ?? []) as AboutLink[],
		};
	} catch (error) {
		console.error('About content could not be loaded.', error);
		return { content: null, links: [] };
	}
}
