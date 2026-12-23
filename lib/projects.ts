import mediaxis from "@/public/mediaxis.png";
import portfolioDark from "@/public/portfolio-dark.png";
import portfolioLight from "@/public/portfolio-light.png";
import cleanspark from "@/public/cleanspark.png";
import blackfricaDark from "@/public/blackfrica-dark.png";
import blackfricaLight from "@/public/blackfrica-light.png";
import passlock from "@/public/passlock.png";
import jobrynthLight from "@/public/jobrynth-light.png";
import jobrynthDark from "@/public/jobrynth-dark.png";
import corveoLight from "@/public/corveo-light.png";
import corveoDark from "@/public/corveo-dark.png";
import { StaticImageData } from "next/image";

export type ProjectCategory = "Personal" | "Client" | "Open Source";

export type Project = {
  id: number;
  title: string;
  description: string;
  image: StaticImageData;
  imageLight?: StaticImageData;
  imageDark?: StaticImageData;
  tags: string[];
  link: string;
  github?: string;
  featured?: boolean;
  category: ProjectCategory;
};

export function getProjectImage(project: Project, isDark: boolean) {
  if (isDark) return project.imageDark ?? project.image;
  return project.imageLight ?? project.image;
}

export const projects: Project[] = [
  {
    id: 6,
    title: "Jobrynth",
    description:
      "A job search workspace that tracks applications, finds matched roles, and helps tailor resumes so every next step stays in one place.",
    image: jobrynthLight,
    imageLight: jobrynthLight,
    imageDark: jobrynthDark,
    tags: ["Next.js", "TypeScript", "Tailwind", "Framer Motion"],
    link: "https://jobrynth.com/",
    featured: true,
    category: "Personal",
  },
  {
    id: 1,
    title: "MediAxis",
    description:
      "A hospital management system that streamlines patient records, appointments, billing, and staff workflows through a unified dashboard.",
    image: mediaxis,
    tags: ["React", "Django", "PostgreSQL", "Tailwind", "Framer Motion"],
    link: "https://mediaxis-blue.vercel.app/",
    github: "https://github.com/MerlinTheWhiz/mediaxis",
    featured: true,
    category: "Personal",
  },
  {
    id: 7,
    title: "Corveo",
    description:
      "A business name checker that screens domain availability and US trademarks, then returns a scored report so you can see if a name is free to claim.",
    image: corveoLight,
    imageLight: corveoLight,
    imageDark: corveoDark,
    tags: ["Next.js", "TypeScript", "Tailwind", "Supabase"],
    link: "https://corveo.tech/",
    featured: true,
    category: "Client",
  },
  {
    id: 4,
    title: "Blackfrica",
    description:
      "A culturally-driven NFT marketplace spotlighting African digital art and creators, featuring curated collections, seamless wallet integration, and immersive animated UI.",
    image: blackfricaDark,
    imageLight: blackfricaLight,
    imageDark: blackfricaDark,
    tags: ["Next.js", "TypeScript", "Tailwind", "Framer Motion", "Web3"],
    link: "https://blackfrica.vercel.app/",
    github: "https://github.com/MerlinTheWhiz/Blackfrica",
    featured: true,
    category: "Client",
  },
  {
    id: 2,
    title: "Portfolio",
    description:
      "My personal portfolio showcasing selected projects, design experiments, and interactive UI with smooth animations.",
    image: portfolioDark,
    imageLight: portfolioLight,
    imageDark: portfolioDark,
    tags: ["Next.js", "Tailwind", "TypeScript", "Framer Motion"],
    link: "https://michaelanokam.vercel.app/",
    github: "https://github.com/MerlinTheWhiz/portfolio",
    category: "Personal",
  },
  {
    id: 3,
    title: "CleanSpark",
    description:
      "A clean energy product website showcase promoting sustainable solar solutions for African homes and businesses.",
    image: cleanspark,
    tags: ["Next.js", "TypeScript", "Tailwind", "GSAP"],
    link: "https://www.cleansparktechnologies.com/",
    github: "https://github.com/codeAKstan/CleanSpark",
    category: "Client",
  },
  {
    id: 5,
    title: "PassLock",
    description:
      "A secure desktop password manager built with Python and CustomTkinter. Store, manage, and retrieve your passwords locally with encrypted storage and a master password protecting everything.",
    image: passlock,
    tags: ["Python", "CustomTkinter", "Cryptography", "Pillow", "Pyperclip"],
    link: "https://x.com/michael_anokam/status/1943747817857597874",
    github: "https://github.com/MerlinTheWhiz/password-manager",
    category: "Personal",
  },
];
