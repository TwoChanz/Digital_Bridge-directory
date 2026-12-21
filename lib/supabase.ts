import { createClient } from '@supabase/supabase-js'

// Supabase client for browser/client-side usage
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || ''
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn(
    'Supabase URL or Anon Key not found. Please set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in .env.local'
  )
}

/** True when both Supabase settings are present. */
export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey)

// createClient() throws on an empty URL, and that throw stops `next build`
// (for example in a Vercel Preview build without the Supabase settings).
// With a placeholder the build continues: queries fail, the helpers in
// lib/tools.ts catch the error and return empty data.
export const supabase = createClient(
  supabaseUrl || 'http://127.0.0.1:54321',
  supabaseAnonKey || 'supabase-anon-key-not-set'
)

// Type definitions for database tables (using UUIDs)
export type Tool = {
  id: string // UUID
  slug: string
  name: string
  tagline?: string
  description?: string
  short_description?: string
  website_url?: string
  logo_url?: string
  hero_image_url?: string
  category_id?: string // UUID
  pricing_type?: 'free' | 'freemium' | 'paid' | 'custom'
  pricing_details?: string
  rating?: number
  review_count?: number
  view_count?: number
  verified?: boolean
  sponsored?: boolean
  featured?: boolean
  status?: 'pending' | 'approved' | 'rejected'
  company_id?: string // UUID
  created_at?: string
  updated_at?: string
}

export type Category = {
  id: string // UUID
  slug: string
  name: string
  description?: string
  icon?: string
  color?: string
  created_at?: string
  updated_at?: string
}

export type Platform = {
  id: string // UUID
  name: string
  icon?: string
}

export type Tag = {
  id: string // UUID
  name: string
  slug: string
}

export type BlogPost = {
  id: string // UUID
  slug: string
  title: string
  excerpt?: string
  content?: string
  category?: string
  author?: string
  author_bio?: string
  featured_image_url?: string
  published?: boolean
  featured?: boolean
  view_count?: number
  read_time_minutes?: number
  published_at?: string
  created_at?: string
  updated_at?: string
}
