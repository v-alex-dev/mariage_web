// ============================================================
//  content/details.ts
//  Contenu de la page /details.
//
//  Tout texte affiché par app/details/page.tsx doit venir d'ici.
//  Les textes marqués "À RÉDIGER" sont des placeholders :
//  Sophie & Nathan les remplacent par leurs propres mots.
// ============================================================

import { SITE } from '@/app/content/site';
import type { DetailsContent } from '@/app/types/content';

const dateValue = SITE.weddingDate.display;
const venueValue = SITE.venue.nameUnknown
  ? `${SITE.venue.city} — lieu à confirmer`
  : `${SITE.venue.name}, ${SITE.venue.address ?? SITE.venue.city}`;
const destination = `${SITE.venue.name}, ${SITE.venue.address ?? SITE.venue.city}`;
const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(destination)}`;

/** Génère un placeholder SVG avec un libellé explicite (même principe que ourStory). */
function placeholder(label: string, fill: string): string {
  const svg =
    `<svg xmlns='http://www.w3.org/2000/svg' width='500' height='500'>` +
    `<rect width='500' height='500' fill='${fill}'/>` +
    `<text x='50%' y='50%' font-family='serif' font-size='18' fill='#fff' opacity='.7' ` +
    `text-anchor='middle' dy='.3em'>${label}</text></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

export const DETAILS: DetailsContent = {
  seo: {
    title: 'Les Détails',
    description:
      'Date, lieu, programme et informations pratiques pour le mariage de Sophie & Nathan.',
  },

  heading: 'Tout ce qu’il faut savoir',

  heroPhoto: {
    id: 'venue',
    // TODO: remplacer par '/images/details-venue.jpg' dès réception de la photo
    src: placeholder('Photo du lieu', '#8b8468'),
    alt: 'Vue extérieure du lieu de réception',
    rotation: -2,
  },

  intro: [
    // TODO À RÉDIGER par Sophie & Nathan : présenter le lieu et l'ambiance de la journée.
    'À RÉDIGER — Présentez ici le lieu de la réception : son histoire, son cadre, ce qui vous a plu en le choisissant.',
    // TODO À RÉDIGER par Sophie & Nathan : le déroulé général, le ton de la fête.
    'À RÉDIGER — Décrivez ici le déroulé de la journée et l’ambiance que vous souhaitez : décontractée, élégante, en plein air…',
  ],

  practicalInfo: [
    { label: 'Date', value: dateValue },
    { label: 'Lieu', value: venueValue },
    { label: 'Contact du lieu', value: `${SITE.venue.phone} · ${SITE.venue.email}` },
    { label: 'Début de la cérémonie', value: 'À définir' },
    { label: 'Réception', value: 'À définir' },
    { label: 'Ambiance musicale', value: 'À définir' },
    { label: 'Dîner', value: 'À définir' },
  ],

  travelStay: {
    title: 'Travel & Stay',
    paragraphs: [
      // TODO À RÉDIGER par Sophie & Nathan : accès, parking, hébergements conseillés.
      'À RÉDIGER — Expliquez ici comment se rendre sur place (voiture, train, parking) et où dormir à proximité.',
      'Nous vous conseillons de réserver votre hébergement à l’avance.',
    ],
    directions: {
      label: 'Itinéraire',
      newTabHint: '(ouvre Google Maps dans un nouvel onglet)',
      href: directionsUrl,
    },
    photos: [
      {
        id: 'travel-1',
        src: placeholder('Photo hébergement', '#6b7c6b'),
        alt: 'Hébergement conseillé à proximité du lieu',
        rotation: 1.5,
      },
      {
        id: 'travel-2',
        src: placeholder('Photo paysage', '#c8c4b8'),
        alt: 'Paysage aux alentours du lieu du mariage',
        rotation: -1,
      },
    ],
  },

  // '' = saut de ligne entre deux blocs de texte
  closingLines: [
    // TODO À RÉDIGER par Sophie & Nathan
    'À RÉDIGER — Un petit mot de clôture.',
    '',
    'Nous avons hâte de vous retrouver !',
  ],

  cta: {
    label: 'Lire notre histoire',
    href: '/our-story',
  },
};
