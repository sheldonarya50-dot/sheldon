export type Project = {
  id: string; number: string; title: string; category: string; year: string;
  role: string; stack: string[]; image: string; challenge: string;
  solution: string; impact: string[]; demo: string; source: string;
};

export const projects: Project[] = [
  {
    id: "vision-sort", number: "01", title: "VISION / SORT", category: "COMPUTER VISION",
    year: "2025", role: "AI Engineer · Product Design",
    stack: ["Python", "YOLOv8", "OpenCV", "FastAPI"],
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1500&q=85",
    challenge: "A regional material recovery facility relied on manual sorting. Throughput fluctuated, quality checks were inconsistent, and operators had limited visibility into line performance.",
    solution: "A camera-first inspection system pairs edge inference with a lightweight event pipeline. The operator console surfaces class confidence, conveyor health, and review queues without interrupting the physical workflow.",
    impact: ["94.2% validation accuracy across 8 material classes", "31% less manual re-checking in pilot simulations", "Sub-120ms median inference on edge hardware"],
    demo: "https://example.com", source: "https://github.com"
  },
  {
    id: "field-notes", number: "02", title: "FIELD NOTES", category: "WEB ARCHITECTURE",
    year: "2025", role: "Full-stack Engineer",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Redis"],
    image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1500&q=85",
    challenge: "A distributed research team needed a dependable workspace for field observations, media, and structured reports across unreliable connections.",
    solution: "A modular application architecture separates content, identity, and media processing. Optimistic updates and resilient caching keep the writing flow responsive while background jobs handle heavy assets.",
    impact: ["2.4× faster report preparation in internal tests", "99.95% target service availability", "One searchable source of truth for field records"],
    demo: "https://example.com", source: "https://github.com"
  },
  {
    id: "relay-ops", number: "03", title: "RELAY / OPS", category: "AUTOMATION SYSTEMS",
    year: "2024", role: "Automation Engineer",
    stack: ["Node.js", "Python", "MQTT", "Docker"],
    image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1500&q=85",
    challenge: "Operational teams were coordinating repetitive hand-offs through spreadsheets and chat, creating blind spots around ownership and task status.",
    solution: "Event-driven workflows connect equipment signals to a central task queue. Rules remain inspectable, retries are explicit, and every state transition is recorded for audit.",
    impact: ["42% fewer manual hand-offs in a controlled pilot", "Clear event history and retry visibility", "Reduced time spent on routine status checks"],
    demo: "https://example.com", source: "https://github.com"
  },
  {
    id: "monolith-study", number: "04", title: "MONOLITH STUDY", category: "INTERACTIVE / 3D",
    year: "2024", role: "Creative Technologist",
    stack: ["React", "Three.js", "R3F", "GLSL"],
    image: "https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1500&q=85",
    challenge: "Translate architectural massing and spatial rhythm into a digital experience that feels tactile rather than like a conventional product landing page.",
    solution: "A real-time scene uses restrained materials, deliberate lighting, and scroll-linked composition. The interface treats typography and geometry as equal parts of the same system.",
    impact: ["60fps target on modern desktop devices", "Adaptive quality for smaller screens", "Reusable scene and interaction primitives"],
    demo: "https://example.com", source: "https://github.com"
  }
];

export const skills = [
  { name: "React / Next.js", category: "Frontend", level: "ADVANCED" },
  { name: "TypeScript", category: "Frontend", level: "ADVANCED" },
  { name: "Three.js / R3F", category: "Frontend", level: "ADVANCED" },
  { name: "Tailwind CSS", category: "Frontend", level: "ADVANCED" },
  { name: "Python", category: "Backend", level: "ADVANCED" },
  { name: "FastAPI", category: "Backend", level: "ADVANCED" },
  { name: "PostgreSQL", category: "Backend", level: "WORKING" },
  { name: "Node.js", category: "Backend", level: "ADVANCED" },
  { name: "OpenCV", category: "AI / CV", level: "ADVANCED" },
  { name: "YOLO", category: "AI / CV", level: "WORKING" },
  { name: "PyTorch", category: "AI / CV", level: "WORKING" },
  { name: "Docker", category: "Infrastructure", level: "ADVANCED" },
  { name: "GitHub Actions", category: "Infrastructure", level: "WORKING" },
  { name: "Linux", category: "Infrastructure", level: "ADVANCED" }
];

export const experience = [
  { period: "2023 — NOW", role: "Independent Creative Technologist", company: "Studio Practice", detail: "Building digital products and experimental interfaces across web architecture, computer vision, and automation. Lead discovery, prototyping, implementation, and technical delivery." },
  { period: "2021 — 2023", role: "Software Engineer", company: "Northstar Digital", detail: "Developed internal platforms and customer-facing applications. Introduced typed API contracts, reusable UI patterns, and automated deployment workflows." },
  { period: "2020 — 2021", role: "Computer Vision Research Assistant", company: "Applied Systems Lab", detail: "Prototyped image-processing pipelines, prepared datasets, evaluated model performance, and translated research experiments into reproducible demos." }
];
