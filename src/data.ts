import { Skill, Project, TimelineEvent, Service, Certification, Achievement, Testimonial, BlogPost } from "./types";

export const personalInfo = {
  name: "Naveen Rajpoot",
  roles: [
    "AI/ML Engineer",
    "Future Entrepreneur",
    "Tech Enthusiast",
    "Web Developer",
    "Startup Builder",
    "JEE Aspirant"
  ],
  tagline: "Building the Future with AI, Code and Innovation.",
  about: "I am a passionate technology enthusiast focused on AI, Machine Learning, Web Development and Startup Building. My goal is to create impactful products that help people and solve real-world problems. I continuously learn new technologies and work toward becoming a world-class AI Engineer and entrepreneur. Navigating severe academic competition like the JEE with extreme builder energy, I merge elite math and logic problem-solving with cutting-edge software craft.",
  email: "steallthbreak@gmail.com",
  github: "https://github.com/Naveen-Rajpoot",
  linkedin: "https://www.linkedin.com/in/naveen-singh-rajpoot",
  instagram: "https://www.instagram.com/naveen.rajpoott",
  avatar: "https://avatars.githubusercontent.com/u/141287702?v=4",
  location: "India",
  stats: [
    { value: "15+", label: "Projects Completed" },
    { value: "99.8%", label: "Logic Accuracy" },
    { value: "400+", label: "DSA Problems solved" },
    { value: "24/7", label: "Builder Grid" }
  ]
};

export const skills: Skill[] = [
  { name: "AI/ML (NLP, PyTorch, Gemini)", category: "AI/ML", level: 92, icon: "Brain" },
  { name: "Python", category: "AI/ML", level: 88, icon: "Code2" },
  { name: "React / Vite", category: "Frontend", level: 94, icon: "React" },
  { name: "Next.js", category: "Frontend", level: 90, icon: "Cpu" },
  { name: "JavaScript", category: "Frontend", level: 95, icon: "FileCode" },
  { name: "Tailwind CSS", category: "Frontend", level: 95, icon: "Sparkles" },
  { name: "Node.js (Express)", category: "Backend", level: 85, icon: "Server" },
  { name: "Git & GitHub", category: "Other", level: 90, icon: "Github" },
  { name: "Cyber Security", category: "Other", level: 80, icon: "ShieldAlert" },
  { name: "UI/UX Design", category: "Frontend", level: 85, icon: "Layers" },
  { name: "HTML & CSS", category: "Frontend", level: 98, icon: "Database" }
];

export const timelineEvents: TimelineEvent[] = [
  {
    year: "2025 - Present",
    title: "AI & Full-Stack Deep Dive",
    subtitle: "Independent Innovation Lab",
    description: "Developing responsive next-generation toolsets combining Large Language Models and Express microservices. Rigorous preparation for entry into India's elite engineering institutes.",
    type: "experience"
  },
  {
    year: "2024",
    title: "KVision School Platform Deployment",
    subtitle: "Lead Full-Stack Architect",
    description: "Spearheaded the creation, testing, and distribution of the KVision administration hub, streamlining academic organization, student statistics, and digital learning.",
    type: "experience"
  },
  {
    year: "2023",
    title: "Inception of AI Learning Assistant",
    subtitle: "Founding Concept & Build",
    description: "Programmed an automated pedagogical companion that digests study material, generates personalized summaries, and tutors students dynamically using generative algorithms.",
    type: "achievement"
  },
  {
    year: "2022 - 2026",
    title: "JEE Preparation & Secondary Education",
    subtitle: "Advanced Scientific Focus",
    description: "Mastering advanced physics, deep physical and coordinate chemistry, and complex calculus, driving analytical thinking to its absolute limit.",
    type: "education"
  }
];

export const services: Service[] = [
  {
    id: "ai-integration",
    title: "AI & LLM Integration",
    description: "Embedding smart generative agents, customized prompt engineering, parsing setups, and Gemini model pipelines directly into your operational apps.",
    icon: "Cpu",
    benefit: "Enhance decision engines and deliver contextual interactions in milliseconds."
  },
  {
    id: "full-stack",
    title: "Next-Gen Web Apps",
    description: "Developing modern reactivity using React 19, motion animations, optimized Vite compilers, and reliable node microservices.",
    icon: "Globe",
    benefit: "High-octane page delivery, SEO-optimal content structure, and perfect desktop-to-mobile response."
  },
  {
    id: "startup-prototype",
    title: "MVP & Startup Prototypes",
    description: "Fast-tracking your startup concept from abstract storyboard or mock design to an impressive, high-fidelity responsive web demonstration ready for seed capital.",
    icon: "Rocket",
    benefit: "Immediate investor appeal and premium micro-interactions out of the box."
  },
  {
    id: "uiux-design",
    title: "Futuristic UI/UX Design",
    description: "Crafting beautiful dark-mode wireframes, neon visual queues, consistent typographic rhythm, and elegant interactive components.",
    icon: "Palette",
    benefit: "Elevate your tech product visually, immediately commanding trust and aesthetic premium status."
  }
];

