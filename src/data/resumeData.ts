export const credentials = [
  { icon: 'academic', title: 'B.S. Computer Science', description: 'Saint Louis University | Class of 2027 (GPA 3.53)' },
  { icon: 'award', title: 'Smart City Challenge', description: 'Certified Participant, 2024' },
  { icon: 'certificate', title: 'AI Development Track', description: 'Specialization Certificate' },
];

export interface TimelineEntry {
  period: string;
  title: string;
  organization: string;
  category: 'Education' | 'Certification' | 'Engineering';
  summary: string;
  highlights: string[];
}

export const timelineMilestones: TimelineEntry[] = [
  {
    period: '2026',
    title: 'Cross-Domain Open-Source & Systems Builds',
    organization: 'Independent Engineering · GitHub',
    category: 'Engineering',
    summary:
      'Built and shipped practical tools spanning Android networking, regional web GIS, hardware companion utilities, and notebook workflow builders.',
    highlights: [
      'Tether: Android-first Flutter SSH/SFTP client with VT100 terminal emulation and embedded Tailscale networking.',
      'geoCradle: React, Vite, and Leaflet web mapping app covering 13 Cordillera watersheds with PMTiles and Supabase.',
      'Nooble & rUNOdeck: Open-source web/desktop tools published directly on GitHub with documented workflows.',
    ],
  },
  {
    period: '2025 – 2026',
    title: 'Distributed Routing & Desktop Automation Systems',
    organization: 'Saint Louis University Coursework & Tooling',
    category: 'Engineering',
    summary:
      'Focused on concurrent backend services, containerized multi-service deployment, and OS-level Windows workflow tooling.',
    highlights: [
      'Campus Navigator CS312: Docker Compose architecture combining Go, Node.js, PHP, and MySQL with a mutex-safe Dijkstra routing service.',
      'MultiTask ContextSwitch: Python and PyQt6 Windows desktop monitor using Win32 APIs and global hotkeys.',
      'OpenCode DevContainer Setup: Reproducible non-root Docker and VS Code Dev Containers environment guide.',
    ],
  },
  {
    period: '2024',
    title: 'Smart City Challenge & AI Development Track',
    organization: 'Certifications & Applied Prototyping',
    category: 'Certification',
    summary:
      'Completed applied competition work and structured AI coursework alongside foundational computer vision experiments.',
    highlights: [
      'Smart City Challenge (2024): Certified Participant.',
      'AI Development Track: Earned Specialization Certificate.',
      'Built a Python/OpenCV CNN hand-gesture classification prototype in Google Colab.',
    ],
  },
  {
    period: '2023 – 2027',
    title: 'Bachelor of Science in Computer Science',
    organization: 'Saint Louis University · Baguio City, Philippines',
    category: 'Education',
    summary:
      'Undergraduate CS student (Expected Graduation: June 2027, GPA 3.53) specializing in systems software, backend architecture, and full-stack web engineering.',
    highlights: [
      'Core coursework: Data Structures & Algorithms, Operating Systems, Database Management Systems, Computer Networks, Software Engineering.',
    ],
  },
];

