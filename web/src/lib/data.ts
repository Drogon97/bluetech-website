export const siteConfig = {
  name: "Bluetech Agency",
  tagline: "Digital Marketing & AI Growth",
  brandLine: "Operators · Builders · Growth",
  brandManifesto:
    "A modern digital operator agency — built by ambitious creators and system builders who ship websites, campaigns, and automation that actually move the needle.",
  heroHeadline: "We build the systems",
  heroHighlight: "growth runs on.",
  heroSubline:
    "Not another template agency. Bluetech is for founders who want cinematic brands, sharp funnels, and AI-powered ops — without the corporate slow lane.",
  description:
    "Premium digital agency helping local businesses, service providers, creators, and growing brands scale through websites, marketing, lead generation, AI automation, and paid advertising.",
  url: "https://bluetechagency.com",
  email: "smma.bluetech@gmail.com",
  founderEmail: "kaiskouni@gmail.com",
  phone: "(209) 318-6892",
  phoneHref: "+12093186892",
  location: "California, USA",
  calendlyUrl: "https://calendly.com/bluetech-agency/strategy-call",
  audienceHeadline:
    "Built for local businesses, service providers, creators, and growing brands.",
  audienceDescription:
    "Examples include gyms, restaurants, contractors, e-commerce brands, furniture stores, detailing businesses, and other businesses ready to grow.",
  founder: {
    name: "Kais Kouni",
    title: "Founder & CEO",
    bio: "Young entrepreneur building modern businesses and automation systems. Kais founded Bluetech Agency to help businesses compete with enterprise-level marketing, technology, and growth systems — without enterprise-level budgets.",
  },
};

/** Conversion CTAs — single source for labels & routes */
export const ctaConfig = {
  strategyCall: {
    label: "Book a Strategy Call",
    href: "/contact?intent=call",
  },
  growthAudit: {
    label: "Request Growth Audit",
    href: "/contact?intent=audit",
  },
  startProject: {
    label: "Start a Project",
    href: "/contact",
  },
  contact: {
    label: "Contact Bluetech",
    href: "/contact",
  },
} as const;

