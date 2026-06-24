import type { CreatorProfile } from './types';

// Deterministic ID helper for seed data (avoids Date.now/Math.random at module load)
let _n = 0;
const sid = (p: string) => `${p}-${(++_n).toString(36)}`;

export const SEED_PROFILE: CreatorProfile = {
  slug: 'alex-rivera',
  bio: {
    name: 'Alex Rivera',
    title: 'Developer Advocate & Tech Educator',
    location: 'Austin, TX',
    avatarUrl:
      'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=256&h=256&fit=crop&crop=faces',
    pitch:
      "I help developer-tools and B2B SaaS brands reach a highly technical, high-intent audience. Across YouTube, LinkedIn and short-form, I turn complex products into clear, trustworthy stories that drive sign-ups — not just views. My audience is senior engineers, founders, and decision-makers who actually buy.",
    verified: true,
    expertise: ['Software Engineering', 'UI/UX Design', 'Developer Tools', 'AI/ML', 'Technical Education'],
  },

  socials: [
    {
      platform: 'youtube',
      handle: '@alexrivera.dev',
      followers: 248000,
      engagement: 7.4,
      monthlyViews: 1850000,
      focus: 'Deep-dive build tutorials & dev-tool reviews',
    },
    {
      platform: 'linkedin',
      handle: 'in/alexrivera',
      followers: 96500,
      engagement: 4.9,
      monthlyViews: 720000,
      focus: 'Career, engineering leadership & SaaS commentary',
    },
    {
      platform: 'instagram',
      handle: '@alex.builds',
      followers: 134000,
      engagement: 5.6,
      monthlyViews: 980000,
      focus: 'Behind-the-scenes, dev memes & carousels',
    },
    {
      platform: 'tiktok',
      handle: '@alexbuilds',
      followers: 412000,
      engagement: 9.1,
      monthlyViews: 3400000,
      focus: '60-second coding tips & tech explainers',
    },
  ],

  demographics: {
    geography: [
      { country: 'United States', percentage: 42 },
      { country: 'India', percentage: 16 },
      { country: 'United Kingdom', percentage: 9 },
      { country: 'Germany', percentage: 7 },
      { country: 'Canada', percentage: 6 },
      { country: 'Other', percentage: 20 },
    ],
    age: [
      { bracket: '18–24', percentage: 22 },
      { bracket: '25–34', percentage: 47, primary: true },
      { bracket: '35–44', percentage: 21 },
      { bracket: '45–54', percentage: 7 },
      { bracket: '55+', percentage: 3 },
    ],
    gender: { male: 68, female: 28, nonBinary: 4 },
  },

  rateCard: [
    {
      id: sid('rc'),
      service: 'Dedicated YouTube Review',
      platform: 'youtube',
      price: 12000,
      deliverables:
        '8–12 min dedicated video, scripted demo of your product, pinned comment + description links, 30-day analytics report.',
      deliveryTime: '3–4 weeks',
    },
    {
      id: sid('rc'),
      service: 'LinkedIn Thought-Leadership Post',
      platform: 'linkedin',
      price: 3200,
      deliverables:
        'Long-form post + custom graphic, authentic product framing, engagement seeding for first 48 hours.',
      deliveryTime: '1 week',
    },
    {
      id: sid('rc'),
      service: 'TikTok / Reels Bundle',
      platform: 'tiktok',
      price: 5400,
      deliverables: '3× short-form videos, hook A/B testing, usage rights for paid amplification (90 days).',
      deliveryTime: '2 weeks',
    },
    {
      id: sid('rc'),
      service: 'Full Launch Cross-Platform Bundle',
      platform: 'cross',
      price: 24000,
      deliverables:
        'YouTube video + 3 shorts + LinkedIn post + IG carousel, unified campaign hashtag, consolidated reporting deck.',
      deliveryTime: '4–6 weeks',
    },
  ],

  campaigns: [
    {
      id: sid('cmp'),
      brand: 'Vercel',
      theme: 'Next.js 15 Launch Coverage',
      brief: 'Dedicated build video + 2 shorts walking through the new App Router caching model.',
      reach: '1.4M',
      engagement: '8.2%',
      testimonial:
        "Alex translated a deeply technical release into something our whole funnel could use. We saw a measurable lift in trial sign-ups attributable to the video.",
    },
    {
      id: sid('cmp'),
      brand: 'Linear',
      theme: 'Workflow Productivity Series',
      brief: '3-part LinkedIn series on engineering velocity, featuring Linear in a real sprint.',
      reach: '610K',
      engagement: '5.1%',
      testimonial:
        'Authentic, credible, and on-brand. Alex is one of the few creators whose audience actually converts for a B2B tool.',
    },
    {
      id: sid('cmp'),
      brand: 'MongoDB',
      theme: 'Atlas Vector Search Tutorial',
      brief: 'Full tutorial building a semantic search app, plus a TikTok teaser cut.',
      reach: '2.1M',
      engagement: '9.4%',
      testimonial:
        'The depth of the content set a new bar for our creator program. Developers in comments were asking exactly the right questions.',
    },
    {
      id: sid('cmp'),
      brand: 'Raycast',
      theme: 'Daily Driver Setup',
      brief: 'IG carousel + short showing a power-user Raycast workflow.',
      reach: '430K',
      engagement: '6.7%',
      testimonial: 'Beautifully produced and it just felt genuine. Exactly the creator fit we hoped for.',
    },
  ],

  featured: [
    {
      id: sid('ft'),
      platform: 'youtube',
      title: 'I Rebuilt My Startup with AI Agents (full process)',
      description: 'A 24-minute end-to-end build that became my most-shared video this quarter.',
      likes: 64200,
      comments: 3100,
      url: 'https://youtube.com/watch?v=demo',
    },
    {
      id: sid('ft'),
      platform: 'tiktok',
      title: 'The one Git command that saved my job',
      description: '58-second explainer that crossed 4M views and drove a wave of new subscribers.',
      likes: 512000,
      comments: 12400,
      url: 'https://tiktok.com/@alexbuilds/video/demo',
    },
    {
      id: sid('ft'),
      platform: 'linkedin',
      title: 'Why your engineering team is slow (and it is not the code)',
      description: 'A post that sparked 900+ comments from engineering leaders.',
      likes: 18700,
      comments: 940,
      url: 'https://linkedin.com/posts/demo',
    },
    {
      id: sid('ft'),
      platform: 'instagram',
      title: '10 VS Code extensions I cannot live without',
      description: 'Carousel saved 40K+ times — evergreen audience favorite.',
      likes: 41300,
      comments: 1600,
      url: 'https://instagram.com/p/demo',
    },
  ],

  mediaKit: [
    { id: sid('mk'), fileType: 'PDF', title: 'Full Media Kit 2026', filename: 'alex-rivera-media-kit-2026.pdf', size: '4.2 MB' },
    { id: sid('mk'), fileType: 'PDF', title: 'Rate Card & Packages', filename: 'rate-card.pdf', size: '820 KB' },
    { id: sid('mk'), fileType: 'ZIP', title: 'Brand Assets & Logos', filename: 'brand-assets.zip', size: '12.6 MB' },
    { id: sid('mk'), fileType: 'PDF', title: 'Audience Insights Report', filename: 'audience-report-q2.pdf', size: '1.9 MB' },
  ],

  contact: {
    email: 'partnerships@alexrivera.dev',
    phone: '+1 (512) 555-0148',
    manager: 'Jordan Pike — Sidewalk Talent',
    website: 'https://alexrivera.dev',
  },

  appearance: {
    layout: 'classic',
    palette: 'slate',
    font: 'inter',
  },

  proposals: [
    {
      id: sid('pr'),
      senderName: 'Maya Chen',
      senderCompany: 'Supabase',
      senderEmail: 'maya@supabase.io',
      timestamp: '2026-06-23T15:42:00Z',
      campaignType: 'Product Launch',
      budget: '$15,000 – $25,000',
      message:
        "Hi Alex — we're launching our new auth product and your YouTube audience is exactly who we want to reach. Would love to discuss a dedicated video + shorts bundle for late July.",
      status: 'unread',
    },
    {
      id: sid('pr'),
      senderName: 'Tom Becker',
      senderCompany: 'PostHog',
      senderEmail: 'tom@posthog.com',
      timestamp: '2026-06-22T09:18:00Z',
      campaignType: 'Ongoing Ambassadorship',
      budget: '$5,000 – $10,000 / mo',
      message:
        'We loved your analytics video. Interested in a 6-month ambassador arrangement — recurring content across LinkedIn and YouTube. What does that look like?',
      status: 'read',
    },
    {
      id: sid('pr'),
      senderName: 'Priya Nair',
      senderCompany: 'Retool',
      senderEmail: 'priya@retool.com',
      timestamp: '2026-06-20T18:05:00Z',
      campaignType: 'Single Video',
      budget: '$10,000 – $15,000',
      message: 'Following up on our earlier chat — ready to move forward on the internal-tools build video. Sending the brief now.',
      status: 'replied',
    },
    {
      id: sid('pr'),
      senderName: 'Daniel Ortiz',
      senderCompany: 'Clerk',
      senderEmail: 'daniel@clerk.dev',
      timestamp: '2026-06-19T11:33:00Z',
      campaignType: 'Cross-Platform Bundle',
      budget: '$20,000+',
      message: 'Big fan of the auth content. We want the full launch bundle for our v2 release. Are you booking Q3?',
      status: 'unread',
    },
  ],

  analytics: {
    totalViews: 18420,
    viewsTrend: 23.4,
    uniqueVisitors: 11280,
    avgSessionSeconds: 184,
    referrers: [
      { source: 'LinkedIn', clicks: 6240 },
      { source: 'Direct Link', clicks: 4810 },
      { source: 'Twitter / X', clicks: 2950 },
      { source: 'Instagram Bio', clicks: 2110 },
      { source: 'Email Signature', clicks: 1380 },
      { source: 'YouTube Bio', clicks: 930 },
    ],
    devices: { desktop: 58, mobile: 36, tablet: 6 },
    activity: [
      { id: sid('ev'), location: 'San Francisco, US', device: 'Desktop', action: 'Viewed Rate Card & expanded "Cross-Platform Bundle"', referrer: 'LinkedIn', timestamp: '2026-06-24T13:58:00Z' },
      { id: sid('ev'), location: 'London, UK', device: 'Mobile', action: 'Downloaded "Full Media Kit 2026"', referrer: 'Direct Link', timestamp: '2026-06-24T13:51:00Z' },
      { id: sid('ev'), location: 'Berlin, DE', device: 'Desktop', action: 'Submitted a sponsorship pitch', referrer: 'Twitter / X', timestamp: '2026-06-24T13:39:00Z' },
      { id: sid('ev'), location: 'Toronto, CA', device: 'Tablet', action: 'Viewed Featured content', referrer: 'Instagram Bio', timestamp: '2026-06-24T13:22:00Z' },
      { id: sid('ev'), location: 'Bangalore, IN', device: 'Mobile', action: 'Opened the public link', referrer: 'YouTube Bio', timestamp: '2026-06-24T13:10:00Z' },
      { id: sid('ev'), location: 'New York, US', device: 'Desktop', action: 'Viewed Audience Stats', referrer: 'Email Signature', timestamp: '2026-06-24T12:47:00Z' },
      { id: sid('ev'), location: 'Sydney, AU', device: 'Mobile', action: 'Copied the contact email', referrer: 'Direct Link', timestamp: '2026-06-24T12:30:00Z' },
    ],
  },

  benchmarks: [
    // YouTube
    { platform: 'youtube', bracket: '10k-50k', avg: 2200, min: 900, max: 4500, demand: 'Moderate', insight: 'Niche tech channels in this range command a premium per-view vs. lifestyle.' },
    { platform: 'youtube', bracket: '50k-250k', avg: 8500, min: 4000, max: 16000, demand: 'High', insight: 'Sweet spot for dev-tool brands — high trust, manageable CPMs.' },
    { platform: 'youtube', bracket: '250k-1m', avg: 18000, min: 11000, max: 32000, demand: 'Very High', insight: 'Dedicated videos here can anchor an entire product launch.' },
    // LinkedIn
    { platform: 'linkedin', bracket: '10k-50k', avg: 1500, min: 600, max: 3200, demand: 'High', insight: 'B2B demand outstrips supply for credible technical voices.' },
    { platform: 'linkedin', bracket: '50k-250k', avg: 3800, min: 2000, max: 7000, demand: 'Very High', insight: 'Decision-maker reach justifies rates well above follower count alone.' },
    // Instagram
    { platform: 'instagram', bracket: '50k-250k', avg: 2400, min: 1200, max: 5000, demand: 'Moderate', insight: 'Carousels with strong saves outperform single posts for tech.' },
    // TikTok
    { platform: 'tiktok', bracket: '250k-1m', avg: 4200, min: 2200, max: 8500, demand: 'High', insight: 'Bundle 3+ videos — algorithmic variance rewards volume.' },
  ],

  sponsors: [
    {
      id: sid('sp'),
      brand: 'Neon (Serverless Postgres)',
      category: 'Developer Database',
      budgetTier: '$10k – $20k',
      platforms: ['youtube', 'linkedin'],
      seeking: 'Technical creators for a Q3 "build with branching databases" series.',
    },
    {
      id: sid('sp'),
      brand: 'Warp Terminal',
      category: 'Developer Tools',
      budgetTier: '$5k – $12k',
      platforms: ['youtube', 'tiktok'],
      seeking: 'Short-form demos of AI-assisted terminal workflows.',
    },
    {
      id: sid('sp'),
      brand: 'Resend',
      category: 'Email API',
      budgetTier: '$3k – $8k',
      platforms: ['linkedin', 'youtube'],
      seeking: 'Tutorial content on transactional email for SaaS builders.',
    },
    {
      id: sid('sp'),
      brand: 'Browserbase',
      category: 'AI Infrastructure',
      budgetTier: '$15k+',
      platforms: ['youtube', 'cross'],
      seeking: 'Flagship launch partner for an agent-automation product.',
    },
  ],
};
