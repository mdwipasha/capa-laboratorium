import type {
	AboutLinkType,
	CurrentlyCategory,
	ProjectLinkType,
	ProjectMediaType,
	ProjectStatus,
	ProjectType,
} from '../../types/database';

const projectTypes: ProjectType[] = [
	'web',
	'desktop',
	'mobile',
	'game',
	'tool',
	'experiment',
	'other',
];
const projectStatuses: ProjectStatus[] = [
	'live',
	'building',
	'archived',
	'experiment',
	'wip',
	'abandoned',
];
const projectLinkTypes: ProjectLinkType[] = [
	'production',
	'github',
	'demo',
	'documentation',
	'download',
	'android',
	'ios',
	'other',
];
const projectMediaTypes: ProjectMediaType[] = ['image', 'video'];
const currentlyCategories: CurrentlyCategory[] = [
	'building',
	'exploring',
	'learning',
	'working',
	'listening',
	'reading',
	'experimenting',
	'other',
];
const aboutLinkTypes: AboutLinkType[] = [
	'github',
	'linkedin',
	'twitter',
	'instagram',
	'website',
	'other',
];

export class FormError extends Error {}

export function textField(formData: FormData, name: string, label: string) {
	const value = String(formData.get(name) ?? '').trim();

	if (!value) {
		throw new FormError(`${label} is required.`);
	}

	return value;
}

export function optionalTextField(formData: FormData, name: string) {
	const value = String(formData.get(name) ?? '').trim();

	return value || null;
}

export function integerField(formData: FormData, name: string, fallback = 0) {
	const value = String(formData.get(name) ?? '').trim();

	if (!value) {
		return fallback;
	}

	const parsed = Number(value);

	if (!Number.isInteger(parsed)) {
		throw new FormError(`${name} must be a valid number.`);
	}

	return parsed;
}

export function optionalYearField(formData: FormData) {
	const value = String(formData.get('year') ?? '').trim();

	if (!value) {
		return null;
	}

	const parsed = Number(value);

	if (!Number.isInteger(parsed) || parsed < 1900 || parsed > 3000) {
		throw new FormError('Year must be between 1900 and 3000.');
	}

	return parsed;
}

export function booleanField(formData: FormData, name: string) {
	return formData.get(name) === 'on';
}

function enumField<T extends string>(
	formData: FormData,
	name: string,
	values: readonly T[],
	label: string,
) {
	const value = String(formData.get(name) ?? '');

	if (!values.includes(value as T)) {
		throw new FormError(`${label} is invalid.`);
	}

	return value as T;
}

export function projectTypeField(formData: FormData) {
	return enumField(formData, 'type', projectTypes, 'Project type');
}

export function projectStatusField(formData: FormData) {
	return enumField(formData, 'status', projectStatuses, 'Project status');
}

export function projectLinkTypeField(formData: FormData) {
	return enumField(formData, 'type', projectLinkTypes, 'Link type');
}

export function projectMediaTypeField(formData: FormData) {
	return enumField(formData, 'type', projectMediaTypes, 'Media type');
}

export function currentlyCategoryField(formData: FormData) {
	return enumField(
		formData,
		'category',
		currentlyCategories,
		'Currently category',
	);
}

export function aboutLinkTypeField(formData: FormData) {
	return enumField(formData, 'type', aboutLinkTypes, 'About link type');
}

export function slugify(value: string) {
	return value
		.toLowerCase()
		.trim()
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-+|-+$/g, '');
}

export function slugField(formData: FormData, name = 'slug') {
	const slug = textField(formData, name, 'Slug');

	if (slugify(slug) !== slug) {
		throw new FormError(
			'Slug must use lowercase letters, numbers, and single hyphens only.',
		);
	}

	return slug;
}

export function urlField(formData: FormData, name: string, label: string) {
	const value = textField(formData, name, label);

	try {
		const parsed = new URL(value);

		if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
			throw new Error('Unsupported protocol');
		}
	} catch {
		throw new FormError(`${label} must be a valid http(s) URL.`);
	}

	return value;
}

export function optionalUrlField(formData: FormData, name: string, label: string) {
	const value = optionalTextField(formData, name);

	if (!value) {
		return null;
	}

	try {
		const parsed = new URL(value);

		if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
			throw new Error('Unsupported protocol');
		}
	} catch {
		throw new FormError(`${label} must be a valid http(s) URL.`);
	}

	return value;
}

export function githubRepositoryField(formData: FormData) {
	const repository = optionalTextField(formData, 'github_repository');

	if (!repository) {
		return null;
	}

	if (!/^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/.test(repository)) {
		throw new FormError('GitHub repository must use the owner/repository format.');
	}

	return repository;
}

export function requireConfirmation(formData: FormData) {
	if (formData.get('confirm') !== 'on') {
		throw new FormError('Confirm the destructive action before submitting.');
	}
}
