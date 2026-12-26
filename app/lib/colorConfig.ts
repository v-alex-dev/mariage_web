// ============================================================
//  lib/colorConfig.ts
//  Définition de toutes les variables CSS personnalisables
// ============================================================

import type { ColorSection } from '@/app/types/colors';

export const COLOR_SECTIONS: ColorSection[] = [
  {
    section: 'Fonds de pages',
    icon: '◧',
    vars: [
      {
        key: '--home-hero-bg',
        label: 'Hero — Accueil',
        description: "Grande section d'entrée de la page d'accueil",
        default: '#e8e4dc',
      },
      {
        key: '--home-grid-bg',
        label: 'Grille — Accueil',
        description: 'Fond de la grille de navigation (4 tuiles)',
        default: '#f5f2ed',
      },
      {
        key: '--our-story-bg',
        label: 'Notre Histoire',
        description: 'Fond de la page Our Story',
        default: '#faf8f5',
      },
      {
        key: '--confirmation-bg',
        label: 'Confirmation',
        description: 'Fond de la page RSVP & confirmation',
        default: '#faf8f5',
      },
      {
        key: '--card-bg',
        label: 'Cartes générales',
        description: 'Fond des cartes sur tout le site',
        default: '#f0ece4',
      },
      // colorConfig.ts, section « Fonds de pages »
      {
        key: '--home-hero-photo-bg',
        label: 'Bannière — Accueil',
        description: 'Fond derrière les prénoms',
        default: '#b8bfb0',
      },
      {
        key: '--home-tile-story-bg',
        label: 'Tuile Our Story',
        description: "Tuile de l'accueil",
        default: '#c8c4b8',
      },
      {
        key: '--home-tile-details-bg',
        label: 'Tuile The Details',
        description: "Tuile de l'accueil",
        default: '#3d4035',
      },
      {
        key: '--home-tile-travel-bg',
        label: 'Tuile Travel & Stay',
        description: "Tuile de l'accueil",
        default: '#6b7c6b',
      },
    ],
  },
  {
    section: 'Navigation & Structure',
    icon: '⊟',
    vars: [
      {
        key: '--navbar-bg',
        label: 'Navbar',
        description: 'Fond de la barre de navigation (scrollé)',
        default: '#faf8f5',
      },
      {
        key: '--footer-bg',
        label: 'Footer',
        description: 'Fond du pied de page',
        default: '#3d4035',
      },
    ],
  },
  {
    section: 'Textes',
    icon: '∷',
    vars: [
      {
        key: '--text-primary',
        label: 'Texte principal',
        description: 'Titres, corps de texte et contenu principal',
        default: '#1a1a1a',
      },
      {
        key: '--text-secondary',
        label: 'Texte secondaire',
        description: 'Sous-titres, descriptions et légendes',
        default: '#2e1905',
      },
      {
        key: '--text-on-dark',
        label: 'Texte sur fond sombre',
        description: 'Texte dans le footer et sections foncées',
        default: '#faf8f5',
      },
      {
        key: '--text-on-card',
        label: 'Texte sur cartes',
        description: 'Texte affiché sur les cartes colorées',
        default: '#faf8f5',
      },
    ],
  },
  {
    section: 'Accents & Boutons',
    icon: '◈',
    vars: [
      {
        key: '--accent-primary',
        label: 'Accent principal',
        description: 'Soulignements, séparateurs et éléments décoratifs',
        default: '#1d1b15',
      },
      {
        key: '--accent-hover',
        label: 'Accent au survol',
        description: "Version plus sombre de l'accent (hover)",
        default: '#555040',
      },
      {
        key: '--button-bg',
        label: 'Fond des boutons',
        description: 'Couleur de fond des boutons CTA',
        default: '#837c62',
      },
      {
        key: '--button-text',
        label: 'Texte des boutons',
        description: "Couleur du texte à l'intérieur des boutons",
        default: '#faf8f5',
      },
      {
        key: '--button-border',
        label: 'Bordure des boutons',
        description: 'Couleur de la bordure des boutons',
        default: '#8b8468',
      },
    ],
  },
];

export const ALL_VARS = COLOR_SECTIONS.flatMap((s) => s.vars);

export const DEFAULT_COLORS = Object.fromEntries(ALL_VARS.map((v) => [v.key, v.default])) as Record<
  string,
  string
>;

export const STORAGE_KEY = 'sn-wedding-colors';
export const COUPLE_NAME = 'S & N';
export const VERSION = '1.0.0';
