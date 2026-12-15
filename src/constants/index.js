export const SITE_META = {
  name: "Ayush Joshi",
  role: "Computer Engineering Student & Full-Stack Developer",
  location: "Kathmandu, Nepal",
  email: "joshiayush067@gmail.com",
  whatsappUrl:
    "https://wa.me/?text=Hi%20Ayush%2C%20I%20visited%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20project.",
  canonicalUrl: "https://joshiayush.com.np",
  availability: "Open for freelance, 2027",
  targetClients: "Startups & small businesses needing websites, web apps, and AI features",
};

export const myProjects = [
  {
    id: 1,
    featured: true,
    domain: "Web",
    category: "Travel Platform",
    title: "Anthola Tours and Travel",
    role: "Frontend Developer & UI Designer",
    problem:
      "Tour packages and travel services needed a trustworthy, mobile-ready site that guides customers smoothly from destination discovery to inquiry.",
    process:
      "Translated business requirements into structured tour cards, responsive mobile layouts, and clear service/inquiry pathways.",
    solution:
      "Designed and shipped a fast, responsive tourism platform built with modern TypeScript and clean customer-facing interfaces.",
    result:
      "Live production site on Vercel improving package browsing clarity across desktop and mobile.",
    description:
      "A travel and tourism web application presenting tour packages and travel services, with responsive interfaces designed to improve the customer browsing experience.",
    subDescription: [
      "Designed and developed frontend interfaces for the company's tours and travel platform.",
      "Translated business requirements into functional web interfaces and digital experiences.",
    ],
    image: "/assets/projects/anthola.webp",
    links: [
      {
        label: "GitHub",
        href: "https://github.com/ayushjoshi-dehub/Anthola-Tours-and-travel",
      },
      { label: "Live application", href: "https://antholatravels.vercel.app/" },
    ],
    tags: [
      { id: 1, name: "TypeScript" },
      { id: 2, name: "JavaScript" },
      { id: 3, name: "Responsive UI" },
    ],
  },
  {
    id: 2,
    featured: true,
    domain: "Web",
    category: "Messaging Application",
    title: "Bulbul",
    role: "Full-Stack Developer",
    problem:
      "Teams and small communities need instant, friction-free browser chat without heavy setup or cluttered dashboards.",
    process:
      "Engineered low-latency real-time message delivery, responsive chat threads, and deployed an open testing instance.",
    solution:
      "Built and shipped a real-time web messaging application supporting instant multi-user conversations.",
    result:
      "Live deployment on Render enabling real-time browser messaging with zero install.",
    description:
      "A web-based messaging application built to support real-time communication between users.",
    subDescription: [
      "Deployed the application for users to try online.",
    ],
    image: "/assets/projects/bulbul.webp",
    links: [
      { label: "GitHub", href: "https://github.com/ayushjoshi-dehub/bulbul" },
      { label: "Live application", href: "https://bulbul-v1fe.onrender.com" },
    ],
    tags: [
      { id: 1, name: "Web Development" },
      { id: 2, name: "Real-Time Messaging" },
    ],
  },
  {
    id: 3,
    featured: true,
    domain: "Web",
    category: "Developer Platform",
    title: "UIVerse Hub",
    role: "Full-Stack Developer & UI Designer",
    problem:
      "Developers lose hours rebuilding recurring UI patterns without one organized place to preview, bookmark, and grab clean components.",
    process:
      "Structured a categorized component taxonomy, live preview containers, and bookmarking flows in TypeScript.",
    solution:
      "Built a searchable developer component platform for sharing, previewing, downloading, and bookmarking reusable UI.",
    result:
      "Centralized reusable UI blocks into an organized hub that accelerates frontend prototyping.",
    description:
      "A platform for developers and designers to share, discover, preview, download, and bookmark reusable UI components.",
    subDescription: [
      "Built an organized component-sharing experience focused on making reusable UI easier to discover.",
    ],
    image: "/assets/projects/uiverse-hub.webp",
    links: [
      { label: "GitHub", href: "https://github.com/ayushjoshi-dehub/UIVerse-Hub" },
    ],
    tags: [
      { id: 1, name: "TypeScript" },
      { id: 2, name: "UI Systems" },
    ],
  },
  {
    id: 4,
    featured: true,
    domain: "AI",
    category: "AI Application",
    title: "RAG Implementation",
    role: "AI & Full-Stack Engineer",
    problem:
      "Digging through scattered class notes and long PDFs slows down exam prep and technical research.",
    process:
      "Built document chunking, semantic retrieval, and LLM prompt grounding pipelines.",
    solution:
      "Implemented a TypeScript Retrieval-Augmented Generation app that locates exact note passages and synthesizes grounded answers.",
    result:
      "Turned static class notes into instant, source-backed natural-language search.",
    description:
      "A retrieval-augmented generation application for finding relevant information in class notes.",
    subDescription: [
      "Explored document-based knowledge retrieval and large language model workflows.",
    ],
    image: "/assets/projects/rag-app.webp",
    links: [
      {
        label: "GitHub",
        href: "https://github.com/ayushjoshi-dehub/RAG-implementation",
      },
    ],
    tags: [
      { id: 1, name: "TypeScript" },
      { id: 2, name: "RAG" },
      { id: 3, name: "LLMs" },
    ],
  },
  {
    id: 5,
    featured: false,
    domain: "Web",
    category: "Full-Stack Application",
    title: "Social Media Application",
    role: "Backend & Full-Stack Developer",
    problem:
      "Needed a complete, secure social backend supporting authentication, media uploads, and fast content rendering.",
    process:
      "Designed MongoDB/Mongoose schemas, JWT session protection, Multer file pipelines, plus a decoupled Vite frontend variant.",
    solution:
      "Built both an Express + EJS server-rendered app and a Vite client sharing clean REST API architecture.",
    result:
      "Delivered end-to-end JWT auth, user profiles, and image upload workflows across two architectures.",
    description:
      "A social web application built with Node.js, Express, MongoDB, and Mongoose, with authentication, server-rendered views, and profile image uploads.",
    subDescription: [
      "Implemented JWT authentication, EJS views, and image uploads with Multer.",
      "Also developed a separate Vite-based version of the social application.",
    ],
    image: "/assets/projects/social-app.webp",
    links: [
      {
        label: "GitHub",
        href: "https://github.com/ayushjoshi-dehub/express-nodejs-mongo-social-app",
      },
      { label: "Vite Social", href: "https://github.com/ayushjoshi-dehub/vite_social" },
    ],
    tags: [
      { id: 1, name: "JavaScript" },
      { id: 2, name: "Node.js" },
      { id: 3, name: "Express.js" },
      { id: 4, name: "MongoDB" },
      { id: 5, name: "JWT" },
      { id: 6, name: "Multer" },
    ],
  },
  {
    id: 6,
    featured: false,
    domain: "Research",
    category: "Research",
    title: "Glacial Lake Hazard and Human Risk Assessment",
    role: "Geospatial ML Researcher",
    problem:
      "Monitoring high-altitude glacial lake expansion requires fusing multi-sensor satellite data reliably over time.",
    process:
      "Combined Sentinel-1 SAR, Sentinel-2 optical, MODIS, and ERA5 climate datasets inside Google Earth Engine.",
    solution:
      "Developing automated monthly composite workflows and spatial risk-assessment pipelines for Nepal's glacial lakes.",
    result:
      "Ongoing multi-temporal remote sensing framework for hazard monitoring.",
    description:
      "A multi-sensor geospatial framework in development to analyze glacial lake hazards and assess potential human risk in Nepal.",
    subDescription: [
      "Exploring Sentinel-1 SAR, Sentinel-2 optical imagery, MODIS, and ERA5 datasets for multi-temporal glacial lake analysis.",
      "Developing satellite-image processing workflows, monthly composites, and spatial analysis for lake monitoring.",
    ],
    image: "/assets/projects/glacial-lake.webp",
    tags: [
      { id: 1, name: "Remote Sensing" },
      { id: 2, name: "GIS" },
      { id: 3, name: "Python" },
      { id: 4, name: "Google Earth Engine" },
    ],
  },
  {
    id: 7,
    featured: false,
    domain: "Research",
    category: "Research",
    title: "Landslide Susceptibility Mapping",
    role: "ML & GIS Researcher",
    problem:
      "Hill regions like Ilam District face recurring landslide risks requiring data-driven spatial susceptibility maps.",
    process:
      "Aggregated elevation, CHIRPS rainfall, soil, land-cover, and historical inventory features into a clean spatial predictor matrix.",
    solution:
      "Applied Random Forest classification over multi-source GIS and Earth Engine layers.",
    result:
      "Susceptibility mapping pipeline highlighting high-risk terrain zones in Ilam District.",
    description:
      "A machine-learning framework in development for mapping landslide susceptibility in Ilam District, Nepal.",
    subDescription: [
      "Combining terrain, rainfall, land cover, soil, and landslide inventory data as spatial predictors.",
      "Applying Random Forest classification and preparing features from elevation, CHIRPS rainfall, and satellite-based land-cover datasets.",
    ],
    image: "/assets/projects/landslide-map.webp",
    tags: [
      { id: 1, name: "Python" },
      { id: 2, name: "Machine Learning" },
      { id: 3, name: "GIS" },
      { id: 4, name: "Google Earth Engine" },
    ],
  },
  {
    id: 8,
    featured: false,
    domain: "Hardware",
    category: "Embedded & Automation",
    title: "PhotoBooth Printing Kiosk",
    role: "Embedded & Python Developer",
    problem:
      "Walk-up photo and document capture often requires manual file transfers and operator assistance.",
    process:
      "Integrated camera capture, automated image processing, and print spooling on Raspberry Pi hardware.",
    solution:
      "Built a self-contained kiosk workflow automating capture-to-print in a single guided flow.",
    result:
      "Working Raspberry Pi kiosk prototype eliminating manual steps between capture and print.",
    description:
      "A Raspberry Pi-based photo and document printing kiosk concept for automating document photography and printing workflows.",
    subDescription: [
      "Explored camera integration, document processing, and automated kiosk functionality.",
    ],
    image: "/assets/projects/photobooth.webp",
    links: [
      { label: "GitHub", href: "https://github.com/ayushjoshi-dehub/PhotoBooth" },
    ],
    tags: [
      { id: 1, name: "Python" },
      { id: 2, name: "Raspberry Pi" },
    ],
  },
  {
    id: 9,
    featured: false,
    domain: "AI",
    category: "AI & Computer Vision",
    title: "Inertia Personal AI Assistant",
    role: "AI & Hardware Engineer",
    problem:
      "Wanted a local, hardware-integrated assistant capable of voice, text, and visual recognition.",
    process:
      "Connected speech input/output, text command routing, and computer vision models on Raspberry Pi.",
    solution:
      "Created a modular Python assistant supporting voice commands, object detection, and face recognition experiments.",
    result:
      "Functional multi-modal personal assistant running on edge hardware.",
    description:
      "A Raspberry Pi-based personal assistant supporting voice interaction, text commands, and object- and face-recognition experiments.",
    subDescription: [
      "Explored local AI integration, speech processing, and hardware interaction.",
    ],
    image: "/assets/projects/inertia.webp",
    links: [
      { label: "GitHub", href: "https://github.com/ayushjoshi-dehub/inertia" },
    ],
    tags: [
      { id: 1, name: "Python" },
      { id: 2, name: "AI" },
      { id: 3, name: "Computer Vision" },
    ],
  },
  {
    id: 10,
    featured: false,
    domain: "Web",
    category: "Game Development",
    title: "FOAM FURY & XT-Racing",
    role: "Game & Interactive Web Developer",
    problem:
      "Exploring smooth 60fps input handling, collision physics, and game loops directly in the browser.",
    process:
      "Built responsive canvas game loops in JavaScript alongside Pygame mechanics experiments.",
    solution:
      "Shipped two playable browser titles—FOAM FURY and XT-Racing—hosted live for instant play.",
    result:
      "Two live, zero-install browser games demonstrating responsive frame pacing and physics.",
    description:
      "Browser-based games built with HTML and JavaScript, alongside experiments in interactive game development with Python and Pygame.",
    subDescription: [
      "Explore FOAM FURY online or visit the XT-Racing project.",
    ],
    image: "/assets/projects/space-game.webp",
    links: [
      {
        label: "FOAM FURY GitHub",
        href: "https://github.com/ayushjoshi-dehub/FOAM-FURY-web-game-",
      },
      { label: "Play FOAM FURY", href: "https://foamfury.netlify.app/" },
      { label: "XT-Racing", href: "https://xtracing.vercel.app/" },
    ],
    tags: [
      { id: 1, name: "JavaScript" },
      { id: 2, name: "HTML" },
      { id: 3, name: "Python" },
      { id: 4, name: "Pygame" },
    ],
  },
];

