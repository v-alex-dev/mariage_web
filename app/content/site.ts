// ============================================================
//  content/site.ts
//  SOURCE UNIQUE DE VÉRITÉ pour les infos du couple.
//
//  ⚠️ Ne jamais écrire les prénoms / la date / le lieu en dur
//  ailleurs dans le code. Toujours importer SITE depuis ce fichier.
//
//  → Utilisé par : layout.tsx (metadata), Footer.tsx, Navbar.tsx,
//    et prochainement le JSON-LD (schema.org Event) et sitemap.ts.
// ============================================================

import type { SiteContent } from '@/app/types/content';

export const SITE: SiteContent = {
  coupleNames: {
    partner1: 'Sophie',
    partner2: 'Nathan',
    full: 'Sophie & Nathan',
    monogram: 'S&N',
  },

  weddingDate: {
    display: '8 mai 2027',
    iso: '2027-05-08',
    dayUnknown: false,
  },

  venue: {
    name: "Ferme d'ecavée",
    street: 'Rue haute 1',
    postalCode: '7760',
    city: 'Molenbaix (Celles)',
    country: 'BE',
    address: 'Rue haute 1, 7760 Molenbaix (Celles)',
    phone: '+32 69 77 73 15',
    email: 'info@fermedecavee.be',
    nameUnknown: false,
  },

  seo: {
    defaultTitle: 'Sophie & Nathan',
    titleTemplate: '%s | Sophie & Nathan',
    description:
      "Rejoignez Sophie & Nathan pour la célébration de leur mariage le 8 mai 2027 à la Ferme d'ecavée, à Molenbaix.",
    canonicalUrl: 'https://sophie-nathan.be',
  },
};
