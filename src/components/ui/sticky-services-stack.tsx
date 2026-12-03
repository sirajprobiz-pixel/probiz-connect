// Adapted from the sticky services stack supplied by the user.
"use client";

import React, { useId, useRef } from "react";
import { useAnimationActivity } from "../../hooks/use-animation-activity";
import "./sticky-services-stack.css";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

export type StickyServicesTheme = "auto" | "light" | "dark";
export type ServicePreviewVariant =
  | "identities"
  | "systems"
  | "guidelines"
  | "toolkits"
  | "direction"
  | "prototyping"
  | "spatial"
  | "designops";

export interface CardColorPalette {
  lightSurface: string;
  darkSurface: string;
  lightGradient: string;
  darkGradient: string;
  spotlightColor: string;
  accentDot: string;
  badgeClasses: string;
  numberGlow: string;
}

export interface ServiceStackItem {
  id: string;
  indexLabel?: string;
  category: string;
  headline: string;
  description: string;
  previewVariant?: ServicePreviewVariant;
  customPreview?: React.ReactNode;
  palette?: CardColorPalette;
}

const CARD_PALETTES: CardColorPalette[] = [
  // 1. Acid Lime & Obsidian
  {
    lightSurface: "bg-[#F9FAF5] text-zinc-950 border-black/10",
    darkSurface: "bg-[#090B08] text-zinc-50 border-lime-400/15",
    lightGradient:
      "radial-gradient(80% 90% at 88% 12%, rgba(217, 249, 157, 0.75) 0%, rgba(236, 252, 203, 0.3) 50%, transparent 100%)",
    darkGradient:
      "radial-gradient(75% 85% at 86% 14%, rgba(163, 230, 53, 0.16) 0%, rgba(77, 124, 15, 0.08) 52%, transparent 100%)",
    spotlightColor: "rgba(163, 230, 53, 0.12)",
    accentDot: "bg-lime-400",
    badgeClasses:
      "border-lime-600/25 bg-lime-500/10 text-lime-950 dark:border-lime-400/25 dark:bg-lime-400/10 dark:text-lime-300",
    numberGlow: "dark:text-lime-50",
  },
  // 2. Electric Cobalt & Midnight
  {
    lightSurface: "bg-[#F5F8FF] text-zinc-950 border-black/10",
    darkSurface: "bg-[#080A11] text-zinc-50 border-blue-400/15",
    lightGradient:
      "radial-gradient(80% 90% at 85% 15%, rgba(147, 197, 253, 0.72) 0%, rgba(199, 210, 254, 0.35) 50%, transparent 100%)",
    darkGradient:
      "radial-gradient(75% 85% at 85% 15%, rgba(59, 130, 246, 0.2) 0%, rgba(99, 102, 241, 0.09) 55%, transparent 100%)",
    spotlightColor: "rgba(59, 130, 246, 0.14)",
    accentDot: "bg-blue-400",
    badgeClasses:
      "border-blue-600/25 bg-blue-500/10 text-blue-950 dark:border-blue-400/25 dark:bg-blue-400/10 dark:text-blue-300",
    numberGlow: "dark:text-blue-50",
  },
  // 3. Sunset Coral & Espresso
  {
    lightSurface: "bg-[#FDF7F4] text-zinc-950 border-black/10",
    darkSurface: "bg-[#0F0908] text-zinc-50 border-orange-400/15",
    lightGradient:
      "radial-gradient(80% 90% at 88% 14%, rgba(253, 186, 116, 0.68) 0%, rgba(254, 205, 211, 0.4) 50%, transparent 100%)",
    darkGradient:
      "radial-gradient(75% 85% at 88% 14%, rgba(249, 115, 22, 0.18) 0%, rgba(244, 63, 94, 0.08) 55%, transparent 100%)",
    spotlightColor: "rgba(249, 115, 22, 0.13)",
    accentDot: "bg-orange-400",
    badgeClasses:
      "border-orange-600/25 bg-orange-500/10 text-orange-950 dark:border-orange-400/25 dark:bg-orange-400/10 dark:text-orange-300",
    numberGlow: "dark:text-orange-50",
  },
  // 4. Emerald Mint & Deep Teal
  {
    lightSurface: "bg-[#F3FAF8] text-zinc-950 border-black/10",
    darkSurface: "bg-[#070E0C] text-zinc-50 border-emerald-400/15",
    lightGradient:
      "radial-gradient(80% 90% at 86% 15%, rgba(110, 231, 183, 0.65) 0%, rgba(165, 243, 252, 0.35) 50%, transparent 100%)",
    darkGradient:
      "radial-gradient(75% 85% at 86% 15%, rgba(16, 185, 129, 0.18) 0%, rgba(6, 182, 212, 0.08) 55%, transparent 100%)",
    spotlightColor: "rgba(16, 185, 129, 0.13)",
    accentDot: "bg-emerald-400",
    badgeClasses:
      "border-emerald-600/25 bg-emerald-500/10 text-emerald-950 dark:border-emerald-400/25 dark:bg-emerald-400/10 dark:text-emerald-300",
    numberGlow: "dark:text-emerald-50",
  },
  // 5. Hyper Violet & Plum Obsidian
  {
    lightSurface: "bg-[#F8F6FC] text-zinc-950 border-black/10",
    darkSurface: "bg-[#0B0810] text-zinc-50 border-purple-400/15",
    lightGradient:
      "radial-gradient(80% 90% at 88% 14%, rgba(216, 180, 254, 0.72) 0%, rgba(245, 208, 254, 0.38) 50%, transparent 100%)",
    darkGradient:
      "radial-gradient(75% 85% at 88% 14%, rgba(168, 85, 247, 0.2) 0%, rgba(236, 72, 153, 0.09) 55%, transparent 100%)",
    spotlightColor: "rgba(168, 85, 247, 0.14)",
    accentDot: "bg-purple-400",
    badgeClasses:
      "border-purple-600/25 bg-purple-500/10 text-purple-950 dark:border-purple-400/25 dark:bg-purple-400/10 dark:text-purple-300",
    numberGlow: "dark:text-purple-50",
  },
  // 6. Electric Cyan & Abyssal Slate
  {
    lightSurface: "bg-[#F2FAFD] text-zinc-950 border-black/10",
    darkSurface: "bg-[#070C10] text-zinc-50 border-cyan-400/15",
    lightGradient:
      "radial-gradient(80% 90% at 85% 15%, rgba(103, 232, 249, 0.65) 0%, rgba(186, 230, 253, 0.35) 50%, transparent 100%)",
    darkGradient:
      "radial-gradient(75% 85% at 85% 15%, rgba(6, 182, 212, 0.19) 0%, rgba(14, 165, 233, 0.08) 55%, transparent 100%)",
    spotlightColor: "rgba(6, 182, 212, 0.14)",
    accentDot: "bg-cyan-400",
    badgeClasses:
      "border-cyan-600/25 bg-cyan-500/10 text-cyan-950 dark:border-cyan-400/25 dark:bg-cyan-400/10 dark:text-cyan-300",
    numberGlow: "dark:text-cyan-50",
  },
  // 7. Crimson Rose & Velvet Noir
  {
    lightSurface: "bg-[#FDF5F7] text-zinc-950 border-black/10",
    darkSurface: "bg-[#10080B] text-zinc-50 border-rose-400/15",
    lightGradient:
      "radial-gradient(80% 90% at 87% 13%, rgba(253, 164, 175, 0.68) 0%, rgba(254, 205, 211, 0.36) 50%, transparent 100%)",
    darkGradient:
      "radial-gradient(75% 85% at 87% 13%, rgba(244, 63, 94, 0.19) 0%, rgba(225, 29, 72, 0.08) 55%, transparent 100%)",
    spotlightColor: "rgba(244, 63, 94, 0.13)",
    accentDot: "bg-rose-400",
    badgeClasses:
      "border-rose-600/25 bg-rose-500/10 text-rose-950 dark:border-rose-400/25 dark:bg-rose-400/10 dark:text-rose-300",
    numberGlow: "dark:text-rose-50",
  },
  // 8. Solar Gold & Smoked Bronze
  {
    lightSurface: "bg-[#FCF9F2] text-zinc-950 border-black/10",
    darkSurface: "bg-[#0E0C08] text-zinc-50 border-amber-400/15",
    lightGradient:
      "radial-gradient(80% 90% at 86% 14%, rgba(252, 211, 77, 0.68) 0%, rgba(254, 240, 138, 0.35) 50%, transparent 100%)",
    darkGradient:
      "radial-gradient(75% 85% at 86% 14%, rgba(245, 158, 11, 0.18) 0%, rgba(217, 119, 6, 0.08) 55%, transparent 100%)",
    spotlightColor: "rgba(245, 158, 11, 0.13)",
    accentDot: "bg-amber-400",
    badgeClasses:
      "border-amber-600/25 bg-amber-500/10 text-amber-950 dark:border-amber-400/25 dark:bg-amber-400/10 dark:text-amber-300",
    numberGlow: "dark:text-amber-50",
  },
];

