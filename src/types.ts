// =============================================================================
// CreatorKit.Link — Core Data Model
// The entire product is driven by a single CreatorProfile object.
// =============================================================================

export type PlatformId =
  | 'youtube'
  | 'linkedin'
  | 'instagram'
  | 'tiktok'
  | 'cross';

export type LayoutTemplate = 'classic' | 'bento' | 'asymmetric';
export type PaletteId = 'slate' | 'sunset' | 'emerald' | 'ocean' | 'orchid';
export type FontId = 'inter' | 'georgia' | 'outfit' | 'mono';

// --- Profile / Bio (global branding) ----------------------------------------
export interface Bio {
  name: string;
  title: string;
  location: string;
  avatarUrl: string;
  pitch: string;
  verified: boolean;
  expertise: string[];
}

// --- Social Platform Metrics ------------------------------------------------
export interface SocialMetric {
  platform: PlatformId;
  handle: string;
  followers: number;
  engagement: number; // percentage
  monthlyViews: number;
  focus: string;
}

// --- Audience Demographics --------------------------------------------------
export interface GeoSplit {
  country: string;
  percentage: number;
}
export interface AgeBracket {
  bracket: string;
  percentage: number;
  primary?: boolean;
}
export interface GenderSplit {
  male: number;
  female: number;
  nonBinary: number;
}
export interface Demographics {
  geography: GeoSplit[];
  age: AgeBracket[];
  gender: GenderSplit;
}

// --- Rate Card / Deliverable Items ------------------------------------------
export interface RateCardItem {
  id: string;
  service: string;
  platform: PlatformId;
  price: number;
  deliverables: string;
  deliveryTime: string;
}

// --- Brand Campaigns / Collaborations ---------------------------------------
export interface Campaign {
  id: string;
  brand: string;
  theme: string;
  brief: string;
  reach: string;
  engagement: string;
  testimonial: string;
}

// --- Featured / Embedded Social Content -------------------------------------
export interface FeaturedContent {
  id: string;
  platform: PlatformId;
  title: string;
  description: string;
  likes: number;
  comments: number;
  url: string;
}

// --- Media Kit / Reference Materials ----------------------------------------
export interface MediaAsset {
  id: string;
  fileType: 'PDF' | 'ZIP';
  title: string;
  filename: string;
  size: string;
}

// --- Contact & Outreach -----------------------------------------------------
export interface Contact {
  email: string;
  phone?: string;
  manager?: string;
  website: string;
}

// --- Page Appearance --------------------------------------------------------
export interface Appearance {
  layout: LayoutTemplate;
  palette: PaletteId;
  font: FontId;
}

// --- Inbound Proposals / Brand Partnership Inbox ----------------------------
export type ProposalStatus = 'unread' | 'read' | 'replied';
export interface Proposal {
  id: string;
  senderName: string;
  senderCompany: string;
  senderEmail: string;
  timestamp: string; // ISO
  campaignType: string;
  budget: string;
  message: string;
  status: ProposalStatus;
}

// --- Analytics --------------------------------------------------------------
export interface ReferrerChannel {
  source: string;
  clicks: number;
}
export interface DeviceBreakdown {
  desktop: number;
  mobile: number;
  tablet: number;
}
export interface ActivityEvent {
  id: string;
  location: string;
  device: 'Desktop' | 'Mobile' | 'Tablet';
  action: string;
  referrer: string;
  timestamp: string; // ISO
}
export interface Analytics {
  totalViews: number;
  viewsTrend: number; // percentage change
  uniqueVisitors: number;
  avgSessionSeconds: number;
  referrers: ReferrerChannel[];
  devices: DeviceBreakdown;
  activity: ActivityEvent[];
}

// --- Market Insights & Outreach (reference data) ----------------------------
export interface BenchmarkBracket {
  platform: PlatformId;
  bracket: string; // follower bracket key, e.g. "10k-50k"
  avg: number;
  min: number;
  max: number;
  demand: 'Low' | 'Moderate' | 'High' | 'Very High';
  insight: string;
}
export interface SponsorOpportunity {
  id: string;
  brand: string;
  category: string;
  budgetTier: string;
  platforms: PlatformId[];
  seeking: string;
}

// --- The single canonical profile object ------------------------------------
export interface CreatorProfile {
  slug: string;
  bio: Bio;
  socials: SocialMetric[];
  demographics: Demographics;
  rateCard: RateCardItem[];
  campaigns: Campaign[];
  featured: FeaturedContent[];
  mediaKit: MediaAsset[];
  contact: Contact;
  appearance: Appearance;
  proposals: Proposal[];
  analytics: Analytics;
  // reference / market intelligence
  benchmarks: BenchmarkBracket[];
  sponsors: SponsorOpportunity[];
}
