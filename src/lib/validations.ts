import { z } from "zod";

const publishStatusSchema = z.enum(["DRAFT", "PUBLISHED"]).default("PUBLISHED");

export const projectSchema = z.object({
  title: z.string().trim().min(2, "Title must be at least 2 characters").max(160),
  subtitle: z.string().trim().max(240).optional().nullable(),
  description: z.string().trim().min(10, "Description must be at least 10 characters").max(2000),
  longDescription: z.string().trim().max(8000).optional().nullable(),
  problemStatement: z.string().trim().max(4000).optional().nullable(),
  solution: z.string().trim().max(4000).optional().nullable(),
  architecture: z.string().trim().max(4000).optional().nullable(),
  features: z.union([z.array(z.string().trim()), z.string()]).optional(),
  challenges: z.string().trim().max(4000).optional().nullable(),
  contribution: z.string().trim().max(4000).optional().nullable(),
  category: z.string().trim().min(1).max(80).default("Web Application"),
  coverMediaUrl: z.string().trim().min(1, "Cover media URL is required").max(1000),
  coverMediaType: z.enum(["image", "video"]).default("image"),
  galleryMedia: z
    .union([
      z.array(
        z.object({
          url: z.string().trim().min(1),
          type: z.enum(["image", "video"]).default("image"),
          caption: z.string().trim().optional(),
        })
      ),
      z.string(),
    ])
    .optional(),
  techStack: z.union([z.array(z.string().trim()), z.string()]).optional(),
  liveUrl: z.string().trim().max(500).optional().nullable(),
  githubUrl: z.string().trim().max(500).optional().nullable(),
  isFeatured: z.boolean().optional().default(false),
  status: publishStatusSchema,
  order: z.coerce.number().int().min(0).max(9999).default(0),
});

export const certificateSchema = z.object({
  title: z.string().trim().min(2).max(200),
  issuer: z.string().trim().min(2).max(160),
  issueDate: z.string().trim().min(1).max(60),
  expiryDate: z.string().trim().max(60).optional().nullable(),
  credentialId: z.string().trim().max(120).optional().nullable(),
  credentialUrl: z.string().trim().max(500).optional().nullable(),
  mediaUrl: z.string().trim().min(1).max(1000),
  mediaType: z.enum(["image", "video"]).default("image"),
  category: z.string().trim().min(1).max(80).default("Cloud & Infrastructure"),
  tags: z.union([z.array(z.string().trim()), z.string()]).optional(),
  status: publishStatusSchema,
  order: z.coerce.number().int().min(0).max(9999).default(0),
});

export const skillSchema = z.object({
  name: z.string().trim().min(1).max(80),
  category: z.string().trim().min(1).max(80).default("Frontend"),
  proficiency: z.coerce.number().int().min(1).max(100).default(90),
  icon: z.string().trim().max(50).optional().nullable(),
  status: publishStatusSchema,
  order: z.coerce.number().int().min(0).max(9999).default(0),
});

export const experienceSchema = z.object({
  role: z.string().trim().min(2).max(120),
  company: z.string().trim().min(2).max(160),
  location: z.string().trim().max(120).optional().nullable(),
  startDate: z.string().trim().min(1).max(40),
  endDate: z.string().trim().max(40).optional().nullable(),
  isCurrent: z.boolean().optional().default(false),
  description: z.string().trim().min(5).max(2000),
  achievements: z.union([z.array(z.string().trim()), z.string()]).optional(),
  status: publishStatusSchema,
  order: z.coerce.number().int().min(0).max(9999).default(0),
});

export const heroSchema = z.object({
  badge: z.string().trim().min(1).max(160),
  headline: z.string().trim().min(2).max(240),
  subtext: z.string().trim().min(5).max(1000),
  bgVideoUrl: z.string().trim().max(500).optional().nullable(),
  posterUrl: z.string().trim().max(500).optional().nullable(),
  primaryCtaText: z.string().trim().min(1).max(60),
  primaryCtaLink: z.string().trim().min(1).max(200),
  secondaryCtaText: z.string().trim().min(1).max(60),
  secondaryCtaLink: z.string().trim().min(1).max(200),
  scrubVideoUrl: z.string().trim().max(500).optional().nullable(),
});

export const settingsSchema = z.object({
  siteTitle: z.string().trim().min(2).max(160),
  siteDescription: z.string().trim().min(5).max(500),
  authorName: z.string().trim().min(2).max(120),
  authorTitle: z.string().trim().min(2).max(160),
  email: z.string().trim().email("Valid email required"),
  phone: z.string().trim().max(40).optional().nullable(),
  location: z.string().trim().min(2).max(160),
  githubUrl: z.string().trim().max(300).optional().nullable(),
  linkedinUrl: z.string().trim().max(300).optional().nullable(),
  twitterUrl: z.string().trim().max(300).optional().nullable(),
  resumeUrl: z.string().trim().max(300).optional().nullable(),
  ogImageUrl: z.string().trim().max(500).optional().nullable(),
  aboutHeadline: z.string().trim().max(240).optional().nullable(),
  aboutBio: z.string().trim().max(4000).optional().nullable(),
  aboutHighlights: z.union([z.array(z.string().trim()), z.string()]).optional(),
  seoKeywords: z.string().trim().max(500).optional().nullable(),
  canonicalUrl: z.string().trim().max(300).optional().nullable(),
  robotsIndex: z.boolean().optional().default(true),
  enableCustomCursor: z.boolean().optional().default(false),
});

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Name is required").max(120),
  email: z.string().trim().email("Please enter a valid email address").max(160),
  subject: z.string().trim().max(200).optional().nullable(),
  message: z.string().trim().min(10, "Message must be at least 10 characters").max(4000),
});

export function serializeStringArray(val: string[] | string | undefined): string {
  if (!val) return "[]";
  if (typeof val === "string") return val;
  return JSON.stringify(val);
}