let grainTexture: string | undefined;
function NoiseTextureOverlay(_: { isDarkForced: boolean; isLightForced: boolean }) {
  if (!grainTexture) {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 128;
    const context = canvas.getContext("2d");
    if (context) {
      const pixels = context.createImageData(128, 128);
      let seed = 17;
      for (let i = 0; i < pixels.data.length; i += 4) {
        seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
        pixels.data[i] = pixels.data[i + 1] = pixels.data[i + 2] = seed >>> 24;
        pixels.data[i + 3] = 255;
      }
      context.putImageData(pixels, 0, 0);
      grainTexture = canvas.toDataURL();
    }
  }
  return <div className="workday-noise" style={{ backgroundImage: grainTexture ? `url(${grainTexture})` : undefined }} aria-hidden="true" />;
}

const EDITORIAL_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];
export interface StickyServicesStackProps extends React.HTMLAttributes<HTMLElement> {
  sectionLabel?: string;
  sectionIntro?: string;
  ctaLabel?: string;
  ctaHref?: string;
  onCtaClick?: React.MouseEventHandler<HTMLAnchorElement>;
  items: ServiceStackItem[];
  cardCount?: number;
  theme?: StickyServicesTheme;
  enableStackDimming?: boolean;
  animatePreviews?: boolean;
}