export const projects: Project[] = [
  {
    id: "kvision",
    title: "KVision School Platform",
    description: "An ultra-premium, full-scale portal designed to optimize school management, streamline academic records, schedule lessons dynamically, and organize digital learning in a highly aesthetic dark control center.",
    technologies: ["React", "Tailwind CSS", "Node.js", "Express", "Recharts"],
    imageUrl: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&w=800&q=80",
    liveUrl: "#",
    githubUrl: "https://github.com/Naveen-Rajpoot/KVision-School-Platform",
    featured: true,
    category: "systems"
  },
  {
    id: "ai-learning",
    title: "AI Learning Assistant",
    description: "An adaptive educational companion that integrates with Gemini to automatically break down lengthy core textbooks, generate active-recall flashcard decks, and tutor students through complex STEM problems.",
    technologies: ["Python", "PyTorch", "React", "Gemini API", "Tailwind"],
    imageUrl: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80",
    liveUrl: "#",
    githubUrl: "https://github.com/Naveen-Rajpoot/AI-Learning-Assistant",
    featured: true,
    category: "ai"
  },
  {
    id: "startup-landing",
    title: "Futuristic Startup Landing Page",
    description: "A gorgeous, high-fidelity promotional website for a futuristic tech startup. Implemented custom WebGL background animations, tilt hover cards, scroll-triggered text revelations, and elegant magnetic actions.",
    technologies: ["Next.js", "Framer Motion", "Tailwind CSS", "Lucide Icons"],
    imageUrl: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80",
    liveUrl: "#",
    githubUrl: "https://github.com/Naveen-Rajpoot/Startup-Landing-Page",
    featured: true,
    category: "web"
  },
  {
    id: "ai-chatbot",
    title: "Personal AI Chatbot",
    description: "An intelligent context-aware personal representative containing custom memory modules. Features a stunning glassmorphic sliding interface, typing indicator pulses, and full chat log persistence.",
    technologies: ["React", "Gemini-3.5-Flash", "Express", "Vite", "Motion"],
    imageUrl: "https://images.unsplash.com/photo-1531747118685-ca8fa6e08806?auto=format&fit=crop&w=800&q=80",
    liveUrl: "#",
    githubUrl: "https://github.com/Naveen-Rajpoot/Personal-AI-Chatbot",
    featured: false,
    category: "ai"
  },
  {
    id: "student-manage",
    title: "Student Management System",
    description: "A professional and highly detailed academic CRM. Facilitates batch editing of student documents, computes automatic grading scales, projects performance curves, and exports clean PDF statements.",
    technologies: ["TypeScript", "Vite", "Tailwind CSS", "Local Storage"],
    imageUrl: "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&w=800&q=80",
    liveUrl: "#",
    githubUrl: "https://github.com/Naveen-Rajpoot/Student-Management-System",
    featured: false,
    category: "systems"
  }
];

export const certifications: Certification[] = [
  {
    name: "Neural Networks and Deep Learning",
    issuer: "Independent Deep Learning Academics",
    date: "Aug 2024",
    image: "https://images.unsplash.com/photo-1544256718-3bcf237f3974?auto=format&fit=crop&w=150&q=80"
  },
  {
    name: "Full Stack Web Development Professional",
    issuer: "Global Software Engineering League",
    date: "May 2024",
    image: "https://images.unsplash.com/photo-1510915228340-29c85a43dcfe?auto=format&fit=crop&w=150&q=80"
  },
  {
    name: "Mathematical Foundations of Machine Learning",
    issuer: "JEE Mathematics Enrichment Club",
    date: "Nov 2023",
    image: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=150&q=80"
  }
];

export const achievements: Achievement[] = [
  {
    title: "Math Olympiad Junior ranker",
    description: "Ranked in top percentile for advanced logical reasoning and analytical algebra.",
    badge: "🏆 Olympiad Medalist",
    date: "2023"
  },
  {
    title: "AI Hackathon Innovator Award",
    description: "Awarded top honor for implementing real-time PDF textbook ingestion in the AI Learning co-pilot.",
    badge: "⚡ Hackathon Champion",
    date: "2024"
  },
  {
    title: "Elite Coding League Elite Tier",
    description: "Outstanding rating on logical algorithm optimization and memory safety puzzles.",
    badge: "💻 Master Coder",
    date: "2025"
  }
];

