"use client";

import { useEffect, useRef, useState } from "react";
import Button from "@/components/Button";
import { showDevNotices, siteConfig } from "@/lib/config";
import {
  activeChapter,
  chapterOpacity,
  scrollProgress,
} from "@/lib/scrollHero";

/**
 * Home page hero: a short film that plays forward as the visitor scrolls down
 * and backward as they scroll up, with captions that change along the way.
 *
 * The page reserves the full scroll height from the first paint, so nothing
 * below it moves when the video arrives (no layout shift). Visitors who prefer
 * reduced motion, or have no JavaScript, get a normal one-screen hero with a
 * still image and the first caption, handled in CSS alone. If the video fails
 * to load, the still image stays and the captions still change.
 *
 * The film is made from photographs supplied by the owner (see
 * tools/hero-film/encode-footage.sh). The owner has confirmed permission
 * (lib/config.ts → heroFootage); a credit line is shown if one is set.
 */

// Served from /media/video/ so functions/media/video/[[path]].ts can add the
// byte-range support that iPhone Safari needs to play them.
const DESKTOP_SRC = "/media/video/hero-1280.mp4";
const MOBILE_SRC = "/media/video/hero-portrait.mp4";
const HEADER_HEIGHT = 64; // matches the sticky header (h-16)

const chapters = [
  {
    eyebrow: "An independent guide to the Gilbert, Phoenix & Line Islands",
    title: "Discover Kiribati",
    body: "A remote Pacific nation of atolls and lagoons, spread across three time zones and thousands of kilometres of ocean — home to a resilient culture, warm hospitality, and some of the most untouched coastlines left on Earth.",
  },
  {
    eyebrow: "The islands",
    title: "Life shaped by the ocean",
    body: "Across the atolls, fishing and the sea are part of everyday life.",
  },
  {
    eyebrow: "The people and places",
    title: "Stay, eat and explore with local businesses",
    body: "Find places to stay, guided trips, local food and community experiences — with every listing clearly labelled.",
  },
  {
    eyebrow: "Start here",
    title: "Plan your journey",
    body: "Begin with the islands, then build a trip around what you want to see and do.",
  },
] as const;

// Credit line under the film: the credit if there is one. If permission has
// not been confirmed, an honest draft notice (only while dev notices are on).
const footageNote = siteConfig.heroFootage.credit
  ? `Hero photographs: ${siteConfig.heroFootage.credit}`
  : !siteConfig.heroFootage.cleared && showDevNotices
    ? "Draft hero footage — photo credits and licences to be confirmed."
    : null;

// Without JavaScript nothing can scrub the film, so collapse to one screen.
const noScriptCss = `[data-hero]{height:auto!important}[data-hero-frame]{position:relative!important;height:auto!important;min-height:min(40rem,calc(100svh - 4rem))}[data-hero-extra],[data-hero-cue]{display:none!important}`;

