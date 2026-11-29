"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Star } from "lucide-react";
import { GOOGLE_REVIEWS } from "@/lib/reviews";

const COPY = {
  en: {
    platform: "Google reviews",
    heading: "The work, in our customers’ words",
    rating: `${GOOGLE_REVIEWS.rating} out of 5 stars`,
    readAll: `Read all ${GOOGLE_REVIEWS.count} reviews on Google`,
    excerpt: "Google review excerpt",
    stars: "5 out of 5 stars",
    carousel: "Customer reviews and project photos",
  },
  es: {
    platform: "Reseñas de Google",
    heading: "Nuestro trabajo en palabras de nuestros clientes",
    rating: `${GOOGLE_REVIEWS.rating} de 5 estrellas`,
    readAll: `Lee las ${GOOGLE_REVIEWS.count} reseñas en Google`,
    excerpt: "Extracto de una reseña de Google",
    stars: "5 de 5 estrellas",
    carousel: "Reseñas y fotos de proyectos",
  },
};

const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-deep";
const REVIEW_SET = "m-0 flex w-max shrink-0 list-none gap-4 p-0 pr-4";
const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";
const PIXELS_PER_MILLISECOND = 0.036;

function ReviewStars() {
  return (
    <span className="inline-flex gap-1 text-brand-amber" aria-hidden="true">
      {[0, 1, 2, 3, 4].map((star) => <Star key={star} size={16} fill="currentColor" strokeWidth={0} />)}
    </span>
  );
}

export default function HomeReviewsGallery({ className, locale, reviews }) {
  const railRef = useRef(null);
  const originalRef = useRef(null);
  const cycleWidthRef = useRef(0);
  const swipeUntil = useRef(0);
  const [keyboardFocused, setKeyboardFocused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const copy = COPY[locale];
  // Four desktop cards cover the maximum width of the homepage container.
  const canLoop = reviews.length >= 4;

  useEffect(() => {
    if (!canLoop) return;

    const rail = railRef.current;
    const original = originalRef.current;

    function measureCycle() {
      const width = original.getBoundingClientRect().width;
      const previousWidth = cycleWidthRef.current;
      if (!width || width === previousWidth) return;

      const progress = previousWidth ? (rail.scrollLeft % previousWidth) / previousWidth : 0;
      cycleWidthRef.current = width;
      rail.scrollLeft = width + progress * width;
    }

    function wrapNativeScroll() {
      const width = cycleWidthRef.current;
      if (!width) return;

      // Move to the matching position one set away before the rail reaches an end.
      const position = rail.scrollLeft;
      if (position < width / 2) rail.scrollLeft = position + width;
      if (position >= width * 2) rail.scrollLeft = position - width;
    }

    measureCycle();
    const resize = new ResizeObserver(measureCycle);
    resize.observe(original);
    rail.addEventListener("scroll", wrapNativeScroll, { passive: true });

    return () => {
      resize.disconnect();
      rail.removeEventListener("scroll", wrapNativeScroll);
    };
  }, [canLoop]);

  useEffect(() => {
    if (!canLoop || keyboardFocused || hovered) return;

    const rail = railRef.current;
    const motion = window.matchMedia(REDUCED_MOTION);
    let visible = false;
    let frame;
    let previousTime;
    let cycleWidth;
    let position;

    function advance(time) {
      if (cycleWidth !== cycleWidthRef.current || time < swipeUntil.current) {
        cycleWidth = cycleWidthRef.current;
        position = rail.scrollLeft;
      } else if (previousTime !== undefined) {
        const distance = Math.min(time - previousTime, 50) * PIXELS_PER_MILLISECOND;
        position += distance;
        if (position >= cycleWidth * 2) position -= cycleWidth;
        rail.scrollLeft = position;
      }
      previousTime = time;
      frame = requestAnimationFrame(advance);
    }

    function syncPlayback() {
      cancelAnimationFrame(frame);
      if (!visible || motion.matches) return;

      cycleWidth = cycleWidthRef.current;
      position = rail.scrollLeft;
      previousTime = undefined;
      frame = requestAnimationFrame(advance);
    }

    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      syncPlayback();
    });
    intersection.observe(rail);
    motion.addEventListener("change", syncPlayback);

    return () => {
      cancelAnimationFrame(frame);
      intersection.disconnect();
      motion.removeEventListener("change", syncPlayback);
    };
  }, [canLoop, hovered, keyboardFocused]);

  function accommodateSwipe() {
    // Let native swipe momentum settle before resuming the loop.
    swipeUntil.current = performance.now() + 1000;
  }

  const cards = reviews.map((review) => (
    <li key={review.slug} className="flex w-[min(82vw,22rem)] shrink-0">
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
            sizes="(max-width: 429px) 72vw, 310px"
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
        tabIndex={0}
        className={`-mx-5 overflow-x-auto overscroll-x-contain px-5 pt-1 pb-3 [scrollbar-width:none] sm:-mx-8 sm:px-8 lg:-mx-12 lg:px-12 ${FOCUS}`}
        onPointerEnter={(event) => {
          if (event.pointerType === "mouse") setHovered(true);
        }}
        onPointerLeave={() => setHovered(false)}
        onFocus={(event) => setKeyboardFocused(event.currentTarget.matches(":focus-visible"))}
        onBlur={() => setKeyboardFocused(false)}
        onTouchStart={accommodateSwipe}
        onTouchMove={accommodateSwipe}
        onTouchEnd={accommodateSwipe}
        onTouchCancel={accommodateSwipe}
      >
        <div className="flex w-max">
          {canLoop && <ul aria-hidden="true" className={REVIEW_SET}>{cards}</ul>}
          <ul ref={originalRef} className={REVIEW_SET}>{cards}</ul>
          {canLoop && <ul aria-hidden="true" className={REVIEW_SET}>{cards}</ul>}
        </div>
      </div>
    </section>
  );
}
