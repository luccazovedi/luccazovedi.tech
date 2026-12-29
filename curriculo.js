/*
 * Dados do currículo. Textos em { pt, en }. Os projetos ficam em projects.js.
 * Depois de editar: node scripts/prerender.mjs e node scripts/pdf.mjs
 *
 * Um dado que ainda falta confirmar fica entre colchetes, ex. "[mês/ano]". Enquanto
 * houver colchetes, o prerender só roda com --rascunho, para nada disso ir ao ar.
 */
window.CV = {
  experience: [
    {
      id: "exp-meuchatfinanceiro",
      role: { pt: "Fundador e desenvolvedor full stack", en: "Founder and full stack developer" },
      org: "MeuChatFinanceiro",
      url: "https://meuchatfinanceiro.com.br",
      period: { pt: "2024 até hoje", en: "2024 to present" },
      summary: {
        pt: "SaaS de finanças pessoais pelo WhatsApp, criado do zero, em produção desde 2024 e com mais de 100 usuários ativos.",
        en: "Personal finance SaaS on WhatsApp, built from scratch, in production since 2024 with more than 100 active users."
      },
      points: {
        pt: [
          "Back-end em Node.js e TypeScript, com webhooks do WhatsApp e do Stripe.",
          "Banco modelado em PostgreSQL (Supabase) e dashboard web em Next.js e Tailwind CSS.",
          "Assinaturas mensal e anual com cobrança recorrente no Stripe.",
          "Deploy em VPS com Docker e pipeline de CI/CD no GitHub Actions. Automações em n8n."
        ],
        en: [
          "Back end in Node.js and TypeScript, with WhatsApp and Stripe webhooks.",
          "Database modeled in PostgreSQL (Supabase) and a web dashboard in Next.js and Tailwind CSS.",
          "Monthly and yearly subscriptions with recurring billing on Stripe.",
          "Deployed to a VPS with Docker and a GitHub Actions CI/CD pipeline. Automations in n8n."
        ]
      }
    },
    {
      id: "exp-orbita",
      role: { pt: "Desenvolvedor web independente", en: "Independent web developer" },
      org: "Órbita Studio",
      period: { pt: "2026 até hoje", en: "2026 to present" },
      summary: {
        pt: "Meu estúdio independente de sites. Cuido de cada projeto sozinho: conversa com o cliente, design, código, SEO e publicação.",
        en: "My independent web studio. I run each project on my own: client talks, design, code, SEO and launch."
      }
    },
    {
      id: "exp-com2",
      role: { pt: "Técnico de informática, desenvolvimento PHP", en: "IT technician, PHP development" },
      org: "Com2 Systems",
      period: { pt: "[mês/ano a mês/ano]", en: "[month/year to month/year]" },
      summary: {
        pt: "Desenvolvimento em PHP e levantamento de requisitos para [tipo de sistema].",
        en: "PHP development and requirements gathering for [type of system]."
      }
    },
    {
      id: "exp-ecommerce",
      role: { pt: "Gestão de projeto e e-commerce", en: "Project management and e-commerce" },
      org: "Lívia Veículos, Moto Bikers",
      period: { pt: "[mês/ano a mês/ano]", en: "[month/year to month/year]" },
      summary: {
        pt: "Experiência de negócio anterior ao desenvolvimento em tempo integral, com e-commerce e gestão de projetos.",
        en: "Business experience before working as a full-time developer, in e-commerce and project management."
      }
    }
  ],

  skills: [
    { name: { pt: "Back-end", en: "Back end" }, items: "PHP, Laravel, Node.js, TypeScript, Python" },
    { name: { pt: "Front-end", en: "Front end" }, items: "React, Next.js, Astro, Tailwind CSS" },
    { name: { pt: "Dados", en: "Data" }, items: "PostgreSQL, MySQL, Supabase" },
    { name: { pt: "Infraestrutura", en: "Infrastructure" }, items: "Docker, GitHub Actions, VPS, AWS" },
    { name: { pt: "Integrações", en: "Integrations" }, items: "WhatsApp, Stripe, n8n" }
  ],

  education: [
    {
      title: { pt: "Tecnologia em Análise e Desenvolvimento de Sistemas", en: "Technology degree in Systems Analysis and Development" },
      org: { pt: "Instituto Federal de São Paulo (IFSP)", en: "Federal Institute of São Paulo (IFSP)" },
      period: { pt: "Conclusão em 2026", en: "Completed in 2026" }
    },
    {
      title: { pt: "Certificações", en: "Certifications" },
      org: { pt: "AWS Academy, Cisco e Alura", en: "AWS Academy, Cisco and Alura" },
      period: { pt: "", en: "" }
    },
    {
      title: { pt: "Idiomas", en: "Languages" },
      org: { pt: "Português nativo, inglês [nível]", en: "Native Portuguese, English [level]" },
      period: { pt: "", en: "" }
    }
  ]
};
