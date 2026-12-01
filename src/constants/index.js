export const myProjects = [
  {
    id: 1,
    category: "Developer Platform",
    title: "UIVerse Hub",
    description:
      "A platform for developers and designers to share, discover, preview, download, and bookmark reusable UI components.",
    subDescription: [
      "Built an organized component-sharing experience focused on making reusable UI easier to discover.",
    ],
    links: [
      { label: "GitHub", href: "https://github.com/ayushjoshi-dehub/UIVerse-Hub" },
    ],
    tags: [{ id: 1, name: "TypeScript" }],
  },
  {
    id: 2,
    category: "Messaging Application",
    title: "Bulbul",
    description:
      "A web-based messaging application built to support real-time communication between users.",
    subDescription: [
      "Deployed the application for users to try online.",
    ],
    links: [
      { label: "GitHub", href: "https://github.com/ayushjoshi-dehub/bulbul" },
      { label: "Live application", href: "https://bulbul-v1fe.onrender.com" },
    ],
    tags: [{ id: 1, name: "Web Development" }, { id: 2, name: "Messaging" }],
  },
  {
    id: 3,
    category: "Full-Stack Application",
    title: "Social Media Application",
    description:
      "A social web application built with Node.js, Express, MongoDB, and Mongoose, with authentication, server-rendered views, and profile image uploads.",
    subDescription: [
      "Implemented JWT authentication, EJS views, and image uploads with Multer.",
      "Also developed a separate Vite-based version of the social application.",
    ],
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
    id: 4,
    category: "Travel Platform",
    title: "Anthola Tours and Travel",
    description:
      "A travel and tourism web application presenting tour packages and travel services, with responsive interfaces designed to improve the customer browsing experience.",
    subDescription: [
      "Designed and developed frontend interfaces for the company's tours and travel platform.",
      "Translated business requirements into functional web interfaces and digital experiences.",
    ],
    image: "/assets/projects/anthola.jpg",
    links: [
      {
        label: "GitHub",
        href: "https://github.com/ayushjoshi-dehub/Anthola-Tours-and-travel",
      },
      { label: "Live application", href: "https://antholatravels.vercel.app/" },
    ],
    tags: [
      { id: 1, name: "JavaScript" },
      { id: 2, name: "TypeScript" },
    ],
  },
  {
    id: 5,
    category: "AI Application",
    title: "RAG Implementation",
    description:
      "A retrieval-augmented generation application for finding relevant information in class notes.",
    subDescription: [
      "Explored document-based knowledge retrieval and large language model workflows.",
    ],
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
    id: 6,
    category: "Research",
    title: "Glacial Lake Hazard and Human Risk Assessment",
    description:
      "A multi-sensor geospatial framework in development to analyze glacial lake hazards and assess potential human risk in Nepal.",
    subDescription: [
      "Exploring Sentinel-1 SAR, Sentinel-2 optical imagery, MODIS, and ERA5 datasets for multi-temporal glacial lake analysis.",
      "Developing satellite-image processing workflows, monthly composites, and spatial analysis for lake monitoring.",
    ],
    tags: [
      { id: 1, name: "Remote Sensing" },
      { id: 2, name: "GIS" },
      { id: 3, name: "Python" },
      { id: 4, name: "Google Earth Engine" },
    ],
  },
  {
    id: 7,
    category: "Research",
    title: "Landslide Susceptibility Mapping",
    description:
      "A machine-learning framework in development for mapping landslide susceptibility in Ilam District, Nepal.",
    subDescription: [
      "Combining terrain, rainfall, land cover, soil, and landslide inventory data as spatial predictors.",
      "Applying Random Forest classification and preparing features from elevation, CHIRPS rainfall, and satellite-based land-cover datasets.",
    ],
    tags: [
      { id: 1, name: "Python" },
      { id: 2, name: "Machine Learning" },
      { id: 3, name: "GIS" },
      { id: 4, name: "Google Earth Engine" },
    ],
  },
  {
    id: 8,
    category: "Embedded & Automation",
    title: "PhotoBooth Printing Kiosk",
    description:
      "A Raspberry Pi-based photo and document printing kiosk concept for automating document photography and printing workflows.",
    subDescription: [
      "Explored camera integration, document processing, and automated kiosk functionality.",
    ],
    image: "/assets/projects/photobooth.jpg",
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
    category: "AI & Computer Vision",
    title: "Inertia Personal AI Assistant",
    description:
      "A Raspberry Pi-based personal assistant supporting voice interaction, text commands, and object- and face-recognition experiments.",
    subDescription: [
      "Explored local AI integration, speech processing, and hardware interaction.",
    ],
    image: "/assets/projects/inertia.jpg",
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
    category: "Game Development",
    title: "FOAM FURY & XT-Racing",
    description:
      "Browser-based games built with HTML and JavaScript, alongside experiments in interactive game development with Python and Pygame.",
    subDescription: [
      "Explore FOAM FURY online or visit the XT-Racing project.",
    ],
    image: "/assets/projects/space-game.jpg",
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
export const reviews = [
  {
    name: "aviskar",
    username: "@justxav",
    body: "I've never seen anything like this before. It's amazing. I love it.",
    img: "https://robohash.org/jack",
  },
  {
    name: "apil",
    username: "@apil saman",
    body: "I don't know what to say. I'm speechless. This is amazing.",
    img: "https://robohash.org/jill",
  },
  {
    name: "Himal",
    username: "@himaljoshi",
    body: "I'm at a loss for words. This is amazing. I love it.",
    img: "https://robohash.org/john",
  },
  {
    name: "Aaryan",
    username: "@aaryan_chand1",
    body: "This is hands down the best thing I've experienced. Highly recommend!",
    img: "https://robohash.org/alice",
  },
  {
    name: "Binarma",
    username: "@binarma_987",
    body: "Incredible work! The attention to detail is phenomenal.",
    img: "https://robohash.org/bob",
  },
  {
    name: " Ayusuh karn",
    username: "@karn123",
    body: "This exceeded all my expectations. Absolutely stunning!",
    img: "https://robohash.org/charlie",
  },
  {
    name: "aarogye",
    username: "@aarogye_12",
    body: "Simply breathtaking. The best decision I've made in a while.",
    img: "https://robohash.org/dave",
  },
  {
    name: "bikram",
    username: "@bikram_shah",
    body: "So glad I found this. It has changed the game for me.",
    img: "https://robohash.org/eve",
  },
];
