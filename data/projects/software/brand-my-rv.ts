import type { Project } from "@/data/types";

export const brandMyRv: Project = {
  slug: "brand-my-rv",
  title: {
    pt: "Anuncie no meu Motorhome",
    en: "Brand My RV",
  },
  description: {
    pt: "Renderização 3D e AR para publicidade em motorhomes",
    en: "3D rendering and AR for RV advertising",
  },
  thumbnail: "/images/portfolio/data/water-quality-etl.png",
  gallery: "/images/portfolio/data/water-quality-etl-gallery.png",
  date: "2026-15-12",
  tags: ["ETL", "Python", "SQL", "Docker", "Airflow", "DAG", "Data Studio"],
  links: [{ label: "Website", href: "https://brand-my-rv.vercel.app" }],
  body: [
    {
      type: "heading",
      text: { en: "Overview", pt: "Visão Geral" },
    },
  ]
}

