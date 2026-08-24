-- ==========================================
-- CAPA LABORATORIUM — SEED & DUMMY DATA SQL
-- ==========================================
-- Instructions:
-- 1. Run supabase/migrations/001_initial_schema.sql first (if not applied yet).
-- 2. Run this seed script in your Supabase SQL Editor.
-- ==========================================

-- Clean existing seed data (optional)
truncate table public.project_technologies cascade;
truncate table public.project_media cascade;
truncate table public.project_links cascade;
truncate table public.projects cascade;
truncate table public.technologies cascade;
truncate table public.currently_entries cascade;
truncate table public.about_links cascade;
truncate table public.about_content cascade;

-- ------------------------------------------
-- 1. TECHNOLOGIES
-- ------------------------------------------
insert into public.technologies (id, name, slug) values
	('10000000-0000-0000-0000-000000000001', 'Astro', 'astro'),
	('10000000-0000-0000-0000-000000000002', 'React', 'react'),
	('10000000-0000-0000-0000-000000000003', 'TypeScript', 'typescript'),
	('10000000-0000-0000-0000-000000000004', 'Supabase', 'supabase'),
	('10000000-0000-0000-0000-000000000005', 'Tailwind CSS', 'tailwind-css'),
	('10000000-0000-0000-0000-000000000006', 'Rust', 'rust'),
	('10000000-0000-0000-0000-000000000007', 'Tauri', 'tauri'),
	('10000000-0000-0000-0000-000000000008', 'Node.js', 'nodejs');

-- ------------------------------------------
-- 2. PROJECTS
-- ------------------------------------------
insert into public.projects (
	id, title, slug, description, content, type, status, year, featured, display_order, thumbnail_url, github_repository
) values
(
	'20000000-0000-0000-0000-000000000001',
	'Capa Laboratorium',
	'capa-laboratorium',
	'A fast, data-driven archive of software projects, digital experiments, tools, and technical artifacts.',
	'Capa Laboratorium is designed to act as an editorial publication and digital archive rather than a standard developer portfolio. Built with Astro, React islands, Supabase, and Tailwind, it prioritizes typography, fast initial rendering, structural composition, and clear metadata hierarchy.',
	'web',
	'live',
	2026,
	true,
	1,
	'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1200&q=80',
	'mdwipasha/capa-laboratorium'
),
(
	'20000000-0000-0000-0000-000000000002',
	'Kinetics Audio Synthesizer',
	'kinetics-audio-synthesizer',
	'A lightweight desktop audio synthesizer built with Rust and Tauri for real-time waveform manipulation.',
	'Kinetics explores hardware-accelerated DSP, low-latency audio processing loops, and dynamic UI rendering using Tauri and WebGL canvas pipelines. Designed for experimental electronic sound synthesis.',
	'desktop',
	'building',
	2025,
	true,
	2,
	'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=1200&q=80',
	'mdwipasha/kinetics-synth'
),
(
	'20000000-0000-0000-0000-000000000003',
	'Aetheria Pocket Engine',
	'aetheria-pocket-engine',
	'A mobile procedural grid-based game engine written in TypeScript with customized touch controls.',
	'Aetheria Pocket is a mini-game framework tailored for cellular automata simulations and pixel-grid puzzle prototypes on mobile web and hybrid native containers.',
	'game',
	'experiment',
	2025,
	false,
	3,
	'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=1200&q=80',
	'mdwipasha/aetheria-engine'
);

