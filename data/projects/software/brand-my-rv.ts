export const brandMyRv: Project = {
  slug: "brand-my-rv",
  title: {
    pt: "Qualidade de Água do Brasil",
    en: "Tap Water Quality in Brazil",
  },
  description: {
    pt: "Do ETL à Análise",
    en: "From ETL to Analysis",
  },
  thumbnail: "/images/portfolio/data/water-quality-etl.png",
  gallery: "/images/portfolio/data/water-quality-etl-gallery.png",
  date: "2026-08-23",
  tags: ["ETL", "Python", "SQL", "Docker", "Airflow", "DAG", "Data Studio"],
  links: [{ label: "Github", href: "https://github.com/gsiq8/water-quality-etl" }],
  body: [
    {
      type: "heading",
      text: { en: "Overview", pt: "Visão Geral" },
    },
    {
      type: "paragraph",
      text: {
        en: "I rebuilt a real-world water quality data pipeline from the ground up. It now pulls, cleans, and serves 2.3M+ records straight from Brazil's open government water-quality API (SISAGUA), fully automated and running on free-tier infrastructure. The output is a live dashboard, embedded below, plus the same email report tool the project started as: drop in a Brazilian zip code and get back what's actually in the local tap water.",
        pt: "Reconstruí do zero um pipeline de dados real sobre qualidade da água. Hoje ele puxa, limpa e disponibiliza mais de 2,3 milhões de registros direto da API de dados abertos de qualidade da água do governo brasileiro (SISAGUA), de forma totalmente automatizada e rodando em infraestrutura de camada gratuita. O resultado é um dashboard ao vivo, incorporado abaixo, além da mesma ferramenta de relatório por email com que o projeto começou: informe um CEP brasileiro e receba o que realmente tem na água da torneira daquele local.",
      },
    },