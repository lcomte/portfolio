import type { Locale } from '../lib/site.ts'
import type { PageId } from '../lib/routes.ts'

// Titres (60 caractères au plus) et descriptions (155 au plus) de chaque page.
// « updated » : la date du dernier vrai changement de texte, tenue à la main. Google ignore les dates
// qui bougent toutes seules à chaque construction.

type Entry = { updated: string } & Record<Locale, { title: string; description: string }>

export const seo: Record<PageId, Entry> = {
  home: {
    updated: '2026-12-25',
    en: {
      title: 'Lucas Comte | AI engineer, ex-CERN: projects and CV',
      description: 'French AI engineer. I worked on CERN’s robots, co-founded Joube.ai and now build AI tools for companies. See my projects and book a call.',
    },
    fr: {
      title: 'Lucas Comte | Ingénieur IA freelance, ex-CERN',
      description: 'Ingénieur IA français. J’ai travaillé sur les robots du CERN, cofondé Joube.ai, et je construis des outils IA pour les entreprises. Projets, CV, contact.',
    },
  },
  work: {
    updated: '2026-12-25',
    en: {
      title: 'Projects by Lucas Comte, AI engineer',
      description: 'Five projects, with pictures: a site diary on WhatsApp, a tender assistant, Joube.ai, a company AI assistant and software for CERN’s robots.',
    },
    fr: {
      title: 'Projets de Lucas Comte, ingénieur IA',
      description: 'Cinq projets en images : un journal de chantier WhatsApp, un assistant d’appels d’offres, Joube.ai, un assistant d’entreprise et les robots du CERN.',
    },
  },
  diary: {
    updated: '2026-12-25',
    en: {
      title: 'A site diary on WhatsApp | Lucas Comte',
      description: 'Site managers send voice notes and photos on WhatsApp. At the end of the day, the site report is ready as a PDF. What it does and how I built it.',
    },
    fr: {
      title: 'Un journal de chantier sur WhatsApp | Lucas Comte',
      description: 'Le chef de chantier envoie des vocaux et des photos sur WhatsApp. En fin de journée, le rapport de chantier est prêt en PDF. Voici comment ça marche.',
    },
  },
  tender: {
    updated: '2026-12-25',
    en: {
      title: 'An AI tender assistant | Lucas Comte',
      description: 'A tool that reads the whole tender pack and prepares a first draft from the company’s past bids. The company completes it and signs.',
    },
    fr: {
      title: 'Un assistant IA pour les appels d’offres | Lucas Comte',
      description: 'Un outil qui lit tout le dossier et prépare un premier jet à partir des anciennes réponses de l’entreprise. L’entreprise complète et signe.',
    },
  },
  joube: {
    updated: '2026-12-25',
    en: {
      title: 'Joube.ai, a content tool for creators | Lucas Comte',
      description: 'Joube.ai plans a month of posts and writes the scripts. I co-founded it and wrote the code, as its only engineer.',
    },
    fr: {
      title: 'Joube.ai, un outil pour les créateurs | Lucas Comte',
      description: 'Joube.ai prévoit un mois de publications et écrit les scripts. Je l’ai cofondé et j’ai écrit le code, comme seul ingénieur.',
    },
  },
  mcp: {
    updated: '2026-12-25',
    en: {
      title: 'An AI assistant that knows the company | Lucas Comte',
      description: 'I connected a company’s AI assistant to its meeting notes, files, tasks and database with an MCP server. People ask, it answers from their documents.',
    },
    fr: {
      title: 'Un assistant IA qui connaît l’entreprise | Lucas Comte',
      description: 'J’ai relié l’assistant IA d’une entreprise à ses réunions, ses fichiers, ses tâches et sa base, avec un serveur MCP. On demande, il répond.',
    },
  },
  cern: {
    updated: '2026-12-25',
    en: {
      title: 'Software for CERN’s robots | Lucas Comte',
      description: 'Close to four years at CERN on the app that drives robots in places too radioactive for people. Co-author of a scientific paper published in 2024.',
    },
    fr: {
      title: 'Un logiciel pour les robots du CERN | Lucas Comte',
      description: 'Près de quatre ans au CERN sur l’application qui pilote des robots là où c’est trop radioactif. Co-auteur d’un article scientifique publié en 2024.',
    },
  },
  'mcp-service': {
    updated: '2026-12-25',
    en: {
      title: 'Custom MCP server development | Lucas Comte',
      description: 'I build the connector that lets Claude, ChatGPT or Cursor use your files, tasks and database. You choose what it can read. Written plan, fixed price.',
    },
    fr: {
      title: 'Développement de serveur MCP sur mesure | Lucas Comte',
      description: 'Je construis le connecteur qui relie Claude, ChatGPT ou Cursor à vos fichiers, vos tâches et votre base. Plan écrit, prix fixe.',
    },
  },
  about: {
    updated: '2026-12-25',
    en: {
      title: 'About Lucas Comte, AI engineer, ex-CERN',
      description: 'French software and AI engineer. CERN robotics from 2021 to 2025, co-founder of Joube.ai, now CTO of Allwayz. My path, my paper and my CV.',
    },
    fr: {
      title: 'À propos de Lucas Comte, ingénieur IA, ex-CERN',
      description: 'Ingénieur logiciel et IA, français. Robotique au CERN de 2021 à 2025, cofondateur de Joube.ai, CTO d’Allwayz. Mon parcours, mon article et mon CV.',
    },
  },
  cv: {
    updated: '2026-12-25',
    en: {
      title: 'CV of Lucas Comte, AI engineer, ex-CERN',
      description: 'My CV on one page: Allwayz, a UK studio, Joube.ai and CERN robotics. Skills, scientific paper, and a PDF to download.',
    },
    fr: {
      title: 'CV de Lucas Comte, ingénieur IA, ex-CERN',
      description: 'Mon CV en une page : Allwayz, un studio britannique, Joube.ai et la robotique au CERN. Compétences, article scientifique, et un PDF à télécharger.',
    },
  },
}