export const services = [
  {
    id: "01",
    icon: "layout",
    title: "Frontend & UI Engineering",
    summary:
      "Fast, accessible React and TypeScript interfaces with purposeful motion that guide users to action.",
    deliverables: ["Design systems", "Responsive web apps", "60fps micro-interactions"],
  },
  {
    id: "02",
    icon: "server",
    title: "Full-Stack Product Builds",
    summary:
      "End-to-end web applications from database schema and REST APIs to deployed production frontends.",
    deliverables: ["Node.js & Express", "MongoDB & SQL", "Auth & file pipelines"],
  },
  {
    id: "03",
    icon: "sparkles",
    title: "AI & RAG Integrations",
    summary:
      "Practical LLM workflows and document retrieval tools tailored around your team's real knowledge base.",
    deliverables: ["RAG pipelines", "Python & FastAPI", "Prompt & search UX"],
  },
  {
    id: "04",
    icon: "rocket",
    title: "Performance & Launch Polish",
    summary:
      "Auditing slow sites for Lighthouse 90+ speed, semantic SEO, clean accessibility, and conversion clarity.",
    deliverables: ["Core Web Vitals", "SEO & metadata", "Deployment & Docker"],
  },
];

export const proofPoints = [
  { value: "4+", label: "Years coding & shipping" },
  { value: "10+", label: "Software & AI projects" },
  { value: "4", label: "Live web deployments" },
  { value: "IITB", label: "Techfest Nepal team" },
];

