import behance from "./behance.json";
import studioDini from "./studio-dini.json";
import brandingDocuments from "./branding-documents.json";
import kvnSite from "./kvn-os.json";

export type ProjectCategory =
  | "3D"
  | "WEB"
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
  sourceUrl?: string;
  sourceLabel?: string;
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
  imageBackground?: "white";
  cover: ProjectImage;
  sourceUrl?: string;
  sourceLabel?: string;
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
    imageBackground: "white",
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
    slug: "estudos-3d",
    title: "3D",
    subtitle: "Modelagem, renderização e design de produto",
    category: "3D",
    year: 2025,
    tools: ["BLENDER"],
    description:
      "Estudos de modelagem, renderização e design de produto em 3D. Reúne PC Scifi, Lunoboy e Better experience for 3DS.",
    accent: "#ff2ec4",
    cover: {
      src: "/images/projects/lunoboy/cover.webp",
      alt: "Lunoboy — estudo de console portátil em 3D",
      width: 800,
      height: 450,
    },
    sourceUrl: "https://www.behance.net/kevinlira5",
    sections: behance.filter((section) => section.kind === "3D"),
  },
  {
    id: "003",
    slug: "brutalismo",
    title: "BRUTALISMO",
    subtitle: "Artes gráficas, tipografia e composições experimentais",
    category: "DESIGN",
    year: 2023,
    tools: ["ILLUSTRATOR"],
    description:
      "Uma coleção de artes gráficas e explorações brutalistas. Reúne CHROMA, Medusa X Perseu, Aristóteles e seu pensamento empírico e Affliction.",
    accent: "#ffd23f",
    cover: {
      src: "/images/projects/affliction/01.webp",
      alt: "Affliction — composição gráfica brutalista",
      width: 1400,
      height: 600,
    },
    sourceUrl: "https://www.behance.net/kevinlira5",
    sections: behance.filter((section) => section.kind === "DESIGN"),
  },
  {
    id: "004",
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
  {
    id: "005",
    slug: "kvn-os",
    title: "KVN_OS",
    subtitle: "Design e desenvolvimento deste portfólio",
    category: "WEB",
    year: 2026,
    tools: ["REACT", "TYPESCRIPT", "CSS", "GSAP"],
    description: kvnSite.description,
    accent: "#80f425",
    cover: {
      src: "/images/projects/kvn-os/cover.webp",
      alt: "KVN_OS — página inicial do portfólio de Kevin Lira",
      width: 800,
      height: 450,
    },
    sourceUrl: "https://kvnarchive.vercel.app/",
    sourceLabel: "VISITAR O SITE ↗",
    sections: [kvnSite],
  },
  {
    id: "006",
    slug: "koakatu",
    title: "KOAKATU",
    subtitle: "Identidade visual para a culinária do Norte do Brasil",
    category: "BRANDING",
    year: 2024,
    tools: ["ILLUSTRATOR"],
    description: brandingDocuments.koakatu.identity.description,
    accent: "#1d9f8b",
    cover: {
      src: "/images/projects/koakatu/cover.webp",
      alt: "Koakatu — identidade visual em verde e creme",
      width: 800,
      height: 450,
    },
    sections: [brandingDocuments.koakatu.identity, brandingDocuments.koakatu.mockups],
  },
  {
    id: "007",
    slug: "caravela",
    title: "CARAVELA",
    subtitle: "Branding para moda resort e casual praiana",
    category: "BRANDING",
    year: 2025,
    tools: ["CANVA", "INDESIGN"],
    description: brandingDocuments.caravela.panorama.description,
    accent: "#f0f1d3",
    cover: {
      src: "/images/projects/caravela/cover.webp",
      alt: "Caravela — estudo de branding para uma marca de moda",
      width: 800,
      height: 450,
    },
    sections: [brandingDocuments.caravela.panorama, brandingDocuments.caravela.mockups],
  },
];

export const categories: (ProjectCategory | "ALL")[] = ["ALL", "3D", "DESIGN", "BRANDING", "WEB"];

export function getProjectBySlug(slug: string) {
  const targetSlug = slug === "artes-3d-brutalismo" ? "estudos-3d" : slug;
  return projects.find((p) => p.slug === targetSlug);
}

export function getAdjacentProjects(slug: string) {
  const idx = projects.findIndex((p) => p.id === getProjectBySlug(slug)?.id);
  const prev = projects[(idx - 1 + projects.length) % projects.length];
  const next = projects[(idx + 1) % projects.length];
  return { prev, next };
}