-- ------------------------------------------
-- 3. PROJECT LINKS
-- ------------------------------------------
insert into public.project_links (id, project_id, type, label, url, display_order) values
	('30000000-0000-0000-0000-000000000001', '20000000-0000-0000-0000-000000000001', 'production', 'Live Site', 'https://capa-laboratorium.vercel.app', 1),
	('30000000-0000-0000-0000-000000000002', '20000000-0000-0000-0000-000000000001', 'github', 'Repository', 'https://github.com/mdwipasha/capa-laboratorium', 2),
	('30000000-0000-0000-0000-000000000003', '20000000-0000-0000-0000-000000000002', 'download', 'Latest Release Build', 'https://github.com/mdwipasha/kinetics-synth/releases', 1),
	('30000000-0000-0000-0000-000000000004', '20000000-0000-0000-0000-000000000003', 'demo', 'Interactive Canvas Demo', 'https://github.com/mdwipasha/aetheria-engine', 1);

-- ------------------------------------------
-- 4. PROJECT MEDIA
-- ------------------------------------------
insert into public.project_media (id, project_id, type, url, thumbnail_url, alt, caption, display_order) values
	('40000000-0000-0000-0000-000000000001', '20000000-0000-0000-0000-000000000001', 'image', 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1200&q=80', 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&q=80', 'Capa Archive UI Interface', 'Main typographic homepage overview.', 1),
	('40000000-0000-0000-0000-000000000002', '20000000-0000-0000-0000-000000000002', 'image', 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=1200&q=80', 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=400&q=80', 'Kinetics Synthesizer Panel', 'Modular DSP oscillator rack controls.', 1);

-- ------------------------------------------
-- 5. PROJECT TECHNOLOGIES
-- ------------------------------------------
insert into public.project_technologies (project_id, technology_id) values
	('20000000-0000-0000-0000-000000000001', '10000000-0000-0000-0000-000000000001'),
	('20000000-0000-0000-0000-000000000001', '10000000-0000-0000-0000-000000000002'),
	('20000000-0000-0000-0000-000000000001', '10000000-0000-0000-0000-000000000003'),
	('20000000-0000-0000-0000-000000000001', '10000000-0000-0000-0000-000000000004'),
	('20000000-0000-0000-0000-000000000001', '10000000-0000-0000-0000-000000000005'),
	('20000000-0000-0000-0000-000000000002', '10000000-0000-0000-0000-000000000006'),
	('20000000-0000-0000-0000-000000000002', '10000000-0000-0000-0000-000000000007'),
	('20000000-0000-0000-0000-000000000003', '10000000-0000-0000-0000-000000000003');

-- ------------------------------------------
-- 6. CURRENTLY ENTRIES
-- ------------------------------------------
insert into public.currently_entries (id, category, title, description, url, active, display_order) values
	('50000000-0000-0000-0000-000000000001', 'building', 'Capa Archive Phase 7 Hardening', 'Finalizing production checklist, RLS policies, performance, and SEO.', 'https://github.com/mdwipasha/capa-laboratorium', true, 1),
	('50000000-0000-0000-0000-000000000002', 'exploring', 'Rust Audio DSP', 'Investigating SIMD waveform processing pipelines.', null, true, 2),
	('50000000-0000-0000-0000-000000000003', 'reading', 'Designing Data-Intensive Applications', 'Re-reading chapters on consensus algorithms and log-structured storage.', null, true, 3);

-- ------------------------------------------
-- 7. ABOUT CONTENT & LINKS
-- ------------------------------------------
insert into public.about_content (id, name, headline, bio, location, website_url) values
(
	1,
	'M. Dwi Pasha',
	'Software engineer, archival craftsman, & systems experimenter.',
	'Building software artifacts with a focus on editorial typography, high performance, clean interfaces, and data-driven systems architecture.',
	'Indonesia',
	'https://github.com/mdwipasha'
)
on conflict (id) do update set
	name = excluded.name,
	headline = excluded.headline,
	bio = excluded.bio,
	location = excluded.location,
	website_url = excluded.website_url;

insert into public.about_links (id, label, type, url, display_order, active) values
	('60000000-0000-0000-0000-000000000001', 'GitHub Profile', 'github', 'https://github.com/mdwipasha', 1, true),
	('60000000-0000-0000-0000-000000000002', 'LinkedIn', 'linkedin', 'https://linkedin.com', 2, true);
