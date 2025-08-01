export interface Service {
  slug: string;
  title: string;
  description: string;
  fullDescription: string;
  detailedDescription: string;
  benefits: string[];
  process: {
    title: string;
    description: string;
  }[];
  includes: string[];
  duration: string;
  location: string;
  price?: string;
  image?: string;
  category: string;
  featured: boolean;
}

export const services: Service[] = [
  {
    slug: "servico-1",
    title: "Serviço 1",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    fullDescription:
      "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    detailedDescription: `
      Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.

      Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.

      Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.
    `,
    benefits: [
      "Lorem ipsum dolor sit amet",
      "Consectetur adipiscing elit",
      "Sed do eiusmod tempor incididunt",
      "Ut labore et dolore magna aliqua",
      "Quis nostrud exercitation ullamco",
    ],
    process: [
      {
        title: "Primeira Consulta",
        description:
          "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Avaliação completa da condição.",
      },
      {
        title: "Planejamento",
        description:
          "Sed do eiusmod tempor incididunt ut labore. Desenvolvimento de estratégia personalizada.",
      },
      {
        title: "Procedimento",
        description:
          "Ut enim ad minim veniam, quis nostrud exercitation. Execução cuidadosa do tratamento.",
      },
      {
        title: "Acompanhamento",
        description:
          "Ullamco laboris nisi ut aliquip ex ea commodo. Monitoramento dos resultados.",
      },
    ],
    includes: [
      "Consulta médica completa",
      "Avaliação dermatológica especializada",
      "Orientações terapêuticas personalizadas",
      "Prescrição médica quando necessária",
      "Acompanhamento pós-procedimento",
    ],
    duration: "60 minutos",
    location: "Consultório médico",
    category: "Dermatologia Clínica",
    featured: true,
  },
  {
    slug: "servico-2",
    title: "Serviço 2",
    description:
      "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
    fullDescription:
      "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
    detailedDescription: `
      Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.

      Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.

      Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt ut labore et dolore magnam aliquam quaerat voluptatem.
    `,
    benefits: [
      "Sed ut perspiciatis unde omnis",
      "Natus error sit voluptatem",
      "Accusantium doloremque laudantium",
      "Totam rem aperiam eaque",
      "Inventore veritatis et quasi",
    ],
    process: [
      {
        title: "Avaliação Inicial",
        description:
          "Nemo enim ipsam voluptatem quia voluptas. Análise detalhada das necessidades.",
      },
      {
        title: "Preparação",
        description:
          "Aspernatur aut odit aut fugit sed quia. Preparação adequada para o procedimento.",
      },
      {
        title: "Tratamento",
        description:
          "Consequuntur magni dolores eos qui ratione. Aplicação da técnica especializada.",
      },
      {
        title: "Recuperação",
        description:
          "Voluptatem sequi nesciunt neque porro. Orientações para recuperação ideal.",
      },
    ],
    includes: [
      "Avaliação dermatológica detalhada",
      "Procedimento especializado",
      "Orientações pós-tratamento",
      "Material de qualidade premium",
      "Suporte durante recuperação",
    ],
    duration: "90 minutos",
    location: "Consultório médico",
    category: "Dermatologia Estética",
    featured: true,
  },
  {
    slug: "servico-3",
    title: "Serviço 3",
    description:
      "At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum.",
    fullDescription:
      "Deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident.",
    detailedDescription: `
      At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident.

      Similique sunt in culpa qui officia deserunt mollitia animi, id est laborum et dolorum fuga. Et harum quidem rerum facilis est et expedita distinctio.

      Nam libero tempore, cum soluta nobis est eligendi optio cumque nihil impedit quo minus id quod maxime placeat facere possimus, omnis voluptas assumenda est.
    `,
    benefits: [
      "At vero eos et accusamus",
      "Iusto odio dignissimos ducimus",
      "Blanditiis praesentium voluptatum",
      "Deleniti atque corrupti quos",
      "Molestias excepturi sint",
    ],
    process: [
      {
        title: "Consulta Especializada",
        description:
          "Similique sunt in culpa qui officia. Avaliação especializada da condição.",
      },
      {
        title: "Diagnóstico",
        description:
          "Deserunt mollitia animi id est laborum. Diagnóstico preciso e detalhado.",
      },
      {
        title: "Intervenção",
        description:
          "Et dolorum fuga et harum quidem rerum. Procedimento técnico especializado.",
      },
      {
        title: "Monitoramento",
        description:
          "Facilis est et expedita distinctio nam. Acompanhamento contínuo dos resultados.",
      },
    ],
    includes: [
      "Consulta especializada completa",
      "Diagnóstico dermatológico preciso",
      "Procedimento técnico avançado",
      "Medicamentos quando necessário",
      "Retorno para avaliação",
    ],
    duration: "45 minutos",
    location: "Consultório médico",
    category: "Dermatologia Clínica",
    featured: false,
  },
];

// Helper functions
export const getServiceBySlug = (slug: string): Service | undefined => {
  return services.find((service) => service.slug === slug);
};

export const getFeaturedServices = (): Service[] => {
  return services.filter((service) => service.featured);
};

export const getServicesByCategory = (category: string): Service[] => {
  return services.filter((service) => service.category === category);
};

export const getRelatedServices = (
  currentSlug: string,
  category: string,
  limit: number = 3
): Service[] => {
  return services
    .filter(
      (service) => service.slug !== currentSlug && service.category === category
    )
    .slice(0, limit);
};
