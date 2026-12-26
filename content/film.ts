import type { Locale } from '../lib/site'

// LE FILM : tout ce qui se règle sans toucher au lecteur (components/film-stage.tsx).

export type FilmFormat = '16x9' | '4x5'

export const film = {
  /** Date de mise en ligne, pour Google (VideoObject). */
  published: '2026-12-25',

  /** Le film s'arrête ici, en secondes : image 2849 à 60 images par seconde. */
  stopAt: 47.48,

  /**
   * Place du vrai bouton de réservation, posé sur celui de la dernière image.
   * En pourcentages de la scène : coin haut gauche, largeur, hauteur. Mesuré sur l'image d'arrêt.
   */
  button: {
    en: {
      '16x9': { left: 4.69, top: 66.67, width: 46.88, height: 15.74 },
      '4x5': { left: 5.56, top: 68.89, width: 88.89, height: 12.59 },
    },
    fr: {
      '16x9': { left: 4.69, top: 66.67, width: 46.88, height: 15.74 },
      '4x5': { left: 5.56, top: 68.89, width: 88.89, height: 12.59 },
    },
  } satisfies Record<Locale, Record<FilmFormat, { left: number; top: number; width: number; height: number }>>,

  description: {
    en: 'Lucas Comte, AI engineer, in 48 seconds: robots at CERN, a site diary on WhatsApp, a tender assistant, Joube.ai and a company assistant, shown on screen.',
    fr: 'Lucas Comte, ingénieur IA, en 48 secondes : les robots du CERN, un journal de chantier WhatsApp, un assistant d’appels d’offres, Joube.ai et un assistant d’entreprise, montrés à l’écran.',
  } satisfies Record<Locale, string>,

  /** Une ligne par idée. Affichée sous le film dès que la vidéo existe. */
  transcript: {
    en: [
      'Hi, I’m Lucas. AI engineer.',
      'I started at CERN, on robots that go where people can’t.',
      'Now I build AI that does the work nobody wants to do.',
      'Nobody typed this report. Someone just talked. (A site diary on WhatsApp. Allwayz, co-founder and CTO.)',
      'A tender? It reads every page. Then drafts the answer from your past bids. (A tender assistant. Allwayz.)',
      'A month of posts, planned in one place. I co-founded it and wrote the code. (Joube.ai, 2025 to 2026.)',
      'Ask a question. It answers from your own files. (A company assistant, for a UK studio.)',
      'I design it. I build it. I put it online.',
      'What wastes your team’s time?',
      'Let’s talk. Book a 30-minute call, or write to contact@lucascomte.com.',
    ],
    fr: [
      'Moi, c’est Lucas. Ingénieur IA.',
      'J’ai commencé au CERN, sur des robots qui vont là où personne ne peut aller.',
      'Aujourd’hui, je construis des IA qui font le travail que personne ne veut faire.',
      'Personne n’a tapé ce rapport. Quelqu’un a juste parlé. (Un journal de chantier sur WhatsApp. Allwayz, cofondateur et CTO.)',
      'Un appel d’offres ? L’outil lit chaque page. Puis il rédige à partir de vos anciens dossiers. (Un assistant pour les appels d’offres. Allwayz.)',
      'Un mois de contenu, prévu au même endroit. Je l’ai cofondé et j’ai écrit le code. (Joube.ai, 2025 à 2026.)',
      'Posez une question. Il répond avec vos propres documents. (Un assistant d’entreprise, pour un studio britannique.)',
      'Je le conçois. Je le construis. Je le mets en ligne.',
      'Qu’est-ce qui fait perdre du temps à votre équipe ?',
      'Parlons-en. Réservez 30 minutes, ou écrivez à contact@lucascomte.com.',
    ],
  } satisfies Record<Locale, string[]>,
}
