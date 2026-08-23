export type Json =
	| string
	| number
	| boolean
	| null
	| { [key: string]: Json | undefined }
	| Json[];

export type ProjectType =
	'web' | 'desktop' | 'mobile' | 'game' | 'tool' | 'experiment' | 'other';

export type ProjectStatus =
	'live' | 'building' | 'archived' | 'experiment' | 'wip' | 'abandoned';

export type ProjectLinkType =
	| 'production'
	| 'github'
	| 'demo'
	| 'documentation'
	| 'download'
	| 'android'
	| 'ios'
	| 'other';

export type ProjectMediaType = 'image' | 'video';

export type CurrentlyCategory =
	| 'building'
	| 'exploring'
	| 'learning'
	| 'working'
	| 'listening'
	| 'reading'
	| 'experimenting'
	| 'other';

export type AboutLinkType =
	'github' | 'linkedin' | 'twitter' | 'instagram' | 'website' | 'other';

export interface Database {
	public: {
		Tables: {
			projects: {
				Row: {
					id: string;
					title: string;
					slug: string;
					description: string;
					content: string | null;
					type: ProjectType;
					status: ProjectStatus;
					year: number | null;
					featured: boolean;
					display_order: number;
					thumbnail_url: string | null;
					github_repository: string | null;
					created_at: string;
					updated_at: string;
				};
				Insert: {
					id?: string;
					title: string;
					slug: string;
					description: string;
					content?: string | null;
					type: ProjectType;
					status: ProjectStatus;
					year?: number | null;
					featured?: boolean;
					display_order?: number;
					thumbnail_url?: string | null;
					github_repository?: string | null;
					created_at?: string;
					updated_at?: string;
				};
				Update: Partial<Database['public']['Tables']['projects']['Insert']>;
				Relationships: [];
			};
			project_links: {
				Row: {
					id: string;
					project_id: string;
					type: ProjectLinkType;
					label: string;
					url: string;
					display_order: number;
					created_at: string;
				};
				Insert: {
					id?: string;
					project_id: string;
					type: ProjectLinkType;
					label: string;
					url: string;
					display_order?: number;
					created_at?: string;
				};
				Update: Partial<
					Database['public']['Tables']['project_links']['Insert']
				>;
				Relationships: [
					{
						foreignKeyName: 'project_links_project_id_fkey';
						columns: ['project_id'];
						referencedRelation: 'projects';
						referencedColumns: ['id'];
					},
				];
			};
			project_media: {
				Row: {
					id: string;
					project_id: string;
					type: ProjectMediaType;
					url: string;
					thumbnail_url: string | null;
					alt: string | null;
					caption: string | null;
					display_order: number;
					created_at: string;
				};
				Insert: {
					id?: string;
					project_id: string;
					type: ProjectMediaType;
					url: string;
					thumbnail_url?: string | null;
					alt?: string | null;
					caption?: string | null;
					display_order?: number;
					created_at?: string;
				};
				Update: Partial<
					Database['public']['Tables']['project_media']['Insert']
				>;
				Relationships: [
					{
						foreignKeyName: 'project_media_project_id_fkey';
						columns: ['project_id'];
						referencedRelation: 'projects';
						referencedColumns: ['id'];
					},
				];
			};
			technologies: {
				Row: {
					id: string;
					name: string;
					slug: string;
					created_at: string;
				};
				Insert: {
					id?: string;
					name: string;
					slug: string;
					created_at?: string;
				};
				Update: Partial<Database['public']['Tables']['technologies']['Insert']>;
				Relationships: [];
			};
			project_technologies: {
				Row: {
					project_id: string;
					technology_id: string;
					created_at: string;
				};
				Insert: {
					project_id: string;
					technology_id: string;
					created_at?: string;
				};
				Update: Partial<
					Database['public']['Tables']['project_technologies']['Insert']
				>;
				Relationships: [
					{
						foreignKeyName: 'project_technologies_project_id_fkey';
						columns: ['project_id'];
						referencedRelation: 'projects';
						referencedColumns: ['id'];
					},
					{
						foreignKeyName: 'project_technologies_technology_id_fkey';
						columns: ['technology_id'];
						referencedRelation: 'technologies';
						referencedColumns: ['id'];
					},
				];
			};
			currently_entries: {
				Row: {
					id: string;
					category: CurrentlyCategory;
					title: string;
					description: string | null;
					url: string | null;
					active: boolean;
					display_order: number;
					created_at: string;
					updated_at: string;
				};
				Insert: {
					id?: string;
					category: CurrentlyCategory;
					title: string;
					description?: string | null;
					url?: string | null;
					active?: boolean;
					display_order?: number;
					created_at?: string;
					updated_at?: string;
				};
				Update: Partial<
					Database['public']['Tables']['currently_entries']['Insert']
				>;
				Relationships: [];
			};
			about_content: {
				Row: {
					id: number;
					name: string;
					headline: string;
					bio: string;
					location: string | null;
					website_url: string | null;
					updated_at: string;
				};
				Insert: {
					id?: number;
					name: string;
					headline: string;
					bio: string;
					location?: string | null;
					website_url?: string | null;
					updated_at?: string;
				};
				Update: Partial<
					Database['public']['Tables']['about_content']['Insert']
				>;
				Relationships: [];
			};
			about_links: {
				Row: {
					id: string;
					label: string;
					type: AboutLinkType;
					url: string;
					display_order: number;
					active: boolean;
				};
				Insert: {
					id?: string;
					label: string;
					type: AboutLinkType;
					url: string;
					display_order?: number;
					active?: boolean;
				};
				Update: Partial<Database['public']['Tables']['about_links']['Insert']>;
				Relationships: [];
			};
		};
		Views: Record<string, never>;
		Functions: {
			is_admin: {
				Args: Record<string, never>;
				Returns: boolean;
			};
			set_updated_at: {
				Args: Record<string, never>;
				Returns: unknown;
			};
		};
		Enums: {
			project_type: ProjectType;
			project_status: ProjectStatus;
			project_link_type: ProjectLinkType;
			project_media_type: ProjectMediaType;
			currently_category: CurrentlyCategory;
			about_link_type: AboutLinkType;
		};
		CompositeTypes: Record<string, never>;
	};
}

export type Tables<T extends keyof Database['public']['Tables']> =
	Database['public']['Tables'][T]['Row'];
export type Inserts<T extends keyof Database['public']['Tables']> =
	Database['public']['Tables'][T]['Insert'];
export type Updates<T extends keyof Database['public']['Tables']> =
	Database['public']['Tables'][T]['Update'];
