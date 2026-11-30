"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowUpRight, Star } from "lucide-react";
import { GOOGLE_REVIEWS } from "@/lib/reviews";
import styles from "./HomeReviewsGallery.module.css";

const COPY = {
  en: {
    platform: "Google reviews",
    heading: "See why customers give us five stars",
    rating: `${GOOGLE_REVIEWS.rating} out of 5 stars`,
    readAll: "Read reviews on Google",
    excerpt: "Google review excerpt",
    stars: "5 out of 5 stars",
    carousel: "Customer reviews and project photos",
  },
  es: {
    platform: "Reseñas de Google",
    heading: "Por qué nuestros clientes nos dan cinco estrellas",
    rating: `${GOOGLE_REVIEWS.rating} de 5 estrellas`,
    readAll: "Lee las reseñas en Google",
    excerpt: "Extracto de una reseña de Google",
    stars: "5 de 5 estrellas",
    carousel: "Reseñas y fotos de proyectos",
  },
};

const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-deep";
const REVIEW_SET = "m-0 grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-3";
const LOOP_SET = "motion-safe:flex motion-safe:w-max motion-safe:shrink-0 motion-safe:pr-4";

function ReviewStars() {
  return (
    <span className="inline-flex gap-1 text-brand-amber" aria-hidden="true">
      {[0, 1, 2, 3, 4].map((star) => <Star key={star} size={16} fill="currentColor" strokeWidth={0} />)}
    </span>
  );
}

export default function HomeReviewsGallery({ className, locale, reviews }) {
  const railRef = useRef(null);
  const reviewSetRef = useRef(null);
  const copy = COPY[locale];
  // Four desktop cards cover the maximum width of the homepage container.
  const canLoop = reviews.length >= 4;
  const listClass = canLoop ? `${REVIEW_SET} ${LOOP_SET}` : REVIEW_SET;

  useEffect(() => {
    if (!canLoop) return;

    const rail = railRef.current;
    const reviewSet = reviewSetRef.current;
    let cycleWidth = 0;
    let scrollBoundary = 0;

    function measure() {
      const width = reviewSet.getBoundingClientRect().width;
      const boundary = (width - rail.clientWidth) / 2;
      if (boundary <= 0) {
        cycleWidth = 0;
        return;
      }
      if (width === cycleWidth && boundary === scrollBoundary) return;

      const progress = cycleWidth ? (rail.scrollLeft % cycleWidth) / cycleWidth : 0;
      cycleWidth = width;
      scrollBoundary = boundary;
      const position = progress * width;
      rail.scrollLeft = position < boundary ? position + width : position;
    }

    function wrapScroll() {
      if (!cycleWidth) return;

      // Recenter native scrolling between identical cards without touching autoplay.
      const position = rail.scrollLeft - scrollBoundary;
      if (position < -1 || position > cycleWidth + 1) {
        rail.scrollLeft -= Math.floor(position / cycleWidth) * cycleWidth;
      }
    }

    measure();
    const resize = new ResizeObserver(measure);
    resize.observe(rail);
    resize.observe(reviewSet);
    rail.addEventListener("scroll", wrapScroll, { passive: true });

    return () => {
      resize.disconnect();
      rail.removeEventListener("scroll", wrapScroll);
    };
  }, [canLoop]);

  const cards = reviews.map((review) => (
    <li key={review.slug} className={`flex min-w-0 ${canLoop ? "motion-safe:w-[min(82vw,22rem)] motion-safe:shrink-0" : ""}`}>
      <figure className="m-0 flex w-full flex-col rounded-2xl border border-brand-line bg-white p-5 shadow-card">
        <div className="flex min-h-5 flex-wrap items-center gap-x-3 gap-y-1">
          <ReviewStars />
          <span className="sr-only">{copy.stars}</span>
          {review.isExcerpt && <span className="text-xs font-medium text-brand-muted">{copy.excerpt}</span>}
        </div>
        <blockquote lang={review.language} className="mt-3 mb-5 text-sm leading-6 text-pretty text-brand-dark sm:text-base">
          &ldquo;{review.text}&rdquo;
        </blockquote>
        <div className="relative mt-auto aspect-[2/1] overflow-hidden rounded-lg bg-brand-cream">
          <Image
            src={review.image}
            alt={review.imageAlt}
            fill
            sizes="(prefers-reduced-motion: reduce) and (max-width: 639px) 90vw, (max-width: 429px) 72vw, 310px"
            style={{ objectFit: review.imageFit, objectPosition: review.imagePosition }}
          />
        </div>
        <figcaption className="mt-4">
          <span className="block text-sm font-bold text-brand-navy">{review.name}</span>
          <span className="text-sm text-brand-muted">{review.project}</span>
        </figcaption>
      </figure>
    </li>
  ));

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

      <div
        ref={railRef}
        id="home-review-carousel"
        role="group"
        aria-label={copy.carousel}
        tabIndex={canLoop ? 0 : undefined}
        className={canLoop ? `py-1 motion-safe:-mx-5 motion-safe:overflow-x-auto motion-safe:overscroll-x-contain motion-safe:[scrollbar-width:none] sm:motion-safe:-mx-8 lg:motion-safe:-mx-12 ${FOCUS}` : ""}
      >
        <div className={canLoop ? styles.track : undefined} style={canLoop ? { "--review-loop-duration": `${reviews.length * 10}s` } : undefined}>
          <ul ref={reviewSetRef} className={listClass}>{cards}</ul>
          {canLoop && [1, 2].map((copyIndex) => (
            <ul key={copyIndex} aria-hidden="true" className={`${listClass} motion-reduce:hidden`}>{cards}</ul>
          ))}
        </div>
      </div>
    </section>
  );
}
