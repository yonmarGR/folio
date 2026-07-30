import { Project } from "@/types";

// Base project data without language-specific content
const projectsData = [
  {
    id: 'invoice',
    titleKey: 'project.invoice.title',
    descKey: 'project.invoice.desc',
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "PrismaORM"],
    demoLink: "https://invoice-credential.vercel.app/",
    image: "/projects/projectInvoice.png",
  },
  {
    id: 'weather',
    titleKey: 'project.weather.title',
    descKey: 'project.weather.desc',
    technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
    demoLink: "https://weather-info-bhhz.vercel.app/",
    image: "/projects/projectWeather.png",
  },
  {
    id: 'memory',
    titleKey: 'project.memory.title',
    descKey: 'project.memory.desc',
    technologies: ["React 19", "CSS3"],
    demoLink: "https://memory-card-xi-azure.vercel.app/",
    image: "/projects/projectCardGame.png",
  },
  {
    id: 'crypto',
    titleKey: 'project.crypto.title',
    descKey: 'project.crypto.desc',
    technologies: ["React 19", "CSS3"],
    demoLink: "https://crypto-api-pi-one.vercel.app/",
    image: "/projects/projectCrypto.png",
  },
];

// Helper function to get projects with translations
export const getProjects = (t: (key: string) => string): Project[] => {
  return projectsData.map(project => ({
    title: t(project.titleKey),
    description: t(project.descKey),
    technologies: project.technologies,
    demoLink: project.demoLink,
    image: project.image,
  }));
};

// For backward compatibility, you can keep the original export
// but it's better to use the getProjects function in your components
export const projects: Project[] = projectsData.map(project => ({
  title: project.titleKey, // This will be a key, not the actual title
  description: project.descKey, // This will be a key, not the actual description
  technologies: project.technologies,
  demoLink: project.demoLink,
  image: project.image,
}));