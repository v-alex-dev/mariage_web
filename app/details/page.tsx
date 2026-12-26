import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { DETAILS } from '@/app/content/details';
import { SITE } from '@/app/content/site';

export const metadata: Metadata = {
  title: DETAILS.seo.title,
  description: DETAILS.seo.description,
};

function Ornament({ className = '' }: { className?: string }) {
  return (
    <div className={`our-story__ornament ${className}`.trim()} aria-hidden="true">
      <div className="our-story__line" />
      <span className="our-story__diamond">✦</span>
      <div className="our-story__line" />
    </div>
  );
}

export default function DetailsPage() {
  const { heading, heroPhoto, intro, practicalInfo, travelStay, closingLines, cta } = DETAILS;

  return (
    <div className="details">
      {/* ── HERO : polaroïd du lieu ── */}
      <section className="our-story__hero" aria-label="Photo du lieu">
        <figure
          className="polaroid polaroid--hero"
          style={{ '--polaroid-rotation': `${heroPhoto.rotation}deg` } as React.CSSProperties}
        >
          <div className="polaroid__frame">
            <Image
              src={heroPhoto.src}
              alt={heroPhoto.alt}
              fill
              unoptimized
              priority
              sizes="(max-width: 799px) 72vw, 320px"
              className="polaroid__img"
            />
          </div>
        </figure>
      </section>

      {/* ── TITRE ── */}
      <section className="our-story__title-section" aria-label="Titre">
        <Ornament />
        <h1 className="our-story__heading">{heading}</h1>
        <Ornament />
      </section>

      {/* ── INTRO ── */}
      <section className="our-story__narrative" aria-label="Présentation">
        <div className="our-story__text-container">
          {intro.map((paragraph, i) => (
            <p key={i} className="our-story__paragraph">
              {paragraph}
            </p>
          ))}
        </div>
      </section>

      {/* ── INFOS PRATIQUES ── */}
      <section className="details__info-section" aria-label="Informations pratiques">
        <div className="details__info-grid">
          {practicalInfo.map(({ label, value }) => (
            <div key={label} className="details__info-item">
              <p className="details__info-label">{label}</p>
              <p className="details__info-value">{value}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── TRAVEL & STAY ── */}
      <section id="travel" className="our-story__title-section" aria-label="Travel and Stay">
        <Ornament />
        <h2 className="our-story__heading">{travelStay.title}</h2>
        <Ornament />
      </section>

      <section className="our-story__narrative" aria-label="Accès et hébergement">
        <div className="our-story__text-container">
          {travelStay.paragraphs.map((paragraph, i) => (
            <p key={i} className="our-story__paragraph">
              {paragraph}
            </p>
          ))}
          <div className="flex justify-center">
            <a
              href={travelStay.directions.href}
              target="_blank"
              rel="noopener noreferrer"
              className="details__btn"
            >
              {travelStay.directions.label}
              <span className="sr-only"> {travelStay.directions.newTabHint}</span>
            </a>
          </div>
        </div>
      </section>

      <section className="our-story__gallery" aria-label="Photos des alentours">
        <div className="our-story__gallery-grid">
          {travelStay.photos.map((photo) => (
            <figure
              key={photo.id}
              className="polaroid polaroid--gallery"
              style={{ '--polaroid-rotation': `${photo.rotation}deg` } as React.CSSProperties}
            >
              <div className="polaroid__frame">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  unoptimized
                  sizes="(max-width: 799px) 65vw, 280px"
                  className="polaroid__img"
                />
              </div>
            </figure>
          ))}
        </div>
      </section>

      {/* ── CLÔTURE ── */}
      <section className="our-story__closing" aria-label="Message de clôture">
        <div className="our-story__closing-inner">
          <Ornament className="our-story__ornament--closing" />

          <div className="our-story__closing-text">
            {closingLines.map((line, i) =>
              line === '' ? (
                <br key={i} />
              ) : (
                <p key={i} className="our-story__closing-paragraph">
                  {line}
                </p>
              )
            )}
          </div>

          <div className="our-story__cta-group">
            <Link href={cta.href} className="our-story__btn our-story__btn--primary">
              {cta.label}
            </Link>
          </div>

          <div className="our-story__monogram" aria-hidden="true">
            <span className="our-story__monogram-text">{SITE.coupleNames.monogram}</span>
            <p className="our-story__monogram-date">
              {SITE.weddingDate.display} · {SITE.venue.city}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
