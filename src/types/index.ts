/* ============================================================
   GLOBAL TYPE DEFINITIONS — Rashmi Uprety Portfolio
   ============================================================ */

// ── Navigation ──────────────────────────────────────────────
export interface NavItem {
  label: string;
  href: string;
  external?: boolean;
}

// ── Film / Filmography ───────────────────────────────────────
export interface Film {
  id: string;
  title: string;
  year: number;
  director: string;
  role: string;
  genre: string[];
  language: string;
  poster?: string;
  trailer?: string;
  awards?: string[];
  synopsis?: string;
  featured?: boolean;
}

// ── Gallery ──────────────────────────────────────────────────
export type GalleryCategory = 'editorial' | 'film' | 'event' | 'personal';

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  caption?: string;
  category: GalleryCategory;
  photographer?: string;
  year?: number;
  featured?: boolean;
}

// ── Award ────────────────────────────────────────────────────
export interface Award {
  id: string;
  title: string;
  category: string;
  ceremony: string;
  year: number;
  film?: string;
  type: 'win' | 'nomination';
  image?: string;
}

// ── Press / Media ────────────────────────────────────────────
export interface PressItem {
  id: string;
  publication: string;
  headline: string;
  excerpt?: string;
  url: string;
  date: string;
  logo?: string;
  featured?: boolean;
}

// ── Showreel ─────────────────────────────────────────────────
export interface ShowreelItem {
  id: string;
  title: string;
  description?: string;
  videoUrl: string;
  thumbnailUrl?: string;
  duration?: string;
  year?: number;
}

// ── Brand Collaboration ──────────────────────────────────────
export interface BrandCollaboration {
  id: string;
  brand: string;
  logo?: string;
  campaign?: string;
  year?: number;
  url?: string;
}

// ── Contact ──────────────────────────────────────────────────
export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
  type: 'general' | 'booking' | 'press' | 'collaboration';
}

// ── SEO ──────────────────────────────────────────────────────
export interface SEOMeta {
  title: string;
  description: string;
  image?: string;
  url?: string;
  type?: 'website' | 'article' | 'profile';
  noIndex?: boolean;
}

// ── API ──────────────────────────────────────────────────────
export interface ApiResponse<T> {
  data: T;
  message?: string;
  success: boolean;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  perPage: number;
  hasMore: boolean;
}

// ── Animation ────────────────────────────────────────────────
export type AnimationVariant = 'fade-up' | 'fade-in' | 'slide-left' | 'slide-right' | 'scale-in';

export interface AnimationConfig {
  variant: AnimationVariant;
  delay?: number;
  duration?: number;
  once?: boolean;
}

// ── UI Components ────────────────────────────────────────────
export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'outline' | 'accent';
export type ButtonSize = 'sm' | 'md' | 'lg';

export type CardVariant = 'default' | 'elevated' | 'bordered' | 'glass';

export type TypographyVariant =
  | 'display'
  | 'h1'
  | 'h2'
  | 'h3'
  | 'h4'
  | 'h5'
  | 'h6'
  | 'lead'
  | 'body'
  | 'body-sm'
  | 'caption'
  | 'overline'
  | 'metadata'
  | 'mono';

// ── Theme ────────────────────────────────────────────────────
export type ColorScheme = 'dark'; // Future: 'light' | 'system'

// ── Locale ──────────────────────────────────────────────────
export type Locale = 'en' | 'ne'; // English | Nepali — future expansion
