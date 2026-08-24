import { createServerSupabaseClient } from '../supabase/server';
import type {
	Project,
	ProjectLink,
	ProjectMedia,
	ProjectTechnology,
	ProjectWithRelations,
	Technology,
} from '../../types/entities';
import type { ProjectStatus, ProjectType } from '../../types/database';

export type ProjectSort = 'featured' | 'newest' | 'oldest' | 'title';

export interface ProjectFilters {
	type?: ProjectType;
	status?: ProjectStatus;
	year?: number;
	search?: string;
	sort?: ProjectSort;
}

export interface ProjectSitemapEntry {
	slug: string;
	updated_at: string;
}

interface ProjectTechnologyRow extends ProjectTechnology {
	technologies: Technology | null;
}

type ProjectRowWithRelations = Project & {
	project_links: ProjectLink[] | null;
	project_media: ProjectMedia[] | null;
	project_technologies: ProjectTechnologyRow[] | null;
};

const projectSelect = `
	*,
	project_links (*),
	project_media (*),
	project_technologies (
		project_id,
		technology_id,
		created_at,
		technologies (*)
	)
`;

function toProjectWithRelations(
	project: ProjectRowWithRelations,
): ProjectWithRelations {
	return {
		...project,
		links: [...(project.project_links ?? [])].sort(
			(a, b) => a.display_order - b.display_order,
		),
		media: [...(project.project_media ?? [])].sort(
			(a, b) => a.display_order - b.display_order,
		),
		technologies: (project.project_technologies ?? [])
			.map((row) => row.technologies)
			.filter((technology): technology is Technology => Boolean(technology))
			.sort((a, b) => a.name.localeCompare(b.name)),
	};
}

function matchesProjectSearch(project: ProjectWithRelations, search: string) {
	const normalizedSearch = search.toLowerCase();
	const searchableText = [
		project.title,
		project.description,
		project.content,
		...project.technologies.map((technology) => technology.name),
	]
		.filter(Boolean)
		.join(' ')
		.toLowerCase();

	return searchableText.includes(normalizedSearch);
}

function isProjectType(value: string | undefined): value is ProjectType {
	return (
		value === 'web' ||
		value === 'desktop' ||
		value === 'mobile' ||
		value === 'game' ||
		value === 'tool' ||
		value === 'experiment' ||
		value === 'other'
	);
}

function isProjectStatus(value: string | undefined): value is ProjectStatus {
	return (
		value === 'live' ||
		value === 'building' ||
		value === 'archived' ||
		value === 'experiment' ||
		value === 'wip' ||
		value === 'abandoned'
	);
}

function isProjectSort(value: string | undefined): value is ProjectSort {
	return (
		value === 'featured' ||
		value === 'newest' ||
		value === 'oldest' ||
		value === 'title'
	);
}

export function parseProjectFilters(
	searchParams: URLSearchParams,
): ProjectFilters {
	const yearValue = searchParams.get('year') ?? undefined;
	const parsedYear = yearValue ? Number.parseInt(yearValue, 10) : undefined;

	return {
		type: isProjectType(searchParams.get('type') ?? undefined)
			? (searchParams.get('type') as ProjectType)
			: undefined,
		status: isProjectStatus(searchParams.get('status') ?? undefined)
			? (searchParams.get('status') as ProjectStatus)
			: undefined,
		year: Number.isFinite(parsedYear) ? parsedYear : undefined,
		search: searchParams.get('q')?.trim() || undefined,
		sort: isProjectSort(searchParams.get('sort') ?? undefined)
			? (searchParams.get('sort') as ProjectSort)
			: 'featured',
	};
}

export async function getProjects(filters: ProjectFilters = {}) {
	try {
		const supabase = createServerSupabaseClient();
		let query = supabase.from('projects').select(projectSelect);

		if (filters.type) {
			query = query.eq('type', filters.type);
		}

		if (filters.status) {
			query = query.eq('status', filters.status);
		}

		if (filters.year) {
			query = query.eq('year', filters.year);
		}

		switch (filters.sort ?? 'featured') {
			case 'newest':
				query = query
					.order('year', { ascending: false })
					.order('created_at', { ascending: false });
				break;
			case 'oldest':
				query = query
					.order('year', { ascending: true })
					.order('created_at', { ascending: true });
				break;
			case 'title':
				query = query.order('title', { ascending: true });
				break;
			case 'featured':
			default:
				query = query
					.order('featured', { ascending: false })
					.order('display_order', { ascending: true })
					.order('year', { ascending: false });
				break;
		}

		const { data, error } = await query;

		if (error) {
			throw error;
		}

		const projects = ((data ?? []) as unknown as ProjectRowWithRelations[]).map(
			toProjectWithRelations,
		);

		if (filters.search) {
			return projects.filter((project) =>
				matchesProjectSearch(project, filters.search ?? ''),
			);
		}

		return projects;
	} catch (error) {
		console.error('Project archive could not be loaded.', error);
		return [];
	}
}

export async function getFeaturedProjects(limit = 3) {
	const projects = await getProjects({ sort: 'featured' });

	return projects.filter((project) => project.featured).slice(0, limit);
}

export async function getArchivePreview(limit = 5) {
	const projects = await getProjects({ sort: 'featured' });

	return projects.slice(0, limit);
}

export async function getProjectYears() {
	const projects = await getProjects({ sort: 'newest' });
	const years = projects
		.map((project) => project.year)
		.filter((year): year is number => typeof year === 'number');

	return Array.from(new Set(years)).sort((a, b) => b - a);
}

export async function getProjectBySlug(slug: string) {
	try {
		const supabase = createServerSupabaseClient();
		const { data, error } = await supabase
			.from('projects')
			.select(projectSelect)
			.eq('slug', slug)
			.single();

		if (error) {
			throw error;
		}

		return toProjectWithRelations(data as unknown as ProjectRowWithRelations);
	} catch (error) {
		console.error(`Project could not be loaded for slug: ${slug}`, error);
		return null;
	}
}

export async function getProjectSitemapEntries(): Promise<
	ProjectSitemapEntry[]
> {
	try {
		const supabase = createServerSupabaseClient();
		const { data, error } = await supabase
			.from('projects')
			.select('slug, updated_at')
			.order('updated_at', { ascending: false });

		if (error) {
			throw error;
		}

		return (data ?? []) as ProjectSitemapEntry[];
	} catch (error) {
		console.error('Project sitemap entries could not be loaded.', error);
		return [];
	}
}
