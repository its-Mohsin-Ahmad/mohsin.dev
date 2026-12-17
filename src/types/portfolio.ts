import type { Timestamp } from 'firebase/firestore';

export type MessageStatus = 'unread' | 'read';

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  projectType?: string;
  budget?: string;
  createdAt: Timestamp | Date | null;
  isRead: boolean;
  status: MessageStatus;
}

export interface PortfolioProject {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  category: string;
  description: string;
  liveUrl: string;
  githubUrl?: string;
  image: string;
  galleryImages?: string[];
  tags: string[];
  featured: boolean;
  published: boolean;
  order: number;
  createdAt?: Timestamp | Date | null;
  updatedAt?: Timestamp | Date | null;
}

export type SkillCategory = 'frontend' | 'styling' | 'backend' | 'tools' | 'analytics';

export interface PortfolioSkill {
  id: string;
  number: string;
  name: string;
  description: string;
  category: SkillCategory;
  iconColor: string;
  badge: string;
  progress: number;
  order: number;
  enabled: boolean;
  iconUrl?: string;
}

export interface PortfolioProfile {
  fullName: string;
  professionalTitle: string;
  shortBio: string;
  aboutBio: string;
  avatarUrl: string;
  email: string;
  phone: string;
  whatsappUrl: string;
  githubUrl: string;
  linkedinUrl: string;
  facebookUrl: string;
  cvUrl: string;
  institution: string;
  cgpa: string;
  session: string;
  semester: string;
  availableForHire: boolean;
  updatedAt?: Timestamp | Date | null;
}
