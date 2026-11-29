"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, ArrowUpRight, Star } from "lucide-react";
import { GOOGLE_REVIEWS } from "@/lib/reviews";

const COPY = {
  en: {
    platform: "Google reviews",
    heading: "The work, in our customers’ words",
    rating: `${GOOGLE_REVIEWS.rating} out of 5 stars`,
    readAll: `Read all ${GOOGLE_REVIEWS.count} reviews on Google`,
    source: "Google review",
    excerpt: "Google review excerpt",
    stars: "5 out of 5 stars",
    previous: "Previous review",
    next: "Next review",
    select: "Choose a project review",
  },
  es: {
    platform: "Reseñas de Google",
    heading: "Nuestro trabajo en palabras de nuestros clientes",
    rating: `${GOOGLE_REVIEWS.rating} de 5 estrellas`,
    readAll: `Lee las ${GOOGLE_REVIEWS.count} reseñas en Google`,
    source: "Reseña de Google",
    excerpt: "Extracto de una reseña de Google",
    stars: "5 de 5 estrellas",
    previous: "Reseña anterior",
    next: "Siguiente reseña",
    select: "Elige la reseña de un proyecto",
  },
};

const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-deep";
const ARROW_BUTTON = "pointer-events-auto grid size-11 place-items-center rounded-full border border-white/50 bg-brand-navy/85 text-white hover:bg-brand-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

function ReviewStars() {
  return (
    <span className="inline-flex gap-1 text-brand-amber" aria-hidden="true">
      {[0, 1, 2, 3, 4].map((star) => <Star key={star} size={16} fill="currentColor" strokeWidth={0} />)}
    </span>
  );
}

export default function HomeReviewsGallery({ className, locale, reviews }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const review = reviews[activeIndex];
  const copy = COPY[locale];

  function moveReview(direction) {
    setActiveIndex((index) => (index + direction + reviews.length) % reviews.length);
  }

  return (
    <section className={className} aria-labelledby="home-reviews-heading">
      <div id="google-reviews" className="mb-6 flex scroll-mt-28 flex-wrap items-end justify-between gap-x-8 gap-y-4 md:scroll-mt-20">
        <div>
          <p className="mb-2 text-sm font-bold text-brand-deep">{copy.platform}</p>
          <h2 id="home-reviews-heading">{copy.heading}</h2>
        </div>
        <a href={GOOGLE_REVIEWS.profileUrl} target="_blank" rel="noopener noreferrer" className={`inline-flex flex-col rounded-xl border border-brand-line bg-white px-4 py-2.5 text-sm font-semibold text-brand-deep shadow-card hover:border-brand-deep ${FOCUS}`}>
          <span className="flex items-center gap-2">
            <ReviewStars />
            <span className="font-bold text-brand-dark" aria-hidden="true">{GOOGLE_REVIEWS.rating}</span>
            <span className="sr-only">{copy.rating}</span>
          </span>
          <span className="mt-1 flex items-center gap-1.5">{copy.readAll} <ArrowUpRight size={15} aria-hidden="true" /></span>
        </a>
      </div>

      <figure id="home-review-project" aria-label={review.project} className="m-0 grid overflow-hidden rounded-2xl bg-brand-navy shadow-card lg:grid-cols-[1.1fr_1fr]">
        <div className="relative aspect-[5/4] overflow-hidden bg-white lg:aspect-auto lg:min-h-96 xl:min-h-[29rem]">
          <Image
            key={review.slug}
            src={review.image}
            alt={review.imageAlt}
            fill
            sizes="(max-width: 1023px) 94vw, (max-width: 1376px) 49vw, 680px"
            className="object-cover"
            style={{ objectPosition: review.imagePosition }}
          />
          {reviews.length > 1 && (
            <div className="pointer-events-none absolute inset-x-0 top-1/2 flex -translate-y-1/2 justify-between px-3 sm:px-4">
              <button type="button" aria-label={copy.previous} className={ARROW_BUTTON} onClick={() => moveReview(-1)}>
                <ArrowLeft size={20} aria-hidden="true" />
              </button>
              <button type="button" aria-label={copy.next} className={ARROW_BUTTON} onClick={() => moveReview(1)}>
                <ArrowRight size={20} aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
        <figcaption className="flex min-w-0 flex-col justify-center p-6 text-white sm:p-9 xl:p-12" aria-live="polite" aria-atomic="true">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-semibold text-sky-100">
            <ReviewStars />
            <span className="sr-only">{copy.stars}</span>
            <span>{review.isExcerpt ? copy.excerpt : copy.source}</span>
          </div>
          <blockquote lang={review.language} className="mt-4 font-heading text-lg leading-relaxed font-medium tracking-tight text-white sm:text-xl xl:text-2xl xl:leading-relaxed">
            &ldquo;{review.text}&rdquo;
          </blockquote>
          <div className="mt-6 border-t border-white/20 pt-4">
            <span className="block font-bold">{review.name}</span>
            <span className="text-sm text-sky-100">{review.project}</span>
          </div>
        </figcaption>
      </figure>

      {reviews.length > 1 && (
        <div className="mt-3 grid grid-cols-3 gap-2 sm:gap-3" role="group" aria-label={copy.select}>
          {reviews.map((entry, index) => (
            <button
              key={entry.slug}
              type="button"
              aria-controls="home-review-project"
              aria-pressed={index === activeIndex}
              className={`flex min-w-0 flex-col items-start gap-2 rounded-xl border border-brand-line bg-white p-2 text-left text-xs font-semibold leading-tight text-brand-dark hover:border-brand-deep aria-pressed:border-brand-deep aria-pressed:bg-brand-tint sm:flex-row sm:items-center sm:gap-3 sm:text-sm ${FOCUS}`}
              onClick={() => setActiveIndex(index)}
            >
              <span className="relative aspect-[4/3] w-full shrink-0 overflow-hidden rounded-md sm:w-16">
                <Image src={entry.image} alt="" fill sizes="(max-width: 639px) 28vw, 64px" className="object-cover" />
              </span>
              <span className="wrap-break-word min-w-0">{entry.project}</span>
            </button>
          ))}
        </div>
      )}
    </section>
  );
}
