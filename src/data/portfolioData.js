// ============================================================
// portfolioData.js — Centralized configuration for Dishanth P I's Portfolio
// All external links, personal info, and content in one place.
// ============================================================

export const personalInfo = {
  name: "Dishanth P I",
  firstName: "Dishanth",
  brandName: "Dishanth P I",
  title: "AI & Data Science Engineer | Full-Stack Builder",
  location: "Bengaluru, Karnataka, India",
  phone: "+91 84312 65907",
  emails: {
    primary: "Gowdadishanth2002@gmail.com",
    secondary: "gowdadishanth2002@gmail.com",
  },
  summary:
    "AI & Data Science Engineer and B.E. student at BGSCET (VTU) with 2.5+ years of Audio Visual Engineering field experience. Passionate about building Agentic AI pipelines, Next.js full-stack applications, computer vision tools, and hackathon-winning solutions.",
  resumeUrl: "/Dishanth_Resume.pdf",
};

export const socialLinks = {
  github: "https://github.com/gowdadishanth",
  linkedin: "https://linkedin.com/in/dishanth-pi-469632328",
  instagram: "https://instagram.com/dishanth_gowda02",
};

export const heroContent = {
  greeting: "Hi, I'm Dishanth P I",
  titleHighlight: "AI & Data Science Engineer",
  subtitle:
    "I build Agentic AI pipelines, Next.js full-stack applications, and intelligent health & agri-tech platforms.",
  ctaPrimary: { text: "View My Work", href: "#projects" },
  ctaSecondary: {
    text: "Contact Me",
    href: "mailto:Gowdadishanth2002@gmail.com?subject=Hiring Inquiry – Portfolio&body=Hello Dishanth,%0D%0A%0D%0AI came across your portfolio and would like to discuss an opportunity with you.%0D%0A%0D%0ALooking forward to hearing from you.%0D%0ABest Regards,",
  },
  ctaResume: { text: "Download Resume", href: "/Dishanth_Resume.pdf" },
};

export const aboutContent = {
  heading: "Hello!",
  bio: `Hi, my name is <span class="text-black text-xl font-black mx-1 tracking-wide uppercase">Dishanth P I</span>, an AI & Data Science Engineer and B.E. student based in Bengaluru, India. With 2.5+ years of experience as an Audio Visual Engineer in live event operations across India, I specialize in building agentic AI workflows, Next.js web applications, and intelligent data systems.`,
  techStack: ["Python", "Next.js / React", "Agentic AI & n8n"],
};

export const skillsContent = {
  badge: "My Process",
  heading: "Here's how I turn ideas into intelligent systems",
  description:
    "I follow a structured, hackathon-tested technical approach to solve real-world problems using Agentic AI, modern web frameworks, and clean data architecture.",
  cards: [
    {
      number: "01",
      title: "Research & Problem Discovery",
      text: "Analyzing user pain points, domain challenges, and dataset requirements to design viable AI and web solutions.",
    },
    {
      number: "02",
      title: "System Architecture",
      text: "Designing robust multi-agent pipelines, vector database schemas (pgvector), and intuitive Next.js/React frontends.",
    },
    {
      number: "03",
      title: "Build & Orchestrate",
      text: "Implementing LLM integrations (Claude API, GPT-4o), n8n automated workflows, and responsive UI components.",
    },
    {
      number: "04",
      title: "Test & Deploy",
      text: "Field testing, live event integration, performance optimization, and continuous deployment.",
    },
  ],
  endText: "Ready to ship!",
};

// Technical Skills Data
export const technicalSkills = {
  categories: [
    {
      title: "Programming & Web",
      skills: [
        { name: "Python", level: 92 },
        { name: "JavaScript / Node.js", level: 90 },
        { name: "React / Next.js", level: 88 },
        { name: "Three.js", level: 75 }
      ]
    },
    {
      title: "AI & Agentic Systems",
      skills: [
        { name: "Claude API / OpenAI", level: 90 },
        { name: "n8n Automation", level: 88 },
        { name: "Supabase & pgvector", level: 85 },
        { name: "RAG & Vector DBs", level: 85 }
      ]
    },
    {
      title: "Tools & Design",
      skills: [
        { name: "Git & GitHub", level: 90 },
        { name: "Figma", level: 82 },
        { name: "VS Code", level: 95 },
        { name: "OpenRouter", level: 85 }
      ]
    },
    {
      title: "Hardware & AV Engineering",
      skills: [
        { name: "Audio Visual Systems", level: 95 },
        { name: "Live Broadcasting Setup", level: 92 },
        { name: "Field Troubleshooting", level: 90 },
        { name: "Event Coordination", level: 88 }
      ]
    }
  ]
};

