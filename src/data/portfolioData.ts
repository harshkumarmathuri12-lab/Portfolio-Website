export const portfolioData = {
  profile: {
    firstName: "Harsh",
    lastName: "Verma",
    titlePrefix: "Frontend",
    titlePrimary: "Engineer",
    titleSecondary: "Designer",
    shortTagline: "Building animated web experiences with React, Three.js, and thoughtful UI systems.",
    email: "hello@harshverma.dev",
    phone: "+91 98765 43210",
    location: "Based in India, available for remote collaborations",
    resumeUrl: "#contact",
    brand: "HV.",
  },
  about: {
    title: "About Me",
    description:
      "I design and build polished portfolio sites, interactive product pages, and modern web interfaces that feel fast, tactile, and memorable. My focus is blending clean frontend engineering with motion, 3D, and visual storytelling.",
  },
  whatIDo: [
    {
      heading: "DEVELOP",
      label: "Frontend systems",
      description:
        "I build responsive interfaces with React and TypeScript, turning complex layouts and interactions into scalable components that stay smooth across devices.",
      tools: [
        "React",
        "TypeScript",
        "Vite",
        "Three.js",
        "GSAP",
        "Tailwind CSS",
        "Node.js",
        "REST APIs",
      ],
    },
    {
      heading: "DESIGN",
      label: "Visual direction",
      description:
        "I shape the look and feel of products through moodboards, interface design, motion ideas, and interaction details so each project feels distinctive instead of template-driven.",
      tools: [
        "Figma",
        "UI Design",
        "Motion Studies",
        "Design Systems",
        "Wireframes",
        "Brand Direction",
        "Prototyping",
        "3D Layouts",
      ],
    },
  ],
  experience: [
    {
      role: "Frontend Developer",
      company: "Freelance",
      year: "2022",
      description:
        "Started shipping landing pages and personal brands for creators and early-stage founders, with an emphasis on responsive build quality and polished interaction design.",
    },
    {
      role: "Creative Web Developer",
      company: "Studio Collaborations",
      year: "2024",
      description:
        "Worked with designers and small teams to turn concepts into animated marketing sites, combining reusable React architecture with GSAP-led storytelling.",
    },
    {
      role: "Frontend Engineer",
      company: "Independent Projects",
      year: "NOW",
      description:
        "Currently focused on immersive portfolio experiences, product showcases, and interactive web experiments using React, Three.js, and performance-minded frontend patterns.",
    },
  ],
  projects: [
    {
      title: "Motion Portfolio",
      category: "Personal Brand",
      stackLabel: "Tools and features",
      stack: "React, TypeScript, GSAP, smooth scrolling, responsive sections",
      image: "/images/react.webp",
      alt: "Animated portfolio landing page preview",
      link: "#",
    },
    {
      title: "Launch Microsite",
      category: "Product Marketing",
      stackLabel: "Tools and features",
      stack: "Vite, React, scroll storytelling, CTA flows, reusable content blocks",
      image: "/images/next.webp",
      alt: "Marketing microsite preview",
      link: "#",
    },
    {
      title: "Developer Dashboard",
      category: "Web App UI",
      stackLabel: "Tools and features",
      stack: "TypeScript, component architecture, API states, dark glass interface",
      image: "/images/typescript.webp",
      alt: "Dashboard user interface preview",
      link: "#",
    },
    {
      title: "Realtime Admin Panel",
      category: "SaaS Experience",
      stackLabel: "Tools and features",
      stack: "React, charts, modular state handling, keyboard-friendly layouts",
      image: "/images/javascript.webp",
      alt: "Admin panel interface preview",
      link: "#",
    },
    {
      title: "3D Product Story",
      category: "Interactive Showcase",
      stackLabel: "Tools and features",
      stack: "Three.js, GSAP, lighting, immersive transitions, performance tuning",
      image: "/images/node.webp",
      alt: "3D product showcase preview",
      link: "#",
    },
    {
      title: "Agency Case Study",
      category: "Conversion Landing Page",
      stackLabel: "Tools and features",
      stack: "Responsive layout, SEO basics, modular sections, polished motion",
      image: "/images/mongo.webp",
      alt: "Agency landing page preview",
      link: "#",
    },
  ],
  socials: [
    { label: "GitHub", href: "https://github.com/harsh", key: "github" },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/harsh",
      key: "linkedin",
    },
    { label: "X", href: "https://x.com/harsh", key: "x" },
    { label: "Instagram", href: "https://www.instagram.com/harsh", key: "instagram" },
  ],
  footer: {
    credit: "Designed and developed by",
    year: "2026",
  },
  palette: {
    background: "#07111f",
    backgroundSoft: "#0f1b2d",
    text: "#ecf4ff",
    muted: "#93a3bd",
    accent: "#7ce7f2",
    accentStrong: "#ff8e6e",
    line: "rgba(146, 168, 194, 0.24)",
    surface: "rgba(16, 28, 45, 0.72)",
  },
} as const;

export const techStackHeading = "Core Tools I Build With";