interface StickyServiceCardProps {
  item: ServiceStackItem;
  index: number;
  total: number;
  enableStackDimming: boolean;
  animatePreviews: boolean;
  prefersReducedMotion: boolean;
  isDarkForced: boolean;
  isLightForced: boolean;
}

function StickyServiceCard({
  item,
  index,
  total,
  enableStackDimming,
  animatePreviews,
  prefersReducedMotion,
  isDarkForced,
  isLightForced,
}: StickyServiceCardProps) {
  const cardRef = useRef<HTMLLIElement>(null);
  const headingId = useId();
  const sceneActive = useAnimationActivity(cardRef);
  const isLast = index === total - 1;

  const palette = item.palette ?? CARD_PALETTES[index % CARD_PALETTES.length];

  // মাউস-ট্র্যাকিং স্পটলাইট মোশন ভ্যালু
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove(e: React.MouseEvent<HTMLElement>) {
    if (prefersReducedMotion || !sceneActive) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  }

  const spotlightBg = useMotionTemplate`radial-gradient(520px circle at ${mouseX}px ${mouseY}px, ${palette.spotlightColor}, transparent 75%)`;

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start start", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 26,
    mass: 0.25,
  });

  const shouldDim = enableStackDimming && !prefersReducedMotion && !isLast;

  const overlayOpacity = useTransform(
    smoothProgress,
    [0.08, 0.88],
    shouldDim ? [0, 1] : [0, 0]
  );

  const cardScale = useTransform(
    smoothProgress,
    [0.08, 0.92],
    shouldDim ? [1, 0.968] : [1, 1]
  );

  const cardY = useTransform(
    smoothProgress,
    [0.08, 0.92],
    shouldDim ? [0, -14] : [0, 0]
  );

  // বড় সংখ্যার জন্য হালকা স্ক্রল প্যারালাক্স
  const numberParallaxY = useTransform(
    smoothProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [0, -24]
  );

  const surfaceClasses = isDarkForced
    ? palette.darkSurface
    : isLightForced
      ? palette.lightSurface
      : `${palette.lightSurface} dark:${palette.darkSurface.split(" ").join(" dark:")}`;

  const mutedTextClasses = isDarkForced
    ? "text-zinc-400"
    : isLightForced
      ? "text-zinc-600"
      : "text-zinc-600 dark:text-zinc-400";

  const dimOverlayClasses = isDarkForced
    ? "bg-[#050507]/65"
    : isLightForced
      ? "bg-zinc-900/14"
      : "bg-zinc-900/14 dark:bg-[#050507]/65";

  return (
    <li
      ref={cardRef}
      data-motion-active={sceneActive}
      className="sticky top-0 list-none"
      style={{ zIndex: index + 1 }}
    >
      <motion.article
        aria-labelledby={headingId}
        onMouseMove={handleMouseMove}
        style={{
          scale: cardScale,
          y: cardY,
          transformOrigin: "top center",
        }}
        className={cn(
          "group relative w-full overflow-hidden border-t will-change-transform",
          index > 0 &&
            "shadow-[0_-14px_40px_rgba(0,0,0,0.08)] dark:shadow-[0_-18px_48px_rgba(0,0,0,0.72)]",
          surfaceClasses
        )}
      >
        {/* টপ এজ সূক্ষ্ম গ্লাস হাইলাইট লাইন */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-20 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-60"
        />

        {/* প্রতিটি কার্ডের নিজস্ব ট্রেন্ডিং মেস গ্রেডিয়েন্ট */}
        <div
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-0 z-[1]",
            isDarkForced
              ? "hidden"
              : isLightForced
                ? "block"
                : "block dark:hidden"
          )}
          style={{ background: palette.lightGradient }}
        />
        <div
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-0 z-[1]",
            isDarkForced
              ? "block"
              : isLightForced
                ? "hidden"
                : "hidden dark:block"
          )}
          style={{ background: palette.darkGradient }}
        />

        {/* মাউস-ট্র্যাকিং স্পটলাইট গ্লো */}
        {!prefersReducedMotion && (
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[1] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            style={{ background: spotlightBg }}
          />
        )}

        {/* প্রিমিয়াম নয়েজ টেক্সচার লেয়ার */}
        <NoiseTextureOverlay
          isDarkForced={isDarkForced}
          isLightForced={isLightForced}
        />

        {/* স্ক্রল স্ট্যাক ডিমিং ওভারলে */}
        <motion.div
          aria-hidden="true"
          style={{ opacity: overlayOpacity }}
          className={cn(
            "pointer-events-none absolute inset-0 z-20",
            dimOverlayClasses
          )}
        />

        {/* মেইন কন্টেন্ট গ্রিড */}
        <div className="relative z-10 mx-auto grid w-full max-w-[1440px] grid-cols-1 gap-y-6 px-6 pt-8 pb-16 sm:px-10 sm:pt-10 sm:pb-24 md:grid-cols-12 md:gap-x-6">
          <div className="overflow-hidden md:col-span-3">
            <motion.span
              style={{ y: numberParallaxY }}
              initial={
                prefersReducedMotion
                  ? false
                  : { y: "45%", opacity: 0 }
              }
              whileInView={{ y: "0%", opacity: 1 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.72, ease: EDITORIAL_EASE }}
              className={cn(
                "block text-[4.5rem] leading-[0.84] font-medium tracking-[-0.05em] tabular-nums select-none sm:text-[6.5rem] lg:text-[8.75rem]",
                palette.numberGlow
              )}
              aria-hidden="true"
            >
              {item.indexLabel ?? String(index + 1)}
            </motion.span>
          </div>

          <div className="flex flex-col md:col-span-7 md:col-start-6">
            <div className="overflow-hidden">
              <motion.h3
                id={headingId}
                initial={
                  prefersReducedMotion
                    ? false
                    : { y: "32%", opacity: 0 }
                }
                whileInView={{ y: "0%", opacity: 1 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  duration: 0.7,
                  delay: 0.08,
                  ease: EDITORIAL_EASE,
                }}
                className="max-w-[560px] text-[1.625rem] leading-[1.08] font-medium tracking-[-0.03em] sm:text-[2.125rem] lg:text-[2.5rem]"
              >
                {item.headline}
              </motion.h3>
            </div>

            <motion.div
              initial={
                prefersReducedMotion
                  ? false
                  : { y: 18, scale: 0.96, opacity: 0 }
              }
              whileInView={{ y: 0, scale: 1, opacity: 1 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{
                type: "spring",
                stiffness: 240,
                damping: 24,
                delay: 0.12,
              }}
              className="mt-8 mb-8"
            >
              {item.customPreview}
            </motion.div>

            <motion.p
              initial={prefersReducedMotion ? false : { y: 14, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{
                duration: 0.62,
                delay: 0.18,
                ease: EDITORIAL_EASE,
              }}
              className={cn(
                "max-w-[500px] text-[12.5px] leading-[1.55] font-normal sm:text-[13.5px]",
                mutedTextClasses
              )}
            >
              {item.description}
            </motion.p>
          </div>
        </div>
      </motion.article>
    </li>
  );
}