export default function ScrollHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const captionRefs = useRef<Array<HTMLDivElement | null>>([]);
  const cueRef = useRef<HTMLDivElement>(null);
  const [videoReady, setVideoReady] = useState(false);
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const section = sectionRef.current;
    const video = videoRef.current;
    if (!section || !video) return;
    section.dataset.scrub = "true";

    let current = 0;
    let frame = 0;
    let ready = false;

    function update() {
      frame = 0;
      if (!section || !video) return;
      const rect = section.getBoundingClientRect();
      const pinned = window.innerHeight - HEADER_HEIGHT;
      const progress = scrollProgress(
        rect.top,
        rect.height,
        pinned,
        HEADER_HEIGHT,
      );

      captionRefs.current.forEach((el, index) => {
        if (!el) return;
        const opacity = chapterOpacity(progress, index);
        el.style.opacity = String(opacity);
        el.style.transform = `translateY(${(1 - opacity) * 14}px)`;
      });
      if (cueRef.current) {
        cueRef.current.style.opacity = String(Math.max(0, 1 - progress / 0.04));
      }
      setActive(activeChapter(progress));

      if (!ready) return;
      // Ease toward the scroll position so the film glides rather than jumps.
      const target = progress * (video.duration || 0);
      current += (target - current) * 0.22;
      if (Math.abs(target - current) < 0.004) current = target;
      if (Math.abs(video.currentTime - current) > 0.01) {
        video.currentTime = current;
      }
      if (current !== target) schedule();
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    function onLoaded() {
      ready = true;
      setVideoReady(true);
      schedule();
    }

    // Fetch the film only once the page itself has finished loading, so it
    // never competes with the content people came for.
    function startVideo() {
      if (!video) return;
      video.muted = true;
      video.preload = "auto";
      video.addEventListener("loadeddata", onLoaded, { once: true });
      video.src = window.matchMedia("(max-width: 768px)").matches
        ? MOBILE_SRC
        : DESKTOP_SRC;
      video.load();
    }
    if (document.readyState === "complete") startVideo();
    else window.addEventListener("load", startVideo, { once: true });

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    schedule();

    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("load", startVideo);
      video.removeEventListener("loadeddata", onLoaded);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      data-hero=""
      aria-label="Introduction to Kiribati"
      className="group relative h-[380vh] bg-ocean text-warm-white motion-reduce:h-auto"
    >
      <noscript>
        <style>{noScriptCss}</style>
      </noscript>
      <div
        data-hero-frame=""
        className="sticky top-16 h-[calc(100svh-4rem)] overflow-hidden motion-reduce:relative motion-reduce:top-auto motion-reduce:h-auto motion-reduce:min-h-[min(40rem,calc(100svh-4rem))]"
      >
        {/* Still image: the first frame, or a brighter frame for visitors who
            prefer reduced motion. The film fades in on top of it. */}
        <picture>
          <source
            media="(prefers-reduced-motion: reduce) and (max-width: 768px)"
            srcSet="/media/hero-still-portrait.jpg"
          />
          <source
            media="(prefers-reduced-motion: reduce)"
            srcSet="/media/hero-still.jpg"
          />
          <source
            media="(max-width: 768px)"
            srcSet="/media/hero-start-portrait.jpg"
          />
          <img
            src="/media/hero-start.jpg"
            alt=""
            width={1280}
            height={720}
            fetchPriority="high"
            className="absolute inset-0 h-full w-full object-cover"
          />
        </picture>
        <video
          ref={videoRef}
          muted
          playsInline
          preload="none"
          aria-hidden="true"
          tabIndex={-1}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
            videoReady ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* Darkening so the captions stay readable on any frame. */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-ocean/85 via-ocean/35 to-ocean/10"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-ocean/55 via-ocean/10 to-transparent"
        />

        <div className="container-wide relative flex h-full min-h-[inherit] flex-col justify-end pb-24 pt-16 sm:pb-28">
          <div className="relative min-h-[17rem] sm:min-h-[15rem]">
            {chapters.map((chapter, index) => {
              const isFirst = index === 0;
              const isLast = index === chapters.length - 1;
              const isActive = active === index;
              return (
                <div
                  key={chapter.title}
                  ref={(el) => {
                    captionRefs.current[index] = el;
                  }}
                  data-hero-extra={isFirst ? undefined : ""}
                  inert={!isActive}
                  aria-hidden={!isActive}
                  className={`absolute inset-x-0 bottom-0 max-w-xl ${
                    isFirst ? "" : "motion-reduce:hidden"
                  }`}
                  style={{ opacity: isFirst ? 1 : 0 }}
                >
                  <p className="label-caps text-sand">{chapter.eyebrow}</p>
                  {isFirst ? (
                    <h1 className="mt-3 font-display text-4xl leading-tight text-warm-white sm:text-5xl lg:text-6xl">
                      {chapter.title}
                    </h1>
                  ) : (
                    <h2 className="mt-3 font-display text-3xl leading-tight text-warm-white sm:text-4xl">
                      {chapter.title}
                    </h2>
                  )}
                  <p className="mt-4 text-base text-warm-white/90 sm:text-lg">
                    {chapter.body}
                  </p>
                  {(isFirst || isLast) && (
                    <div
                      className={`mt-6 flex flex-wrap gap-4 ${
                        isFirst ? "group-data-[scrub=true]:hidden" : ""
                      }`}
                    >
                      <Button href="/destinations" variant="secondary">
                        Explore the Islands
                      </Button>
                      <Button href="/experiences" variant="outline">
                        Discover Local Experiences
                      </Button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div
          ref={cueRef}
          data-hero-cue=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-16 text-center text-xs uppercase tracking-[0.2em] text-warm-white/80 motion-reduce:hidden sm:bottom-20"
        >
          Scroll
          <span className="mx-auto mt-2 block h-6 w-px bg-warm-white/60" />
        </div>

        <div className="container-wide absolute inset-x-0 bottom-3 flex items-center justify-between gap-4 text-xs text-warm-white/75">
          {footageNote && <p>{footageNote}</p>}
          <a
            href="#after-hero"
            data-hero-cue=""
            className="ml-auto shrink-0 whitespace-nowrap rounded px-2 py-1 text-warm-white/90 underline hover:text-warm-white motion-reduce:hidden"
          >
            Skip intro
          </a>
        </div>
      </div>
    </section>
  );
}
