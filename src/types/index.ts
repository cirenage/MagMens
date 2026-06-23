
import { Timestamp } from "firebase/firestore";

export type BaseRecord = {
  id: string;
  createdAt: Timestamp | Date | number | any;
  updatedAt: Timestamp | Date | number | any;
  createdBy?: string;
  updatedBy?: string;
};

export type SiteSettings = BaseRecord & {
  organizationName: string;
  tagline: string;
  supportingLine: string;
  visionStatement: string;
  missionStatement: string;
  contactEmail: string;
  contactPhone: string;
  contactAddress?: string;
  logoUrl?: string;
  whiteLogoUrl?: string;
  faviconUrl?: string;
  socialLinks: {
    facebook?: string;
    instagram?: string;
    twitter?: string;
    linkedin?: string;
    whatsapp?: string;
  };
};

export type Programme = BaseRecord & {
  title: string;
  slug: string;
  description: string;
  actionFocus: string;
  impactGoal: string;
  imageUrl?: string;
  active: boolean;
};

export type Campaign = BaseRecord & {
  title: string;
  slug: string;
  shortDescription: string;
  fullDescription: string;
  programmeId: string;
  heroImageUrl: string;
  targetAmount: number;
  raisedAmount: number;
  currency: string;
  startDate: Timestamp | any;
  endDate?: Timestamp | any;
  status: 'draft' | 'upcoming' | 'active' | 'completed' | 'paused' | 'archived';
  isFeatured: boolean;
  isUrgent: boolean;
  donorCount: number;
};

export type Donation = BaseRecord & {
  reference: string;
  amount: number;
  currency: string;
  status: 'pending' | 'success' | 'failed' | 'abandoned' | 'refunded';
  donorName: string;
  donorEmail: string;
  donorPhone?: string;
  campaignId?: string;
  programmeId?: string;
  isAnonymous: boolean;
  message?: string;
  isMonthly: boolean;
  paymentProvider: 'paystack' | 'manual';
  paymentMetadata?: any;
};

export type ImpactStat = BaseRecord & {
  label: string;
  value: number;
  suffix?: string;
  isVerified: boolean;
  displayOrder: number;
};

export type ImpactStory = BaseRecord & {
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  imageUrl: string;
  programmeId: string;
  isFeatured: boolean;
  isPublished: boolean;
  consentConfirmed: boolean;
};

export type VolunteerApplication = BaseRecord & {
  fullName: string;
  email: string;
  phone: string;
  city: string;
  interests: string[];
  skills: string;
  availability: string;
  motivation: string;
  cvUrl?: string;
  status: 'pending' | 'reviewed' | 'accepted' | 'rejected';
};

export type ContactMessage = BaseRecord & {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  category: string;
  message: string;
  isRead: boolean;
};