// Content Creation / Media Tech
export const contentCreation = {
  badge: "Field Experience",
  heading: "Audio Visual & Event Engineering",
  description: "2.5 years managing live broadcasting, AV setups, and large-scale tech event operations pan-India.",
  categories: [
    {
      title: "AV Systems Engineering",
      description: "Deployed and operated high-end audio, visual, and broadcasting equipment for large live events.",
      stats: "2.5+ Years Pan-India",
      icon: "🎛️"
    },
    {
      title: "Hackathon Organizer & Builder",
      description: "Organized Advaya @ BGSCET and actively competed in top national hackathons.",
      stats: "8+ Hackathons",
      icon: "🏆"
    },
    {
      title: "Agentic AI Workflows",
      description: "Building automated AI pipelines with Claude API, n8n, and multi-agent memory.",
      stats: "AI Pipelines",
      icon: "⚡"
    },
    {
      title: "Kannada NLP & Voice Tech",
      description: "Integrating regional language voice synthesis and AI chatbots for healthcare applications.",
      stats: "Multilingual AI",
      icon: "🎙️"
    }
  ]
};

// Leadership Data
export const leadershipList = [
  {
    title: "Advaya @ BGSCET — Technical Event Organizer",
    description: "Managed and coordinated technical competitions, hackathons, and participant engagement at BGSCET.",
    role: "Hackathon Organizer",
    badge: "Leadership"
  },
  {
    title: "Sai Vidya IT Hackathon (2nd Place Winner)",
    description: "Secured 2nd place building an innovative AI application under strict time constraints.",
    role: "Hackathon Winner",
    badge: "Award"
  },
  {
    title: "NASA International Space Apps Challenge Participant",
    description: "Built AI visualization tools analyzing NASA space science and archaeological datasets.",
    role: "Participant",
    badge: "Global Event"
  },
  {
    title: "VTU Robothon & HackMarch Builder",
    description: "Designed robotics and software prototypes for VTU-affiliated innovation hackathons.",
    role: "Core Builder",
    badge: "Innovation"
  }
];

// Internships & Work Experience Data
export const internshipsList = [
  {
    organization: "Freelance / Field Operations (Pan-India)",
    role: "Audio Visual Engineer",
    duration: "2021 – 2023 (2.5 Years)",
    skills: ["AV Architecture", "Live Broadcasting", "System Troubleshooting", "Field Operations"],
    tech: ["AV Systems", "Live Sound", "Video Switchers", "Broadcast Equipment"]
  }
];

// Soft Skills Data
export const softSkillsList = [
  { name: "Field Troubleshooting", icon: "🛠️", desc: "Rapidly diagnosing and resolving hardware, audio, and software issues under live pressure." },
  { name: "Team Leadership", icon: "👑", desc: "Guiding hackathon teams and coordinating event operations seamlessly." },
  { name: "Hackathon Pacing", icon: "⏱️", desc: "Architecting, prototyping, and pitching working AI MVPs within 24-48 hour windows." },
  { name: "Adaptability", icon: "🌟", desc: "Quickly learning emerging tech stacks like Next.js, Supabase, pgvector, and Claude API." },
  { name: "Communication", icon: "💬", desc: "Bridging non-technical clients, live event crews, and software development teams." },
  { name: "Problem Solving", icon: "🧩", desc: "Deconstructing complex agricultural and healthcare challenges into modular AI agents." }
];

