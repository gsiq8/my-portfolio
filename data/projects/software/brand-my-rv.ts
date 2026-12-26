import type { Project } from "@/data/types";

export const brandMyRv: Project = {
  slug: "brand-my-rv",
  title: {
    pt: "Anuncie no meu Motorhome",
    en: "Brand My RV",
  },
  description: {
    pt: "Leilão de espaços publicitários em um motorhome 3D",
    en: "Bidding for ad spots on a 3D motorhome",
  },
  thumbnail: "/images/portfolio/software/brand-my-rv.png",
  gallery: "/images/portfolio/software/brand-my-rv-gallery.png",
  date: "2026-12-15",
  tags: ["Next.js", "React", "TypeScript", "Three.js", "Blender", "Supabase", "PostgreSQL", "Stripe", "Tailwind CSS", "Vercel"],
  links: [{ label: "Website", href: "https://brand-my-rv.vercel.app" }, { label: "GitHub", href: "https://github.com/gsiq8/brand-my-rv" }],
  body: [
    {
      type: "heading",
      text: { en: "Overview", pt: "Visão Geral" },
    },
    {
      type: "paragraph",
      text: {
        en: "Brand My RV is a 3D motorhome that anyone can bid on. Brands pick an ad spot, upload a logo and place a bid, and the winning logos ride along on a 12-month expedition from Patagonia to San Francisco.",
        pt: "O Brand My RV é um motorhome em 3D no qual qualquer marca pode dar lances. A marca escolhe um espaço publicitário, envia o logotipo e faz a oferta, e os logotipos vencedores viajam em uma expedição de 12 meses da Patagônia até São Francisco.",
      },
    },
    {
      type: "heading",
      text: { en: "The 3D Motorhome", pt: "O Motorhome em 3D" },
    },
    {
      type: "paragraph",
      text: {
        en: "The vehicle was generated with Hunyuan3D-2 from reference images, then cleaned up and retopologized in Blender. It is rendered with Three.js under a painted sky that follows the visitor's local clock and the sun's real position over Patagonia.",
        pt: "O veículo foi gerado com o Hunyuan3D-2 a partir de imagens de referência, depois limpo e retopologizado no Blender. Ele é renderizado com Three.js sob um céu pintado que acompanha o relógio local do visitante e a posição real do sol na Patagônia.",
      },
    },
    {
      type: "paragraph",
      text: {
        en: "Ad spots cover the sides, rear, roof and front, each with its own size, starting price and viewing angle. To follow curves and uneven surfaces, each spot is projected onto the model, using three-mesh-bvh for fast raycasting. Some spots are reserved for truck makers or motorhome builders.",
        pt: "Os espaços publicitários ocupam as laterais, a traseira, o teto e a frente, cada um com tamanho, preço inicial e ângulo de visão próprios. Para acompanhar curvas e superfícies irregulares, cada espaço é projetado sobre o modelo, com o three-mesh-bvh para um raycasting rápido. Alguns são reservados a fabricantes de caminhões ou montadoras de motorhomes.",
      },
    },
    {
      type: "heading",
      text: { en: "The Auction", pt: "O Leilão" },
    },
    {
      type: "paragraph",
      text: {
        en: "The auction board shows the top bid for each spot, alongside a leaderboard, a day-by-day history and a replay of every paid bid. A rolling strip runs across the top of the page, and a special Corner card can be claimed with a one-time payment.",
        pt: "O painel do leilão mostra o maior lance de cada espaço, além de um ranking, um histórico dia a dia e um replay de todos os lances pagos. Uma faixa rolante percorre o topo da página, e um cartão especial, o Corner, pode ser conquistado com um pagamento único.",
      },
    },
    {
      type: "heading",
      text: { en: "Bids and Payments", pt: "Lances e Pagamentos" },
    },
    {
      type: "paragraph",
      text: {
        en: "A bid wizard in a side drawer guides the brand from spot and logo to payment. Bids are placed as a card hold through Stripe Checkout, and nothing is charged until the spot closes with that bid as the winner. If a brand is outbid, the hold is released automatically.",
        pt: "Um assistente de lances em um painel lateral conduz a marca da escolha do espaço e do logotipo até o pagamento. Os lances são feitos como uma pré-autorização no cartão pelo Stripe Checkout, e nada é cobrado até o espaço ser encerrado com aquele lance como vencedor. Se a marca for superada, a reserva é liberada automaticamente.",
      },
    },
    {
      type: "paragraph",
      text: {
        en: "Every logo is approved by hand before it appears on the board and the motorhome. The admin panel also handles refusals, balance invoices and payments, while notifications go out through Klaviyo and Telegram.",
        pt: "Cada logotipo é aprovado manualmente antes de aparecer no painel e no motorhome. O painel administrativo também cuida de recusas, faturas do saldo e pagamentos, e as notificações são enviadas pelo Klaviyo e pelo Telegram.",
      },
    },
    {
      type: "heading",
      text: { en: "A Road Trip Through the Page", pt: "Uma Viagem pela Página" },
    },
    {
      type: "paragraph",
      text: {
        en: "A map of the Americas serves as the background of the journey. It scrolls with the page while the RV stays at the center of the screen, traveling north and leaving an orange trail behind. The map was generated in Python from Natural Earth data, with route points calculated from real city coordinates.",
        pt: "Um mapa das Américas serve de fundo para a jornada. Ele rola com a página enquanto o motorhome permanece no centro da tela, seguindo para o norte e deixando um rastro laranja. O mapa foi gerado em Python a partir de dados do Natural Earth, com os pontos da rota calculados com coordenadas reais de cidades.",
      },
    },
    {
      type: "heading",
      text: { en: "Under the Hood", pt: "Por Dentro do Projeto" },
    },
    {
      type: "paragraph",
      text: {
        en: "The site is built with Next.js 16, React 19, TypeScript and Tailwind CSS v4, with liquid glass effects in the interface. Supabase provides the Postgres database and storage, sharp converts published logos to WebP, Playwright and Vitest cover testing, and Vercel hosts the site.",
        pt: "O site foi feito com Next.js 16, React 19, TypeScript e Tailwind CSS v4, com efeitos de vidro líquido na interface. O Supabase fornece o banco Postgres e o armazenamento, o sharp converte os logotipos publicados para WebP, Playwright e Vitest são usados nos testes e a Vercel hospeda o site.",
      },
    },
  ],
}