export const techMarquee = [
  "TypeScript",
  "React",
  "Next.js / Vite",
  "Tailwind CSS",
  "Node.js",
  "Express",
  "MongoDB",
  "Python",
  "FastAPI",
  "Docker",
  "GSAP",
  "RAG & LLMs",
];

export const mySocials = [
  {
    name: "Github",
    href: "https://github.com/ayushjoshi-dehub",
    icon: "/assets/projects/socials/github.svg",
  },
  {
    name: "Linkedin",
    href: "https://www.linkedin.com/in/ayush-joshi-131052259",
    icon: "/assets/projects/socials/linkedIn.svg",
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/joshiayush78",
    icon: "/assets/projects/socials/instagram.svg",
  },
];

export const experiences = [
  {
    title: "Frontend Developer",
    job: "Anthola Tours and Travel",
    date: "2022 – Present",
    contents: [
      "Designed and developed frontend interfaces for the company's tours and travel platform.",
      "Built responsive layouts and website functionality to improve the customer browsing experience.",
      "Translated business requirements into functional web interfaces and digital experiences.",
    ],
  },
  {
    title: "Core Developer",
    job: "Advanced Robotics Club (ARC)",
    date: "2023 – Present",
    contents: [
      "Contributed to technical projects and collaborative engineering initiatives within the robotics club.",
      "Worked with teammates on technical problem-solving and project development.",
      "Represented Nepal at Techfest, IIT Bombay, as part of the ARC team.",
    ],
  },
];

export const education = [
  {
    title: "B.E. in Computer Engineering",
    job: "Advanced College of Engineering and Management",
    date: "2022 – Present",
    contents: [
      "Pursuing a bachelor's degree in Computer Engineering at Tribhuvan University, Nepal.",
    ],
  },
  {
    title: "Higher Secondary Education",
    job: "Little Angels'",
    date: "2020 – 2022",
    contents: [
      "Completed higher secondary education with a focus on science.",
    ],
  },
];
