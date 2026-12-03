"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { CalendarDays, MapPin } from "lucide-react";
import { weddingConfig } from "@/config/wedding";
import { FloatingParticles } from "@/components/features/floating-particles";
import { Monogram } from "@/components/opening/monogram";
import { FloralCorner } from "@/components/ui/floral-corner";
import { OrnamentDivider } from "@/components/ui/ornament-divider";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

// Small line above the names. Change it here if you want other wording.
const EYEBROW = "يتشرف بدعوتكم لحضور حفل زفافهما";

// The container only orchestrates: it makes its children appear one by one.
const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.2, delayChildren: 0.15 },
  },
};

// Every direct child fades in and rises slightly.
const itemVariants: Variants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: EASE },
  },
};

type HeroSectionProps = {
  // false while the envelope intro covers the page; true once it opens.
  // This keeps the entrance animation from playing behind the envelope.
  ready?: boolean;
};

export function HeroSection({ ready = true }: HeroSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const isActive = Boolean(prefersReducedMotion) || ready;

  const { groom, bride, date, venue, invitation } = weddingConfig;

  return (
    <section
      id="top"
      // The hero is a little shorter than the screen on purpose, so the top of
      // the next (dark) section peeks in at the bottom. That strip tells the
      // guest right away that the page continues below.
      className="relative isolate flex min-h-[calc(100dvh-6rem)] flex-col items-center justify-center overflow-hidden bg-ivory px-6 py-12 text-center sm:py-20"
    >
      {/* Soft glow behind the names */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[42%] -z-10 size-[26rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-rose-soft/40 blur-3xl sm:size-[36rem]"
      />

      {/* Atmosphere */}
      <FloatingParticles />
      <FloralCorner position="top-left" className="text-rose/60" />
      <FloralCorner position="top-right" className="text-rose/60" />
      <FloralCorner position="bottom-left" className="text-rose/60" />
      <FloralCorner position="bottom-right" className="text-rose/60" />

      {/* Content */}
      <motion.div
        variants={containerVariants}
        initial={prefersReducedMotion ? "visible" : "hidden"}
        animate={isActive ? "visible" : "hidden"}
        className="relative z-10 flex w-full max-w-3xl flex-col items-center"
      >
        {/* The monogram draws itself only once the section is active */}
        <motion.div variants={itemVariants} className="size-28 sm:size-40">
          {isActive && <Monogram className="w-full" />}
        </motion.div>

        <motion.p
          variants={itemVariants}
          className="mt-5 font-text text-lg text-sage-deep sm:mt-6 sm:text-xl"
        >
          {EYEBROW}
        </motion.p>

        {/* The names, with the round map button beside them (on the left
            side of the screen). The button is only shown if there is a map link. */}
        <motion.div
          variants={itemVariants}
          className="relative mt-3 w-full sm:mt-4"
        >
          <h1 className="font-script leading-[1.3] text-burgundy">
            <span className="block text-6xl sm:text-7xl md:text-8xl">
              {groom.nameAr}
            </span>
            <span className="block font-roman text-4xl text-gold sm:text-5xl">
              &amp;
            </span>
            <span className="block text-6xl sm:text-7xl md:text-8xl">
              {bride.nameAr}
            </span>
          </h1>

          {venue.mapsUrl && (
            <a
              href={venue.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`افتح موقع ${venue.nameAr} على الخريطة`}
              className="group absolute left-0 top-1/2 flex size-14 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-gold bg-ivory/90 text-burgundy shadow-sm ring-1 ring-gold/50 ring-offset-[3px] ring-offset-ivory transition-colors hover:bg-rose-soft sm:left-2 sm:size-[4.5rem]"
            >
              <MapPin
                size={22}
                strokeWidth={1.5}
                className="text-burgundy"
                aria-hidden="true"
              />
              <span className="mt-0.5 font-text text-[0.8rem] leading-none sm:text-sm">
                الموقع
              </span>
            </a>
          )}
        </motion.div>

        <motion.div variants={itemVariants} className="w-full">
          <OrnamentDivider className="my-5 sm:my-6" />
        </motion.div>

        <motion.p
          variants={itemVariants}
          className="max-w-xl text-balance font-text text-xl text-ink-soft sm:text-2xl"
        >
          {invitation.heroPhrase}
        </motion.p>

        <motion.div
          variants={itemVariants}
          className="mt-7 flex flex-col items-center gap-2.5 sm:mt-10 sm:gap-3"
        >
          <p className="flex items-center gap-2.5 font-text text-xl text-burgundy sm:text-2xl">
            <CalendarDays
              size={22}
              strokeWidth={1.5}
              className="text-gold"
              aria-hidden="true"
            />
            <span>
              {date.weekdayAr} {date.dayLabel} {date.monthAr} {date.year}
            </span>
          </p>

          {/* dir="ltr" keeps the numbers in the order 10 / 12 / 2026 */}
          <p
            dir="ltr"
            className="font-roman text-lg tracking-[0.2em] text-ink-soft"
          >
            {date.numeric}
          </p>

          <p className="flex items-center gap-2.5 font-script text-2xl text-burgundy sm:text-3xl">
            <MapPin
              size={22}
              strokeWidth={1.5}
              className="text-gold"
              aria-hidden="true"
            />
            <span>{venue.nameAr}</span>
          </p>
        </motion.div>
      </motion.div>
    </section>
  );
}
