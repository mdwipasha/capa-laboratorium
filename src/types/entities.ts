import type { Tables } from './database';

export type Project = Tables<'projects'>;
export type ProjectLink = Tables<'project_links'>;
export type ProjectMedia = Tables<'project_media'>;
export type Technology = Tables<'technologies'>;
export type ProjectTechnology = Tables<'project_technologies'>;
export type CurrentlyEntry = Tables<'currently_entries'>;
export type AboutContent = Tables<'about_content'>;
export type AboutLink = Tables<'about_links'>;

export type ProjectWithRelations = Project & {
	links: ProjectLink[];
	media: ProjectMedia[];
	technologies: Technology[];
};
