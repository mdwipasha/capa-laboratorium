create extension if not exists pgcrypto;

create type public.project_type as enum (
	'web',
	'desktop',
	'mobile',
	'game',
	'tool',
	'experiment',
	'other'
);

create type public.project_status as enum (
	'live',
	'building',
	'archived',
	'experiment',
	'wip',
	'abandoned'
);

create type public.project_link_type as enum (
	'production',
	'github',
	'demo',
	'documentation',
	'download',
	'android',
	'ios',
	'other'
);

create type public.project_media_type as enum ('image', 'video');

create type public.currently_category as enum (
	'building',
	'exploring',
	'learning',
	'working',
	'listening',
	'reading',
	'experimenting',
	'other'
);

create type public.about_link_type as enum (
	'github',
	'linkedin',
	'twitter',
	'instagram',
	'website',
	'other'
);

create table public.projects (
	id uuid primary key default gen_random_uuid(),
	title text not null,
	slug text not null unique,
	description text not null,
	content text,
	type public.project_type not null,
	status public.project_status not null,
	year integer,
	featured boolean not null default false,
	display_order integer not null default 0,
	thumbnail_url text,
	github_repository text,
	created_at timestamptz not null default now(),
	updated_at timestamptz not null default now(),
	constraint projects_slug_url_safe check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
	constraint projects_year_reasonable check (year is null or (year >= 1900 and year <= 3000))
);

create table public.project_links (
	id uuid primary key default gen_random_uuid(),
	project_id uuid not null references public.projects(id) on delete cascade,
	type public.project_link_type not null,
	label text not null,
	url text not null,
	display_order integer not null default 0,
	created_at timestamptz not null default now(),
	constraint project_links_url_not_empty check (length(btrim(url)) > 0)
);

create table public.project_media (
	id uuid primary key default gen_random_uuid(),
	project_id uuid not null references public.projects(id) on delete cascade,
	type public.project_media_type not null,
	url text not null,
	thumbnail_url text,
	alt text,
	caption text,
	display_order integer not null default 0,
	created_at timestamptz not null default now(),
	constraint project_media_url_not_empty check (length(btrim(url)) > 0)
);

create table public.technologies (
	id uuid primary key default gen_random_uuid(),
	name text not null,
	slug text not null unique,
	created_at timestamptz not null default now(),
	constraint technologies_name_not_empty check (length(btrim(name)) > 0),
	constraint technologies_slug_url_safe check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$')
);

create table public.project_technologies (
	project_id uuid not null references public.projects(id) on delete cascade,
	technology_id uuid not null references public.technologies(id) on delete cascade,
	created_at timestamptz not null default now(),
	primary key (project_id, technology_id)
);

create table public.currently_entries (
	id uuid primary key default gen_random_uuid(),
	category public.currently_category not null,
	title text not null,
	description text,
	url text,
	active boolean not null default true,
	display_order integer not null default 0,
	created_at timestamptz not null default now(),
	updated_at timestamptz not null default now()
);

create table public.about_content (
	id integer primary key default 1,
	name text not null,
	headline text not null,
	bio text not null,
	location text,
	website_url text,
	updated_at timestamptz not null default now(),
	constraint about_content_single_row check (id = 1)
);

create table public.about_links (
	id uuid primary key default gen_random_uuid(),
	label text not null,
	type public.about_link_type not null,
	url text not null,
	display_order integer not null default 0,
	active boolean not null default true,
	constraint about_links_url_not_empty check (length(btrim(url)) > 0)
);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
	new.updated_at = now();
	return new;
end;
$$;

create trigger projects_set_updated_at
	before update on public.projects
	for each row execute function public.set_updated_at();

create trigger currently_entries_set_updated_at
	before update on public.currently_entries
	for each row execute function public.set_updated_at();

create trigger about_content_set_updated_at
	before update on public.about_content
	for each row execute function public.set_updated_at();

create index projects_slug_idx on public.projects(slug);
create index projects_type_idx on public.projects(type);
create index projects_status_idx on public.projects(status);
create index projects_year_idx on public.projects(year);
create index projects_featured_idx on public.projects(featured);
create index projects_display_order_idx on public.projects(display_order);
create index project_links_project_id_idx on public.project_links(project_id);
create index project_media_project_id_idx on public.project_media(project_id);
create index project_technologies_project_id_idx on public.project_technologies(project_id);
create index project_technologies_technology_id_idx on public.project_technologies(technology_id);
create index currently_entries_active_display_order_idx on public.currently_entries(active, display_order);

create or replace function public.is_admin()
returns boolean
language sql
stable
as $$
	select coalesce(auth.jwt() -> 'app_metadata' ->> 'admin', 'false') = 'true';
$$;

alter table public.projects enable row level security;
alter table public.project_links enable row level security;
alter table public.project_media enable row level security;
alter table public.technologies enable row level security;
alter table public.project_technologies enable row level security;
alter table public.currently_entries enable row level security;
alter table public.about_content enable row level security;
alter table public.about_links enable row level security;

create policy "Public can read projects"
	on public.projects for select
	to anon, authenticated
	using (true);

create policy "Admins can manage projects"
	on public.projects for all
	to authenticated
	using (public.is_admin())
	with check (public.is_admin());

create policy "Public can read project links"
	on public.project_links for select
	to anon, authenticated
	using (true);

create policy "Admins can manage project links"
	on public.project_links for all
	to authenticated
	using (public.is_admin())
	with check (public.is_admin());

create policy "Public can read project media"
	on public.project_media for select
	to anon, authenticated
	using (true);

create policy "Admins can manage project media"
	on public.project_media for all
	to authenticated
	using (public.is_admin())
	with check (public.is_admin());

create policy "Public can read technologies"
	on public.technologies for select
	to anon, authenticated
	using (true);

create policy "Admins can manage technologies"
	on public.technologies for all
	to authenticated
	using (public.is_admin())
	with check (public.is_admin());

create policy "Public can read project technologies"
	on public.project_technologies for select
	to anon, authenticated
	using (true);

create policy "Admins can manage project technologies"
	on public.project_technologies for all
	to authenticated
	using (public.is_admin())
	with check (public.is_admin());

create policy "Public can read active currently entries"
	on public.currently_entries for select
	to anon, authenticated
	using (active);

create policy "Admins can manage currently entries"
	on public.currently_entries for all
	to authenticated
	using (public.is_admin())
	with check (public.is_admin());

create policy "Public can read about content"
	on public.about_content for select
	to anon, authenticated
	using (true);

create policy "Admins can manage about content"
	on public.about_content for all
	to authenticated
	using (public.is_admin())
	with check (public.is_admin());

create policy "Public can read active about links"
	on public.about_links for select
	to anon, authenticated
	using (active);

create policy "Admins can manage about links"
	on public.about_links for all
	to authenticated
	using (public.is_admin())
	with check (public.is_admin());
