"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";

export default function PageLoader() {
  const [progress, setProgress] = useState(0);
  const [isDone, setIsDone] = useState(false);
  const overlayRef = useRef(null);
  const barRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const state = { value: 0 };
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let finished = false;
    let fallbackTimer;
    let revealTween;
    let rampTween;

    const updateVisual = () => {
      const next = Math.round(state.value);
      setProgress(next);
      if (barRef.current) {
        gsap.set(barRef.current, {
          scaleX: state.value / 100,
          transformOrigin: "left center",
        });
      }
    };

    const completeAndReveal = () => {
      if (finished) return;
      finished = true;
      window.clearTimeout(fallbackTimer);
      rampTween?.kill();

      gsap.to(state, {
        value: 100,
        duration: prefersReduced ? 0.15 : 0.45,
        ease: "power2.out",
        onUpdate: updateVisual,
        onComplete: () => {
          setProgress(100);
          const overlay = overlayRef.current;
          if (!overlay) {
            document.body.style.overflow = previousOverflow;
            setIsDone(true);
            return;
          }

          if (prefersReduced) {
            revealTween = gsap.to(overlay, {
              autoAlpha: 0,
              duration: 0.2,
              onComplete: () => {
                document.body.style.overflow = previousOverflow;
                setIsDone(true);
              },
            });
            return;
          }

          const tl = gsap.timeline({
            delay: 0.18,
            onComplete: () => {
              document.body.style.overflow = previousOverflow;
              setIsDone(true);
            },
          });

          if (contentRef.current) {
            tl.to(contentRef.current, {
              autoAlpha: 0,
              y: -20,
              duration: 0.3,
              ease: "power2.in",
            });
          }

          tl.to(
            overlay,
            {
              yPercent: -100,
              duration: 0.72,
              ease: "power4.inOut",
            },
            "-=0.12"
          );

          revealTween = tl;
        },
      });
    };

    // Ramp smoothly to 85% while waiting for the page to finish loading
    rampTween = gsap.to(state, {
      value: 85,
      duration: 0.9,
      ease: "power2.out",
      onUpdate: updateVisual,
    });

    const handleLoad = () => {
      completeAndReveal();
    };

    if (document.readyState === "complete") {
      fallbackTimer = window.setTimeout(completeAndReveal, 850);
    } else {
      window.addEventListener("load", handleLoad, { once: true });
      // Hard safety fallback so slow assets never block the site
      fallbackTimer = window.setTimeout(completeAndReveal, 3500);
    }

    return () => {
      window.removeEventListener("load", handleLoad);
      window.clearTimeout(fallbackTimer);
      rampTween?.kill();
      revealTween?.kill();
      gsap.killTweensOf(state);
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  if (isDone) return null;

  return (
    <div
      ref={overlayRef}
      role="status"
      aria-live="polite"
      aria-label={`Loading website ${progress}%`}
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-[linear-gradient(135deg,#AA141B_0%,#AA141B_38%,#D96B14_70%,#F8C80C_100%)] px-6"
    >
      <div
        ref={contentRef}
        className="flex w-full max-w-[300px] flex-col items-center text-center sm:max-w-[340px]"
      >
        {/* Brand logo */}
        <Image
          src="/logo.png"
          alt="KR logo"
          width={88}
          height={88}
          preload
          className="h-20 w-20 object-contain brightness-0 invert drop-shadow-md sm:h-22 sm:w-22"
        />

        {/* Centered 0–100 counter */}
        <div className="font-display mt-5 flex items-baseline justify-center leading-none text-white tabular-nums drop-shadow-sm">
          <span className="text-7xl tracking-tight sm:text-8xl">
            {String(progress).padStart(2, "0")}
          </span>
          <span className="ml-1 text-3xl text-white/90 sm:text-4xl">%</span>
        </div>

        {/* Compact centered progress bar */}
        <div
          aria-hidden="true"
          className="mt-5 h-1.5 w-full overflow-hidden rounded-full bg-white/30"
        >
          <div
            ref={barRef}
            className="h-full w-full origin-left scale-x-0 rounded-full bg-white"
          />
        </div>

        <p className="mt-4 text-xs font-semibold tracking-[0.2em] text-white/90 uppercase drop-shadow-xs">
          Clean Solar Energy
        </p>
      </div>
    </div>
  );
}
