export interface NavItem {
  label: string;
  href: string;
}

export interface PhilosophyPrinciple {
  number: string;
  title: string;
  description: string;
  icon: "lightbulb" | "armchair" | "ruler";
}

export interface ServiceItem {
  number: string;
  title: string;
  description: string;
  image: string;
  alt: string;
}

export interface ProjectItem {
  id: string;
  category: string;
  title: string;
  image: string;
  alt: string;
  layout: "tall" | "wide" | "standard";
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export const BRAND = {
  name: "INTERIORVALA",
  descriptor: "SHAPE YOUR LIVING SPACE",
  positioning: "Creating Homes That Inspire Living.",
  philosophy: "Design. Execution. Transformation.",
  location: "Sun Pharma Road, Vadodara, Gujarat, India.",
  shortLocation: "Vadodara, Gujarat",
  instagramHandle: "@_interiorvala_",
  instagramUrl: "https://www.instagram.com/_interiorvala_?gwpx=emVsenQ0dHNzdXU1",
  whatsappDisplay: "+91 7433 908 000",
  whatsappUrl: "https://wa.me/917433908000",
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export const HERO_DATA = {
  eyebrow: "SHAPE YOUR LIVING SPACE · VADODARA",
  headlineLine1: "Spaces That Feel Like Home.",
  headlineLine2: "Designed To Inspire.",
  supportingText:
    "Thoughtfully designed interiors that bring together beauty, functionality and the way you live.",
  primaryCta: { label: "Explore Our Projects", href: "#projects" },
  secondaryCta: { label: "Book a Consultation", href: "#contact" },
  image:
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1800&q=85",
  imageAlt:
    "Contemporary luxury residential living room with warm wood finishes, natural sunlight, and minimalist furnishings",
} as const;

export const ABOUT_DATA = {
  eyebrow: "A LITTLE ABOUT US",
  headingLines: ["Your Space.", "Your Story.", "Our Design."],
  paragraphs: [
    "At INTERIORVALA, we believe every space has a story waiting to unfold. Our approach brings thoughtful design, timeless aesthetics and practical functionality together to create interiors that feel personal and meaningful.",
    "From the first design concept to the final execution, we focus on transforming spaces into places you love coming back to.",
  ],
  cta: { label: "Discover Our Approach", href: "#philosophy" },
  image:
    "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1400&q=85",
  imageAlt:
    "Warm minimalist residential lounge featuring natural wood textures, neutral upholstery, and soft daylight",
} as const;

export const PHILOSOPHY_DATA = {
  eyebrow: "OUR PHILOSOPHY",
  heading: "Good Design Is More Than What You See.",
  principles: [
    {
      number: "01",
      title: "Thoughtful Design",
      description:
        "Every detail is considered to create a space that reflects your lifestyle.",
      icon: "lightbulb",
    },
    {
      number: "02",
      title: "Functional Beauty",
      description:
        "Balancing aesthetics and everyday functionality in every corner.",
      icon: "armchair",
    },
    {
      number: "03",
      title: "Seamless Execution",
      description:
        "Bringing design concepts to life with attention to detail.",
      icon: "ruler",
    },
  ] satisfies PhilosophyPrinciple[],
} as const;

export const SERVICES_DATA = {
  eyebrow: "WHAT WE DO",
  heading: "Spaces Designed Around You.",
  items: [
    {
      number: "01",
      title: "Residential Interiors",
      description:
        "Beautiful, personalised interiors designed around your lifestyle.",
      image:
        "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=85",
      alt: "Warm residential living space with bespoke seating and natural timber accents",
    },
    {
      number: "02",
      title: "Modular Kitchens",
      description:
        "Functional, thoughtfully planned kitchens with modern aesthetics.",
      image:
        "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1200&q=85",
      alt: "Contemporary modular kitchen with clean cabinetry and stone countertops",
    },
    {
      number: "03",
      title: "Space Planning",
      description:
        "Intelligent layouts that maximise comfort, functionality and space.",
      image:
        "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85",
      alt: "Open-plan architectural interior balancing flow, light, and spatial proportion",
    },
    {
      number: "04",
      title: "Renovation & Transformation",
      description:
        "Reimagining existing spaces with fresh design perspectives.",
      image:
        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85",
      alt: "Renovated modern interior combining natural stone, warm wood, and architectural lighting",
    },
  ] satisfies ServiceItem[],
} as const;

export const PROJECTS_DATA = {
  eyebrow: "SELECTED WORK",
  heading: "Spaces Worth Experiencing.",
  note: "Visual concepts shown for design inspiration.",
  cta: {
    label: "Follow Our Design Journey",
    href: BRAND.instagramUrl,
  },
  items: [
    {
      id: "contemporary-living",
      category: "Living Room",
      title: "Contemporary Living",
      image:
        "https://images.unsplash.com/photo-1615529182904-14819c35db37?auto=format&fit=crop&w=1200&q=85",
      alt: "Contemporary living room with textured neutrals, layered lighting, and warm oak",
      layout: "tall",
    },
    {
      id: "modern-kitchen",
      category: "Culinary Space",
      title: "Modern Kitchen",
      image:
        "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=1200&q=85",
      alt: "Modern kitchen featuring sculptural island, warm wood cabinetry, and ambient lighting",
      layout: "standard",
    },
    {
      id: "the-warm-residence",
      category: "Full Home Concept",
      title: "The Warm Residence",
      image:
        "https://images.unsplash.com/photo-1593696140826-c58b021acf8b?auto=format&fit=crop&w=1200&q=85",
      alt: "Warm residence living and dining concept with seamless timber transitions",
      layout: "standard",
    },
    {
      id: "minimalist-bedroom",
      category: "Private Suite",
      title: "Minimalist Bedroom",
      image:
        "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1200&q=85",
      alt: "Serene minimalist bedroom in soft cream linen and natural wood tones",
      layout: "tall",
    },
    {
      id: "everyday-elegance",
      category: "Dining Space",
      title: "Everyday Elegance",
      image:
        "https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=1200&q=85",
      alt: "Modern dining area with sculpted chairs, warm timber table, and pendant light",
      layout: "wide",
    },
    {
      id: "thoughtful-spaces",
      category: "Interior Details",
      title: "Thoughtful Spaces",
      image:
        "https://images.unsplash.com/photo-1615873968403-89e068629265?auto=format&fit=crop&w=1200&q=85",
      alt: "Minimalist residential interior corner with curated textures and warm sunlight",
      layout: "standard",
    },
  ] satisfies ProjectItem[],
} as const;

export const PROCESS_DATA = {
  eyebrow: "HOW WE WORK",
  heading: "From First Thought To Final Detail.",
  steps: [
    {
      number: "01",
      title: "Consultation",
      description:
        "Understanding your requirements, lifestyle and vision.",
    },
    {
      number: "02",
      title: "Concept & Design",
      description:
        "Developing the design direction, layout and visual concepts.",
    },
    {
      number: "03",
      title: "Execution",
      description:
        "Bringing the selected design to life with attention to detail.",
    },
    {
      number: "04",
      title: "Final Reveal",
      description: "Presenting a thoughtfully transformed space.",
    },
  ] satisfies ProcessStep[],
} as const;

export const VISUAL_BREAK_DATA = {
  headline: "Come Home To Something Beautiful.",
  supportingLine: "Thoughtful interiors. Meaningful living.",
  cta: { label: "Start Your Design Journey", href: "#contact" },
  image:
    "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1600&q=85",
  imageAlt:
    "Warm sunlit residential interior with architectural proportions and bespoke natural finishes",
} as const;

export const CONTACT_DATA = {
  eyebrow: "LET'S CREATE SOMETHING BEAUTIFUL",
  heading: "Your Dream Space Starts With A Conversation.",
  supportingText:
    "Have a space in mind? Let's talk about how we can transform it.",
  primaryCta: {
    label: "WhatsApp Business",
    href: BRAND.whatsappUrl,
  },
  secondaryCta: {
    label: "Follow on Instagram",
    href: BRAND.instagramUrl,
  },
} as const;