export const navLinks = [
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const services = [
  {
    slug: "website-development",
    title: "Website Development",
    shortDescription:
      "High-converting, cinematic websites built for speed, SEO, and real business results.",
    icon: "Globe",
    features: [
      "Custom Next.js & React builds",
      "Mobile-first responsive design",
      "SEO-ready architecture",
      "Conversion-focused UX",
      "Performance optimization",
      "CMS & booking integrations",
    ],
    outcomes: [
      "Performance-focused builds",
      "Conversion-focused UX",
      "SEO-ready structure",
    ],
  },
  {
    slug: "social-media-marketing",
    title: "Social Media Marketing",
    shortDescription:
      "Content systems and campaigns that build authority, engagement, and demand for growing brands.",
    icon: "Share2",
    features: [
      "Platform strategy & content calendars",
      "Short-form video & reels production",
      "Community management",
      "Brand voice development",
      "Analytics & reporting",
      "Influencer & UGC campaigns",
    ],
    outcomes: [
      "Consistent content systems",
      "Stronger brand presence",
      "Designed for engagement",
    ],
  },
  {
    slug: "lead-generation",
    title: "Lead Generation",
    shortDescription:
      "Predictable pipelines of qualified leads through funnels, offers, and follow-up systems.",
    icon: "Target",
    features: [
      "Landing page funnels",
      "Lead magnets & offer creation",
      "CRM integration & automation",
      "SMS & email follow-up sequences",
      "Retargeting campaigns",
      "Conversion tracking & analytics",
    ],
    outcomes: [
      "Better lead flow",
      "Automated follow-up",
      "Built for conversion",
    ],
  },
  {
    slug: "ai-automation",
    title: "AI Automation",
    shortDescription:
      "Intelligent systems that save time, reduce manual work, and scale operations without hiring.",
    icon: "Bot",
    features: [
      "AI chatbots & virtual assistants",
      "Workflow automation (Zapier, Make)",
      "CRM & lead routing automation",
      "AI content & copy systems",
      "Appointment booking automation",
      "Custom AI integrations",
    ],
    outcomes: [
      "Faster follow-up",
      "Less manual work",
      "Scalable operations",
    ],
  },
  {
    slug: "paid-advertising",
    title: "Paid Advertising",
    shortDescription:
      "Data-driven ad campaigns on Meta, Google, and TikTok built to generate ROI, not vanity metrics.",
    icon: "TrendingUp",
    features: [
      "Meta & Instagram ads",
      "Google Search & Local ads",
      "TikTok advertising",
      "Creative testing & optimization",
      "Audience targeting & retargeting",
      "Performance-focused reporting",
    ],
    outcomes: [
      "Performance-focused campaigns",
      "Clear tracking & reporting",
      "Built to support growth",
    ],
  },
  {
    slug: "branding",
    title: "Branding",
    shortDescription:
      "Visual identity and brand systems that make your business look premium, credible, and unforgettable.",
    icon: "Palette",
    features: [
      "Logo & visual identity design",
      "Brand guidelines & style systems",
      "Business cards & print collateral",
      "Social media brand kits",
      "Signage & billboard design",
      "Brand positioning strategy",
    ],
    outcomes: [
      "Clearer branding",
      "Consistent visual identity",
      "More professional presence",
    ],
  },
];

export type Service = (typeof services)[number];

/** Honest value statements — no fabricated metrics */
export const valuePoints = [
  {
    title: "Multi-brand experience",
    description: "Built across multiple brands and client projects",
  },
  {
    title: "Performance-first",
    description: "Performance-focused systems",
  },
  {
    title: "Conversion-ready",
    description: "Designed for conversion",
  },
  {
    title: "Growth-oriented",
    description: "Built to support growth",
  },
];

/** Example industries — not an exclusive list */
export const audienceExamples = [
  "Gyms & Fitness",
  "Restaurants",
  "Contractors",
  "E-commerce",
  "Furniture & Retail",
  "Detailing",
  "Creators",
  "Local Services",
];

/** Anonymous proof blocks until real testimonials are added */
export const proofBlocks = [
  {
    title: "Clearer branding",
    description:
      "A more cohesive visual identity that makes your business look credible, premium, and worth choosing.",
  },
  {
    title: "Better lead flow",
    description:
      "Funnels, forms, and follow-up paths structured so inquiries move through your pipeline with less friction.",
  },
  {
    title: "Faster follow-up",
    description:
      "Automation and systems that help you respond sooner and stay organized as volume grows.",
  },
  {
    title: "More professional online presence",
    description:
      "Websites and digital touchpoints that reflect the quality of your business — not a template.",
  },
];

/** Project categories — no fabricated client or brand names */
export const portfolioItems = [
  {
    title: "Business Website Build",
    category: "Website Development",
    description:
      "Custom business websites focused on speed, clarity, and conversion — built to represent your brand and capture leads.",
    outcomes: ["Premium design", "Mobile-first", "SEO-ready"],
    gradient: "from-blue-600/20 to-cyan-500/10",
  },
  {
    title: "Local Lead Generation Campaign",
    category: "Lead Generation",
    description:
      "Landing pages, offers, and follow-up systems designed to turn local interest into qualified inquiries.",
    outcomes: ["Funnel setup", "Lead capture", "Follow-up paths"],
    gradient: "from-indigo-600/20 to-blue-500/10",
  },
  {
    title: "Social Media Growth System",
    category: "Social Media Marketing",
    description:
      "Content calendars, brand voice, and posting systems that keep your social presence active and on-brand.",
    outcomes: ["Content systems", "Brand consistency", "Engagement focus"],
    gradient: "from-cyan-600/20 to-teal-500/10",
  },
  {
    title: "E-commerce Brand Launch",
    category: "Website + Marketing",
    description:
      "Storefront experiences and launch-ready marketing foundations for brands selling products online.",
    outcomes: ["Store-ready UX", "Launch support", "Conversion focus"],
    gradient: "from-violet-600/20 to-blue-500/10",
  },
  {
    title: "Booking Funnel Setup",
    category: "Lead Generation + Automation",
    description:
      "Appointment and booking flows that reduce back-and-forth and help prospects take the next step faster.",
    outcomes: ["Booking flows", "Fewer drop-offs", "Clear CTAs"],
    gradient: "from-slate-600/20 to-blue-600/10",
  },
  {
    title: "AI Automation Workflow",
    category: "AI Automation",
    description:
      "Chatbots, routing, and workflow automation that cut repetitive work and keep operations moving.",
    outcomes: ["Workflow automation", "Faster response", "Scalable ops"],
    gradient: "from-emerald-600/20 to-cyan-500/10",
  },
];

export const processSteps = [
  {
    step: "01",
    title: "Discovery",
    description: "We audit your business, competitors, and goals to build a strategy that actually fits.",
  },
  {
    step: "02",
    title: "Build",
    description: "Design, development, and campaign creation — executed with precision and speed.",
  },
  {
    step: "03",
    title: "Launch",
    description: "Go live with tracking, automation, and systems wired for measurable growth.",
  },
  {
    step: "04",
    title: "Scale",
    description: "Optimize, automate, and expand what's working. Real results, compounding over time.",
  },
];
