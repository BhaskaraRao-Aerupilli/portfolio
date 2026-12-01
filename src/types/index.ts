export interface ProjectItem {
  id: string;
  title: string;
  slug: string;
  subtitle?: string | null;
  description: string;
  longDescription?: string | null;
  category: string;
  coverMediaUrl: string;
  coverMediaType: "image" | "video" | string;
  galleryMedia: string; // parsed as Array<{ url: string; type: "image" | "video"; caption?: string }>
  techStack: string; // parsed as string[]
  liveUrl?: string | null;
  githubUrl?: string | null;
  isFeatured: boolean;
  order: number;
  createdAt: Date | string;
  updatedAt: Date | string;
}

export interface GalleryMediaItem {
  url: string;
  type: "image" | "video";
  caption?: string;
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  issueDate: string;
  expiryDate?: string | null;
  credentialId?: string | null;
  credentialUrl?: string | null;
  mediaUrl: string;
  mediaType: "image" | "video" | string;
  category: string;
  tags: string; // parsed as string[]
  order: number;
  createdAt: Date | string;
  updatedAt: Date | string;
}

export interface SkillItem {
  id: string;
  name: string;
  category: string;
  proficiency: number;
  icon?: string | null;
  order: number;
  createdAt?: Date | string;
  updatedAt?: Date | string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location?: string | null;
  startDate: string;
  endDate?: string | null;
  isCurrent: boolean;
  description: string;
  achievements: string; // parsed as string[]
  order: number;
  createdAt?: Date | string;
  updatedAt?: Date | string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  company: string;
  quote: string;
  avatarUrl?: string | null;
  rating: number;
  order: number;
  createdAt?: Date | string;
  updatedAt?: Date | string;
}

export interface HeroSectionData {
  id: string;
  badge: string;
  headline: string;
  subtext: string;
  bgVideoUrl?: string | null;
  posterUrl?: string | null;
  primaryCtaText: string;
  primaryCtaLink: string;
  secondaryCtaText: string;
  secondaryCtaLink: string;
  scrubVideoUrl?: string | null;
  updatedAt?: Date | string;
}

export interface ContactMessageItem {
  id: string;
  name: string;
  email: string;
  subject?: string | null;
  message: string;
  isRead: boolean;
  createdAt: Date | string;
}

export interface MediaFileItem {
  id: string;
  name: string;
  originalName: string;
  url: string;
  publicId?: string | null;
  mimeType: string;
  size: number;
  mediaType: "image" | "video" | "document" | string;
  width?: number | null;
  height?: number | null;
  createdAt: Date | string;
}

export interface SiteSettingsData {
  id: string;
  siteTitle: string;
  siteDescription: string;
  authorName: string;
  authorTitle: string;
  email: string;
  phone?: string | null;
  location: string;
  githubUrl?: string | null;
  linkedinUrl?: string | null;
  twitterUrl?: string | null;
  resumeUrl?: string | null;
  ogImageUrl?: string | null;
  enableCustomCursor: boolean;
  updatedAt?: Date | string;
}