export const projects = [
  {
    id: "surakshacare",
    number: "01",
    badge: "🚀 Featured Healthcare AI",
    title: "SurakshaCare — Elderly Healthcare AI",
    description:
      "An AI-powered elderly care platform featuring a family monitoring dashboard, Kannada voice chatbot, and multilingual support. Built with Next.js, Supabase, Claude API, TTS, and Kannada NLP.",
    techTags: ["Next.js", "Supabase", "Claude API", "TTS", "Kannada NLP", "React"],
    links: {
      github: "https://github.com/gowdadishanth",
      demo: null,
    },
    isFlagship: true,
  },
  {
    id: "kairos",
    number: "02",
    badge: null,
    title: "KAIROS — Predictive Longevity Health Platform",
    description:
      "A predictive health platform featuring biological age estimation, health simulations, and personalized longevity recommendations using n8n, Supabase, pgvector, and GPT-4o.",
    techTags: ["n8n", "Supabase", "pgvector", "GPT-4o", "AI Health"],
    links: {
      github: "https://github.com/gowdadishanth",
      demo: null,
    },
    isFlagship: false,
  },
  {
    id: "agrisense",
    number: "03",
    badge: null,
    title: "AgriSense AI — Smart Agriculture",
    description:
      "An Agentic AI and Computer Vision platform providing crop health insights, yield predictions, and automated farmer advisory via n8n workflows.",
    techTags: ["Agentic AI", "Computer Vision", "n8n", "Python", "REST API"],
    links: {
      github: "https://github.com/gowdadishanth",
      demo: null,
    },
    isFlagship: false,
  },
  {
    id: "nasa-space-app",
    number: "04",
    badge: null,
    title: "NASA Space App — History & Archaeology Visualizer",
    description:
      "Built for the NASA International Space Apps Challenge — an AI visualization tool analyzing historical and archaeological data using NASA open science datasets.",
    techTags: ["NASA APIs", "React", "Data Visualization", "JavaScript"],
    links: {
      github: "https://github.com/gowdadishanth",
      demo: null,
    },
    isFlagship: false,
  },
  {
    id: "agentic-pipeline",
    number: "05",
    badge: null,
    title: "Agentic AI Pipeline & RAG Orchestrator",
    description:
      "End-to-end agentic automation pipeline featuring multi-agent orchestration, tool use, and RAG-powered memory for enterprise automation tasks.",
    techTags: ["RAG", "Multi-Agent", "Claude API", "Node.js", "Vector DB"],
    links: {
      github: "https://github.com/gowdadishanth",
      demo: null,
    },
    isFlagship: false,
  }
];

export const certificates = {
  featured: [
    {
      name: "AI-First Software Engineering",
      issuer: "SkillsBuild",
      icon: "🧠",
    },
    {
      name: "Applied Generative AI",
      issuer: "IBM SkillsBuild",
      icon: "⚡",
    },
    {
      name: "Intro to OpenAI GPT",
      issuer: "OpenAI / SkillsBuild",
      icon: "🤖",
    },
    {
      name: "Prompt Engineering",
      issuer: "SkillsBuild",
      icon: "💬",
    },
    {
      name: "HackBlaze & HackMarch",
      issuer: "Hackathon Certification",
      icon: "🏆",
    },
    {
      name: "NASA Space Apps Challenge",
      issuer: "NASA",
      icon: "🚀",
    },
  ],
  viewAllUrl: "https://github.com/gowdadishanth",
};

export const education = {
  degree: "B.E. – Artificial Intelligence & Data Science",
  institution: "BGSCET, Bengaluru (VTU-Affiliated)",
  cgpa: "4th Semester",
  graduation: "2027",
  twelfth: "Diploma – Electrical & Electronics Engineering (KBTE)",
  tenth: "Secondary School Education",
};

export const footerContent = {
  taglines: [
    "AI & Data Science Engineering",
    "Agentic AI · Next.js · Python",
    "Smart Health & Agri-Tech Solutions",
  ],
  credential: "B.E. AI & DS · BGSCET (VTU)",
  copyright: `© ${new Date().getFullYear()} Dishanth P I | Built with React`,
};

export const emailjsConfig = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || "YOUR_EMAILJS_SERVICE_ID",
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "YOUR_EMAILJS_TEMPLATE_ID",
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "YOUR_EMAILJS_PUBLIC_KEY",
};
