export interface ExpertiseItem {
  id: string;
  title: string;
  description: string;
  metricLabel: string;
  metricValue: string;
  status: string;
}

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Company', href: '#company' },
  { label: 'Services', href: '#services' },
  { label: 'Our Team', href: '#team' },
  { label: 'Contact', href: '#newsletter' },
  { label: 'FAQ', href: '#join' },
  { label: 'Blog', href: '#insights' },
];

export const EXPERTISE_ITEMS: ExpertiseItem[] = [
  {
    id: 'back-office',
    title: 'Back Office Support',
    description:
      'Reliable operational support that keeps your business running smoothly, from administrative tasks to everyday coordination.',
    metricLabel: 'Active Daily Workflows',
    metricValue: '1,000+ Tasks / Mo',
    status: '99.4% SLA On-Time',
  },
  {
    id: 'web-dev',
    title: 'Web Development & DevOps',
    description:
      'Full-stack web engineering, CI/CD automation, and cloud infrastructure management built for speed, security, and uptime.',
    metricLabel: 'Deployment Reliability',
    metricValue: '99.98% Uptime',
    status: 'Automated Pipelines',
  },
  {
    id: 'ai-marketing',
    title: 'AI Automation &  Digital Marketing',
    description:
      'Intelligent workflow automation paired with performance-driven digital campaigns that turn customer insights into measurable growth.',
    metricLabel: 'Campaign Conversion Lift',
    metricValue: '+38% Avg ROI',
    status: 'AI-Assisted Funnel',
  },
  {
    id: 'creative',
    title: 'Creative Production',
    description:
      'Brand-consistent visual design, video editing, and motion assets crafted to elevate your presence across every channel.',
    metricLabel: 'Turnaround Cadence',
    metricValue: '24–48h Delivery',
    status: 'Studio Quality QA',
  },
  {
    id: 'seo',
    title: 'SEO & Content Optimization',
    description:
      'Technical SEO audits, search-intent editorial strategy, and high-converting content that builds compounding organic visibility.',
    metricLabel: 'Organic Traffic Growth',
    metricValue: '3.2x Search Reach',
    status: 'Editorial & Technical',
  },
];

export const SERVICE_PILLARS = [
  { number: '01', title: 'Healthcare & Administrative Support' },
  { number: '02', title: 'Back Office Support' },
  { number: '03', title: 'Digital Technology Services' },
  { number: '04', title: 'Digital Growth Services' },
];

export const COMPANY_STATS = [
  { value: '1K', accent: '+', label: 'Monthly Tasks Delivered' },
  { value: '3', accent: '+', label: 'Years Experience' },
  { value: '55', accent: '+', label: 'Expert Team Members' },
  { value: '99', accent: '%', label: 'Client Satisfaction Rate' },
];

export const JOIN_CRITERIA = [
  {
    title: 'Education',
    description: "Minimum Higher Secondary. Bachelor's/Honors preferred.",
  },
  {
    title: 'Communication',
    description: 'Fluency in English. Hindi is an advantage.',
  },
  {
    title: 'Experience',
    description: 'Minimum one year in BPO/Call Center. Freshers are also welcome.',
  },
  {
    title: 'Key Skills',
    description: 'MS Office, communication, punctuality, grooming, and adaptability.',
  },
];

export interface TestimonialItem {
  id: string;
  quote: string;
  name: string;
  role: string;
  badgeValue: string;
  badgeLabel: string;
  image: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'alexander',
    quote:
      "“Care Guide has been a reliable partner by providing the essential services we need to operate our home care agency and HHA training institute smoothly. Their platform is easy to use, and their support team is responsive and helpful. We've seen great results and truly value their ongoing support.”",
    name: 'Alexander Thompson ',
    role: 'Founder & CEO,',
    badgeValue: '3+',
    badgeLabel: 'Years Experience',
    image: '/assets/testimonial-main.png',
  },
  {
    id: 'elizabeth',
    quote:
      '“Working with Care Guide transformed how our operations team handles daily client onboarding and scheduling. Their coordinators integrate seamlessly with our internal workflows.”',
    name: 'Elizabeth Saunders',
    role: 'Operations Director',
    badgeValue: '99%',
    badgeLabel: 'Client Satisfaction',
    image: '/assets/testimonial-side-2.png',
  },
  {
    id: 'marcus',
    quote:
      '“From back-office coordination to digital growth, Care Guide delivers consistent quality with a team that genuinely cares about our business outcomes.”',
    name: 'Marcus Vance',
    role: 'Managing Partner',
    badgeValue: '1K+',
    badgeLabel: 'Monthly Tasks',
    image: '/assets/testimonial-side-3.png',
  },
];

export const VALUE_PILLARS = [
  {
    icon: '/assets/icon-headset.svg',
    title: 'Reliable Support',
    description: 'Responsive assistance when clients need it.',
  },
  {
    icon: '/assets/icon-database.svg',
    title: 'Easy to Use',
    description: 'A platform designed to simplify daily operations.',
  },
  {
    icon: '/assets/icon-handshake.svg',
    title: 'Long-Term Partnership',
    description: 'Supporting clients over time with consistent value.',
  },
];

export interface BlogPost {
  id: string;
  date: string;
  readTime: string;
  title: string;
  image: string;
  summary: string;
  highlights: string[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'coordinator-bd',
    date: 'May 10, 2026',
    readTime: '10 min read',
    title: 'HOW to Become an English Speaking Coordinator in Bangladesh',
    image: '/assets/blog-1.png',
    summary:
      'A practical roadmap for building client-ready English communication, healthcare & operational coordination skills, and launching a long-term career at Care Guide in Dhaka.',
    highlights: [
      'Master clear spoken and written English for international client coordination.',
      'Build foundational proficiency in MS Office, CRM tools, and structured reporting.',
      'Develop punctuality, active listening, and cross-cultural adaptability.',
    ],
  },
  {
    id: 'content-writer-dhaka',
    date: 'May 10, 2026',
    readTime: '10 min read',
    title: 'Content Writer Jobs in Dhaka, Bangladesh: Build Your SEO Content Career at Care Guide',
    image: '/assets/blog-2.png',
    summary:
      'Explore how Care Guide’s editorial and SEO teams craft search-focused, human-first content for global healthcare and technology brands.',
    highlights: [
      'Write research-backed articles aligned with real search intent and readability.',
      'Collaborate directly with SEO strategists, designers, and digital marketers.',
      'Grow from junior copywriter to editorial lead in a supportive Dhaka studio.',
    ],
  },
  {
    id: 'coordinator-bd-2',
    date: 'May 10, 2026',
    readTime: '10 min read',
    title: 'HOW to Become an English Speaking Coordinator in Bangladesh',
    image: '/assets/blog-3.png',
    summary:
      'Inside our structured onboarding, mentorship, and live client simulation training that prepares coordinators to thrive from day one.',
    highlights: [
      'Hands-on training with real operational workflows and quality benchmarks.',
      'Continuous coaching from senior team leads and bilingual mentors.',
      'Clear progression paths into team supervision and operations management.',
    ],
  },
];
