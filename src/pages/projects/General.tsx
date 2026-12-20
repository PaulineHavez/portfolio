import { NavLink } from "react-router-dom";

type ProjectSummary = {
  title: string;
  context: string;
  summary: string;
  technologies: string[];
  path: string;
};

const PROJECT_SUMMARIES: ProjectSummary[] = [
  {
    title: "Shopwise",
    context: "Étude de cas — Iscod",
    summary:
      "Application de gestion des clients, des stocks, des ventes et des rendez-vous pour les commerçants et artisans d'une ville, avec une politique de fidélisation.",
    technologies: ["Conception", "Tests", "Intégration continue"],
    path: "/projets/shopwise",
  },
  {
    title: "Eco City Guide",
    context: "Projet de groupe — Wild Code School",
    summary:
      "Carte collaborative recensant les lieux, commerçants et sites éco-responsables d'une ville, réalisée en équipe de quatre développeurs, de la définition du MVP au déploiement.",
    technologies: ["JavaScript", "Tests", "VPS"],
    path: "/projets/eco-city-guide",
  },
  {
    title: "Hackathon IA",
    context: "Alternance — Fifteen",
    summary:
      "Construction en deux jours, avec une équipe mixte technique et non technique, d'un outil de documentation centralisé interrogeable par un agent conversationnel IA.",
    technologies: ["IA", "Agent conversationnel"],
    path: "/projets/hackathon-ia",
  },
  {
    title: "Sitemap Nuxt & Strapi",
    context: "Alternance — Fifteen",
    summary:
      "Mise en place d'un sitemap dynamique pour l'application Customer, le site web des utilisateurs des services de vélos, afin d'améliorer le référencement.",
    technologies: ["Vue", "Nuxt", "Strapi", "SEO"],
    path: "/projets/sitemap-nuxt-strapi",
  },
  {
    title: "Migration Vuetify 2 → 3",
    context: "Alternance — Fifteen",
    summary:
      "Migration des composants Vuetify de l'application Control, le centre de gestion des flottes de vélos, dans le cadre du passage de Vue 2 à Vue 3.",
    technologies: ["Vue", "Vuetify", "Migration"],
    path: "/projets/migration-vuetify",
  },
];

export default function GeneralProjects() {
  return (
    <section className="max-w-5xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-heading text-center">
        Mes réalisations
      </h1>
      <p className="text-body leading-relaxed text-center mt-3">
        Un aperçu des projets réalisés pendant mes formations et mes
        alternances. Cliquez sur un projet pour en savoir plus.
      </p>

      <ul className="grid gap-6 mt-10 sm:grid-cols-2 lg:grid-cols-3">
        {PROJECT_SUMMARIES.map((project) => (
          <li key={project.path}>
            <NavLink
              to={project.path}
              className="flex flex-col h-full p-6 bg-white border border-mist-50 rounded-3xl shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <span className="text-xs font-semibold uppercase tracking-wide text-[#7d02a0]">
                {project.context}
              </span>
              <h2 className="text-xl font-semibold text-heading mt-2">
                {project.title}
              </h2>
              <p className="text-body text-sm leading-relaxed mt-2 grow">
                {project.summary}
              </p>
              <ul className="flex flex-wrap gap-2 mt-4">
                {project.technologies.map((technology) => (
                  <li
                    key={technology}
                    className="text-xs px-2 py-1 rounded-full bg-neutral-secondary-soft text-body"
                  >
                    {technology}
                  </li>
                ))}
              </ul>
            </NavLink>
          </li>
        ))}
      </ul>
    </section>
  );
}
