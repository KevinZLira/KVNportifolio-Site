import behance from "./behance.json";
import studioDini from "./studio-dini.json";

export type ProjectCategory =
  | "DESIGN"
  | "VIDEO"
  | "MOTION"
  | "BRANDING"
  | "EXPERIMENTAL";

export interface ProjectImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface ProjectSection {
  id: string;
  title: string;
  description: string;
  sourceUrl: string;
  year: number;
  kind: string;
  tools: string[];
  images: ProjectImage[];
  videos: string[];
}

export interface Project {
  id: string; // "007"
  slug: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  year: number;
  tools: string[];
  description: string;
  accent: string;
  yearLabel?: string;
  cover: ProjectImage;
  sourceUrl: string;
  sections: ProjectSection[];
  credits?: { name: string; role: string; url?: string }[];
}

// Each Behance source retains its title, publication year and original media.
// Collective work also carries explicit team and publication credits.
export const projects: Project[] = [
  {
    id: "001",
    slug: "prateleira-infinita-rd-saude",
    title: "PRATELEIRA INFINITA",
    subtitle: "RD Saúde — identidade visual e aplicações",
    category: "BRANDING",
    year: 2026,
    tools: ["PHOTOSHOP", "ILLUSTRATOR"],
    description: behance[0].description,
    accent: "#6dffa8",
    cover: {
      src: "/images/projects/prateleira-infinita/cover.webp",
      alt: "Prateleira Infinita — identidade visual para RD Saúde",
      width: 800,
      height: 450,
    },
    sourceUrl: behance[0].sourceUrl,
    sections: [behance[0]],
  },
  {
    id: "002",
    slug: "artes-3d-brutalismo",
    title: "3D & BRUTALISMO",
    subtitle: "Uma coleção de estudos 3D e artes gráficas",
    category: "DESIGN",
    year: 2025,
    yearLabel: "2023–2025",
    tools: ["BLENDER", "ILLUSTRATOR"],
    description:
      "Uma coleção de explorações visuais: objetos e consoles em 3D, composições gráficas e artes brutalistas. Reúne PC Scifi, Lunoboy, Better experience for 3DS, CHROMA, Medusa X Perseu, Aristóteles e Affliction.",
    accent: "#ff2ec4",
    cover: {
      src: "/images/projects/lunoboy/cover.webp",
      alt: "Lunoboy — estudo de console portátil em 3D",
      width: 800,
      height: 450,
    },
    sourceUrl: "https://www.behance.net/kevinlira5",
    sections: behance.slice(1),
  },
  {
    id: "003",
    slug: "studio-dini",
    title: "STUDIO DINI",
    subtitle: "Identidade visual — projeto coletivo do estúdio",
    category: "BRANDING",
    year: 2026,
    tools: studioDini.tools,
    description: studioDini.description,
    accent: "#eabb39",
    cover: {
      src: "/images/projects/studio-dini/cover.webp",
      alt: "Studio Dini — marca do estúdio com símbolo amarelo",
      width: 800,
      height: 450,
    },
    sourceUrl: studioDini.sourceUrl,
    sections: [studioDini],
    credits: [
      { name: "Equipe Studio Dini", role: "Criação coletiva" },
      {
        name: "Pedro Aleixo",
        role: "Publicação original no Behance",
        url: "https://www.behance.net/pedroaleixo3",
      },
    ],
  },
];

export const categories: (ProjectCategory | "ALL")[] = ["ALL", "DESIGN", "BRANDING"];

export function getProjectBySlug(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export function getAdjacentProjects(slug: string) {
  const idx = projects.findIndex((p) => p.slug === slug);
  const prev = projects[(idx - 1 + projects.length) % projects.length];
  const next = projects[(idx + 1) % projects.length];
  return { prev, next };
}