export const resumeData = {
  personalInfo: {
    name: "Narciso III Javier",
    title: "Computer Science Student",
    titleAnimated: [
      "Aspiring Software Engineer",
      "Aspiring Systems & Go Developer",
      "Aspiring Full-Stack Developer",
    ],
    location: "Baguio City, Philippines",
    phone: "+63-976-451-1638",
    email: "renzoj156@gmail.com",
    linkedin: "https://www.linkedin.com/in/narcisoiii-javier/",
    github: "https://github.com/narcisoJavier",
  },
  education: {
    university: "Saint Louis University",
    degree: "Bachelor of Science in Computer Science",
    gpa: "3.53",
    classOf: "2027",
    expectedGraduation: "June 2027",
  },
  skills: {
    programming: [
      "Go",
      "Python",
      "TypeScript",
      "JavaScript (ES6+)",
      "Dart",
      "C++",
      "Node.js",
      "PHP",
      "SQL",
    ],
    frameworks: [
      "Next.js",
      "React",
      "Flutter",
      "PyQt6",
      "Leaflet.js",
      "Vite",
      "Tailwind CSS",
    ],
    infrastructure: [
      "Docker",
      "Docker Compose",
      "Linux / Bash",
      "Git & GitHub",
      "VS Code Dev Containers",
      "Supabase",
      "MySQL",
    ],
    coreCompetencies: [
      "Systems Programming",
      "Containerization & Microservices",
      "Network Protocols (SSH / SFTP)",
      "Geospatial Mapping (GIS)",
      "Desktop Automation",
      "REST APIs & Algorithms",
    ],
  },
  skillDescriptions: {
    "Go": "Statically typed systems language used for concurrent microservices and mutex-protected Dijkstra shortest-path routing.",
    "Python": "Used for Windows desktop automation with PyQt6, computer vision prototyping, and backend scripting.",
    "TypeScript": "Used across React and Next.js applications for strict interfaces, API contracts, and UI state safety.",
    "JavaScript (ES6+)": "Client-side web engineering, interactive geospatial map layers in Leaflet, and API integrations.",
    "Dart": "Used with Flutter to build Tether, an Android-first SSH and SFTP server client with VT100 terminal support.",
    "C++": "Used in computer science coursework for data structures, memory fundamentals, and algorithm analysis.",
    "Node.js": "JavaScript runtime used for lightweight API gateways, tooling scripts, and multi-service backends.",
    "PHP": "Server-side scripting used in full-stack web modules and multi-service coursework integrations.",
    "SQL": "Relational schema modeling, initialization scripts, and query design in MySQL and PostgreSQL (Supabase).",
    "Next.js": "App Router React framework used for server-rendered pages, API routes, and Vercel production deploys.",
    "React": "Component-driven web UI architecture used in geoCradle and interactive client applications.",
    "Flutter": "Cross-platform mobile UI toolkit used to ship the Tether SSH/Tailscale mobile terminal client.",
    "PyQt6": "Python desktop GUI toolkit used for system-tray workflow automation and focus-switching tools.",
    "Leaflet.js": "Open-source mapping library paired with GeoJSON and PMTiles for regional watershed exploration.",
    "Vite": "Fast frontend bundler powering the geoCradle single-page GIS application.",
    "Tailwind CSS": "Utility-first CSS framework used to enforce consistent spacing, type scales, and responsive layouts.",
    "Docker": "Container platform used to isolate development environments and package independent backend services.",
    "Docker Compose": "Multi-container orchestration used for local service networking across Go, Node.js, PHP, and MySQL.",
    "Linux / Bash": "Shell scripting, Linux system tooling, and server administration workflows.",
    "Git & GitHub": "Version control, pull-request workflows, and GitHub Actions automation.",
    "VS Code Dev Containers": "Reproducible isolated container workspaces documented with non-root security boundaries.",
    "Supabase": "Hosted PostgreSQL backend and data layer used in geoCradle for regional boundary metadata.",
    "MySQL": "Relational database backing the containerized Campus Navigator CS312 platform.",
    "Systems Programming": "Building software that talks reliably to OS APIs, sockets, and network layers.",
    "Containerization & Microservices": "Separating routing, gateway, and persistence layers for reproducible deployments.",
    "Network Protocols (SSH / SFTP)": "Client-side encrypted terminal sessions, file transfer, port forwarding, and Tailscale mesh networking.",
    "Geospatial Mapping (GIS)": "Rendering vector tiles, GeoJSON boundaries, and watershed datasets in the browser.",
    "Desktop Automation": "Monitoring OS window states and binding global hotkeys via Win32 APIs.",
    "REST APIs & Algorithms": "Implementing graph-routing endpoints such as Dijkstra shortest-path queries with access rules.",
  } as Record<string, string>,
  projects: [
    {
      id: "tether",
      repoName: "Tether",
      title: "Tether",
      role: "Mobile & Systems Developer",
      description:
        "An Android-first Flutter app for SSH and mesh-terminal workflows, combining a Dart SSH client, VT100 terminal, SFTP, port forwarding, and embedded Tailscale networking.",
      link: "https://github.com/narcisoJavier/Tether",
    },
    {
      id: "geocradle",
      repoName: "geoCradle",
      title: "geoCradle",
      role: "Full-Stack GIS Developer",
      description:
        "A React and Vite web mapping application for exploring 13 major watersheds and administrative boundaries across the Cordillera Administrative Region, built for DENR-oriented environmental analysis.",
      link: "https://github.com/narcisoJavier/geoCradle",
    },
    {
      id: "campus-nav",
      repoName: "WebDev_Campus-Navigator_CS312",
      title: "Campus Navigator CS312",
      role: "Backend & Systems Developer",
      description:
        "A Docker Compose campus-navigation system organized as Go, Node.js, and PHP services. Its Go service implements Dijkstra shortest-path routing with role-based access and accessibility rules.",
      link: "https://github.com/narcisoJavier/WebDev_Campus-Navigator_CS312",
    },
    {
      id: "multitask-contextswitch",
      repoName: "MultiTask_ContextSwitch",
      title: "MultiTask ContextSwitch",
      role: "Python Desktop Developer",
      description:
        "A Python and PyQt6 Windows workflow automator that monitors generation state in AI browser apps and manages target-window focus. Currently labeled in development.",
      link: "https://github.com/narcisoJavier/MultiTask_ContextSwitch",
    },
    {
      id: "hand-sign-recognition",
      repoName: null,
      title: "Hand Sign Recognition CNN",
      role: "Computer Vision Prototype",
      description:
        "A convolutional neural network (CNN) prototype built in Python on Google Colab that classifies basic hand gesture signs from webcam frames.",
      link: "https://colab.research.google.com/drive/1JtmdmGKfQzO4xnSUnl4rRVXulx5v6TJG?usp=sharing",
    },
    {
      id: "opencode-setup",
      repoName: "OpenCode-VSCode-Setup",
      title: "OpenCode DevContainer Setup",
      role: "Tooling & Environment Setup",
      description:
        "A Docker and VS Code Dev Containers setup guide for running OpenCode in an isolated terminal environment with documented reproducibility and security boundaries.",
      link: "https://github.com/narcisoJavier/OpenCode-VSCode-Setup",
    },
  ],
};
