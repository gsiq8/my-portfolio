import type { PathKey, PathPageData, Project, Achievement } from "./types";
import { waterQualityEtl } from "./projects/data/water-quality-etl";
import { brandMyRv } from "./projects/software/brand-my-rv";

const PLACEHOLDER_THUMBNAIL = "/images/portfolio/placeholder.svg";
const PLACEHOLDER_GALLERY = " /images/portfolio/placeholder-gallery.svg";

function achievements(pathLabel: string): Achievement {
  return {
    title: { en: "Linear Algebra", pt: "Álgebra Linear" },
    issuer: "Harvard Summer School",
    date: "Harvard University 2026-08",
  };
}

function sampleProject(pathLabel: string): Project {
  return {
    slug: "sample-project",
    title: {
      en: `[Sample ${pathLabel} project — replace me]`,
      pt: `[Projeto de exemplo em ${pathLabel} — substituir]`,
    },
    description: {
      en: "One or two sentences describing the project, shown in the gallery card.",
      pt: "Uma ou duas frases descrevendo o projeto, exibidas no card da galeria.",
    },
    thumbnail: PLACEHOLDER_THUMBNAIL,
    gallery: PLACEHOLDER_GALLERY,
    body: [
      {
        type: "paragraph",
        text: {
          en: "Full write-up of the project goes here. Replace with real content, screenshots, and links.",
          pt: "O texto completo do projeto vai aqui. Substitua com conteúdo real, imagens e links.",
        },
      },
    ],
    date: "2026-01-01",
  };
}

export const paths: Record<PathKey, PathPageData> = {
  data: {
    key: "data",
    label: { en: "Data", pt: "Dados" },
    achievements: [
      achievements("Data")
    ],
    projects: [waterQualityEtl, sampleProject("Data")],
  },
  software: {
    key: "software",
    label: { en: "Software", pt: "Software" },
    achievements: [
      achievements("Software")
    ],
    projects: [brandMyRv, sampleProject("Software")],
  },
  "ai-ml": {
    key: "ai-ml",
    label: { en: "AI / ML", pt: "IA / ML" },
    achievements: [
      achievements("AI/ML")
    ],
    projects: [sampleProject("AI/ML")],
  },
  growth: {
    key: "growth",
    label: { en: "Growth", pt: "Growth" },
    achievements: [
      {
        title: { en: "[Sample certification — replace me]", pt: "[Certificação de exemplo — substituir]" },
        issuer: "Issuer",
        date: "2026-01",
      },
    ],
    projects: [sampleProject("Growth")],
  },
  fin: {
    key: "fin",
    label: { en: "Finance", pt: "Finanças" },
    achievements: [
      {
        title: { en: "[Sample certification — replace me]", pt: "[Certificação de exemplo — substituir]" },
        issuer: "Issuer",
        date: "2026-01",
      },
    ],
    projects: [sampleProject("Finance")],
  },
};

export function getPathData(key: PathKey): PathPageData {
  return paths[key];
}

export function getProject(key: PathKey, slug: string): Project | undefined {
  return paths[key].projects.find((p) => p.slug === slug);
}