export const StickyServicesStack = React.forwardRef<
  HTMLElement,
  StickyServicesStackProps
>(
  (
    {
      sectionLabel = "How it comes together",
      sectionIntro = "One workday. Every connection counts.",
      ctaLabel = "Explore the platform",
      ctaHref = "/platform",
      onCtaClick,
      items,
      cardCount,
      theme = "dark",
      enableStackDimming = true,
      animatePreviews = true,
      className,
      ...rest
    },
    ref
  ) => {
    const prefersReducedMotion = Boolean(useReducedMotion());
    const sectionTitleId = useId();
    const containerRef = useRef<HTMLElement>(null);

    const isDarkForced = theme === "dark";
    const isLightForced = theme === "light";

    const { scrollYProgress } = useScroll({
      target: containerRef,
      offset: ["start start", "end end"],
    });

    const scaleX = useSpring(scrollYProgress, {
      stiffness: 180,
      damping: 30,
      restDelta: 0.001,
    });

    const containerThemeClasses = isDarkForced
      ? "bg-[#09090B] text-zinc-50"
      : isLightForced
        ? "bg-white text-zinc-950"
        : "bg-white text-zinc-950 dark:bg-[#09090B] dark:text-zinc-50";

    const baseItems = items;
    const clampedCount =
      typeof cardCount === "number" && Number.isFinite(cardCount)
        ? Math.max(1, Math.min(baseItems.length, Math.round(cardCount)))
        : baseItems.length;
    const visibleItems = baseItems.slice(0, clampedCount);

    return (
      <section
        ref={(node) => {
          (containerRef as React.MutableRefObject<HTMLElement | null>).current =
            node;
          if (typeof ref === "function") ref(node);
          else if (ref)
            (ref as React.MutableRefObject<HTMLElement | null>).current = node;
        }}
        aria-labelledby={sectionTitleId}
        className={cn(
          "workday-stack relative w-full font-sans antialiased",
          containerThemeClasses,
          className
        )}
        style={{
          fontFamily:
            '"Onest", "Inter", Arial, sans-serif',
        }}
        {...rest}
      >
        {/* টপ স্ক্রল প্রোগ্রেস বার */}
        {!prefersReducedMotion && (
          <motion.div
            aria-hidden="true"
            style={{ scaleX }}
            className="sticky top-0 z-50 h-[2px] w-full origin-left bg-gradient-to-r from-lime-400 via-cyan-400 to-purple-500 opacity-80"
          />
        )}

        <header className="mx-auto grid w-full max-w-[1440px] grid-cols-1 gap-y-4 px-6 pt-10 pb-14 sm:px-10 sm:pt-12 sm:pb-20 md:grid-cols-12 md:items-start md:gap-x-6">
          <div className="md:col-span-5">
            <h2
              id={sectionTitleId}
              className="text-[12.5px] font-medium tracking-[-0.01em] text-zinc-400 sm:text-[13px]"
            >
              {sectionLabel}
            </h2>
          </div>

          <div className="md:col-span-4">
            <p className="max-w-[260px] text-[12.5px] leading-[1.38] font-medium tracking-[-0.01em] sm:text-[13px]">
              {sectionIntro}
            </p>
          </div>

          <div className="md:col-span-3 md:flex md:justify-end">
            {ctaLabel && (
              <motion.a
                whileHover={prefersReducedMotion ? undefined : { x: 2 }}
                href={ctaHref}
                onClick={onCtaClick}
                className={cn(
                  "inline-flex items-center gap-1.5 border-b pb-0.5 text-[12.5px] font-medium tracking-[-0.01em] transition-opacity duration-200 hover:opacity-75 focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none sm:text-[13px]",
                  isDarkForced
                    ? "border-zinc-50 focus-visible:ring-zinc-400 focus-visible:ring-offset-[#09090B]"
                    : isLightForced
                      ? "border-zinc-950 focus-visible:ring-zinc-900 focus-visible:ring-offset-white"
                      : "border-zinc-950 focus-visible:ring-zinc-900 focus-visible:ring-offset-white dark:border-zinc-50 dark:focus-visible:ring-zinc-400 dark:focus-visible:ring-offset-[#09090B]"
                )}
              >
                <span>{ctaLabel}</span>
                <span aria-hidden="true">↗</span>
              </motion.a>
            )}
          </div>
        </header>

        <ol className="relative m-0 flex flex-col p-0">
          {visibleItems.map((item, idx) => (
            <StickyServiceCard
              key={item.id}
              item={item}
              index={idx}
              total={visibleItems.length}
              enableStackDimming={enableStackDimming}
              animatePreviews={animatePreviews}
              prefersReducedMotion={prefersReducedMotion}
              isDarkForced={isDarkForced}
              isLightForced={isLightForced}
            />
          ))}
        </ol>
      </section>
    );
  }
);

StickyServicesStack.displayName = "StickyServicesStack";

export {
  StickyServicesStack as component,
  StickyServicesStack as Component,
};
export default StickyServicesStack;
