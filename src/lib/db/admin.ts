import type { SupabaseClient } from '@supabase/supabase-js';

import type { Database } from '../../types/database';
import type {
	AboutContent,
	AboutLink,
	CurrentlyEntry,
	Project,
	ProjectLink,
	ProjectMedia,
	Technology,
} from '../../types/entities';

export type AdminDb = SupabaseClient<Database>;

export interface DashboardOverview {
	statusCounts: { status: Project['status']; count: number }[];
	recentProjects: Project[];
	recentCurrently: CurrentlyEntry[];
	about: AboutContent | null;
}

export async function getDashboardOverview(
	supabase: AdminDb,
): Promise<DashboardOverview> {
	const [projectsResult, currentlyResult, aboutResult] = await Promise.all([
		supabase
			.from('projects')
			.select('*')
			.order('updated_at', { ascending: false }),
		supabase
			.from('currently_entries')
			.select('*')
			.order('updated_at', { ascending: false })
			.limit(5),
		supabase.from('about_content').select('*').eq('id', 1).maybeSingle(),
	]);

	if (projectsResult.error) throw projectsResult.error;
	if (currentlyResult.error) throw currentlyResult.error;
	if (aboutResult.error) throw aboutResult.error;

	const projects = (projectsResult.data ?? []) as Project[];
	const statusCounts = projects.reduce<DashboardOverview['statusCounts']>(
		(counts, project) => {
			const existing = counts.find((entry) => entry.status === project.status);

			if (existing) {
				existing.count += 1;
			} else {
				counts.push({ status: project.status, count: 1 });
			}

			return counts;
		},
		[],
	);

	return {
		statusCounts,
		recentProjects: projects.slice(0, 5),
		recentCurrently: (currentlyResult.data ?? []) as CurrentlyEntry[],
		about: aboutResult.data as AboutContent | null,
	};
}

export async function listAdminProjects(supabase: AdminDb) {
	const { data, error } = await supabase
		.from('projects')
		.select('*')
		.order('display_order', { ascending: true })
		.order('updated_at', { ascending: false });

	if (error) throw error;

	return (data ?? []) as Project[];
}

export async function getProjectEditorData(supabase: AdminDb, id: string) {
	const [
		projectResult,
		linksResult,
		mediaResult,
		technologiesResult,
		joinsResult,
	] = await Promise.all([
		supabase.from('projects').select('*').eq('id', id).single(),
		supabase
			.from('project_links')
			.select('*')
			.eq('project_id', id)
			.order('display_order', { ascending: true }),
		supabase
			.from('project_media')
			.select('*')
			.eq('project_id', id)
			.order('display_order', { ascending: true }),
		supabase
			.from('technologies')
			.select('*')
			.order('name', { ascending: true }),
		supabase.from('project_technologies').select('*').eq('project_id', id),
	]);

	if (projectResult.error) throw projectResult.error;
	if (linksResult.error) throw linksResult.error;
	if (mediaResult.error) throw mediaResult.error;
	if (technologiesResult.error) throw technologiesResult.error;
	if (joinsResult.error) throw joinsResult.error;

	return {
		project: projectResult.data as Project,
		links: (linksResult.data ?? []) as ProjectLink[],
		media: (mediaResult.data ?? []) as ProjectMedia[],
		technologies: (technologiesResult.data ?? []) as Technology[],
		projectTechnologyIds: new Set(
			(joinsResult.data ?? []).map((row) => row.technology_id),
		),
	};
}

export async function listTechnologies(supabase: AdminDb) {
	const { data, error } = await supabase
		.from('technologies')
		.select('*')
		.order('name', { ascending: true });

	if (error) throw error;

	return (data ?? []) as Technology[];
}

export async function listCurrentlyEntries(supabase: AdminDb) {
	const { data, error } = await supabase
		.from('currently_entries')
		.select('*')
		.order('display_order', { ascending: true })
		.order('updated_at', { ascending: false });

	if (error) throw error;

	return (data ?? []) as CurrentlyEntry[];
}

export async function getAdminAboutData(supabase: AdminDb) {
	const [contentResult, linksResult] = await Promise.all([
		supabase.from('about_content').select('*').eq('id', 1).maybeSingle(),
		supabase
			.from('about_links')
			.select('*')
			.order('display_order', { ascending: true }),
	]);

	if (contentResult.error) throw contentResult.error;
	if (linksResult.error) throw linksResult.error;

	return {
		content: contentResult.data as AboutContent | null,
		links: (linksResult.data ?? []) as AboutLink[],
	};
}