export const startupVision = {
  narrative: "Naveen's startup vision lies at the intersection of Adaptive AI Tutors, Low-latency Generative Pipelines, and Decentralized Learning Tools. Believing that traditional models fail to scale, Naveen intends to build software that creates real-time custom curricula, adapting precisely to a user's rapid cognitive patterns, making top-tier technical training available to all globally.",
  values: [
    { title: "Hyper-Personalization", desc: "No two thinkers process algorithms alike. AI must shape-shift to mirror individual learner states." },
    { title: "Lightning Low-Latency", desc: "Interactive intelligence is compromised by lag. Millisecond response is our design bedrock." },
    { title: "Aesthetic Inspiration", desc: "Beautiful developer design is a utility, not a decoration. Premium design breeds creative persistence." }
  ]
};

export const testimonials: Testimonial[] = [
  {
    name: "Prakash Rajpoot",
    role: "Senior Engineering Director",
    company: "Vellore Tech Labs",
    quote: "Naveen possesses an outstanding capacity to merge extreme academic rigor (like JEE level math) with prompt full-scale web product development. The KVision School Platform has proven to be incredibly advanced.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80"
  },
  {
    name: "Aanya Sharma",
    role: "Full-Stack Dev Lead",
    company: "EduAI Foundation",
    quote: "Building full-stack React projects that utilize GenAI models without a year-long production delay is Naveen's trademark. His visual polish and code separation techniques exceed industry standards.",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80"
  }
];

export const blogPosts: BlogPost[] = [
  {
    title: "Optimizing Vite compilers for massive local applications",
    excerpt: "Learn how we eliminated rendering glitches and structured component logic to build beautiful fluid canvases without dropping below 60fps.",
    date: "Jun 10, 2026",
    readTime: "5 min read",
    tags: ["React", "Vite", "Performance"],
    slug: "optimizing-vite"
  },
  {
    title: "Applying JEE Math logic to Deep Learning Optimization",
    excerpt: "How coordinate geometry vector calculations and multi-variable integration help demystify backend stochastic gradient descent pipelines.",
    date: "May 25, 2026",
    readTime: "7 min read",
    tags: ["Mathematics", "Machine Learning", "JEE"],
    slug: "jee-math-deep-learning"
  },
  {
    title: "The Architecture of a Premium Glassmorphic UI Dashboard",
    excerpt: "Tips on balancing negative backdrop-blur filters, dynamic shadows, and high-contrast typography in dark mode.",
    date: "Mar 12, 2026",
    readTime: "4 min read",
    tags: ["UI/UX", "Tailwind", "CSS"],
    slug: "glassmorphic-ui-architecture"
  }
];

export const galleryImages = [
  {
    title: "Workspace Setup",
    desc: "Optimized desk layout configured with dual terminal rails and hardware testing modules.",
    url: "https://images.unsplash.com/photo-1547082299-de196ea013d6?auto=format&fit=crop&w=800&q=80"
  },
  {
    title: "Brainstorming AI Canvas",
    desc: "Drawing flowcharts for neural network weights and custom memory models for chatbots.",
    url: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80"
  },
  {
    title: "JEE Preparation Logics",
    desc: "Solving physical chemistry and calculus matrices at 5:00 AM.",
    url: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=800&q=80"
  },
  {
    title: "KVision Launch Keynotes",
    desc: "Live testing statistics for management dashboard latency.",
    url: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80"
  }
];

export const faqs = [
  {
    q: "How do you balance high-level software development with intense JEE preparation?",
    a: "It's all about logical synergy. The advanced problem-solving, deep coordinate calculative skills, and analytical disciplines required for the JEE sharpen my algorithmic performance in computer science, and coding acts as a creative sandbox where logic translates into direct reality."
  },
  {
    q: "Can I hire you to develop a technical product prototype for our tech startup?",
    a: "Absolutely! I specialize in developing high-fidelity prototypes (full-stack MVPs with modern glassmorphism UI, interactive charts, and real LLM triggers) which are ready to present to partners or angels."
  },
  {
    q: "What is your main technology stack of choice for production?",
    a: "For the frontend, React, NextJS, TypeScript, and Tailwind are my primary tools. For backends, I prefer Node with Express, Python (especially for deep NLP or computer vision pipelines), and cloud-hosted API architectures."
  }
];
