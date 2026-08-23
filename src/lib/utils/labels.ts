import type {
	AboutLinkType,
	CurrentlyCategory,
	ProjectLinkType,
	ProjectStatus,
	ProjectType,
} from '../../types/database';

const typeLabels: Record<ProjectType, string> = {
	web: 'Web',
	desktop: 'Desktop',
	mobile: 'Mobile',
	game: 'Game',
	tool: 'Tool',
	experiment: 'Experiment',
	other: 'Other',
};

const statusLabels: Record<ProjectStatus, string> = {
	live: 'Live',
	building: 'Building',
	archived: 'Archived',
	experiment: 'Experiment',
	wip: 'WIP',
	abandoned: 'Abandoned',
};

const statusSymbols: Record<ProjectStatus, string> = {
	live: '●',
	building: '◐',
	archived: '○',
	experiment: '△',
	wip: '◒',
	abandoned: '×',
};

const linkLabels: Record<ProjectLinkType, string> = {
	production: 'Open Site',
	github: 'GitHub',
	demo: 'Demo',
	documentation: 'Docs',
	download: 'Download',
	android: 'Android',
	ios: 'iOS',
	other: 'Open Link',
};

const currentlyLabels: Record<CurrentlyCategory, string> = {
	building: 'Building',
	exploring: 'Exploring',
	learning: 'Learning',
	working: 'Working',
	listening: 'Listening',
	reading: 'Reading',
	experimenting: 'Experimenting',
	other: 'Now',
};

const aboutLinkLabels: Record<AboutLinkType, string> = {
	github: 'GitHub',
	linkedin: 'LinkedIn',
	twitter: 'Twitter',
	instagram: 'Instagram',
	website: 'Website',
	other: 'Link',
};

export function formatProjectType(type: ProjectType) {
	return typeLabels[type];
}

export function formatProjectStatus(status: ProjectStatus) {
	return `${statusSymbols[status]} ${statusLabels[status]}`;
}

export function formatLinkType(type: ProjectLinkType) {
	return linkLabels[type];
}

export function formatCurrentlyCategory(category: CurrentlyCategory) {
	return currentlyLabels[category];
}

export function formatAboutLinkType(type: AboutLinkType) {
	return aboutLinkLabels[type];
}

export function githubRepositoryUrl(repository: string) {
	return `https://github.com/${repository}`;
}
