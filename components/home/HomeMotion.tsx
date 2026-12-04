"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function HomeMotion({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const scope = root.current;
    if (!scope) return;

    gsap.registerPlugin(ScrollTrigger);
    let ctx: gsap.Context | undefined;

    const start = () => {
      if (ctx || !scope.querySelector("#contact [data-reveal]")) return;

      ctx = gsap.context(() => {
        const mm = gsap.matchMedia();

        mm.add("(prefers-reduced-motion: no-preference)", () => {
          const rtl = document.documentElement.dir === "rtl";

          const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
          intro
            .from("[data-hero-item]", {
              autoAlpha: 0,
              y: 28,
              duration: 0.75,
              stagger: 0.08,
            })
            .from("[data-hero-photo]", { scale: 1.08, duration: 1.15, ease: "power2.out" }, 0.1)
            .from(".hero-card", { autoAlpha: 0, y: 22, duration: 0.6, stagger: 0.14 }, 0.4);

          gsap.to("[data-hero-photo]", {
            yPercent: 8,
            ease: "none",
            scrollTrigger: {
              trigger: "[data-hero]",
              start: "top top",
              end: "bottom top",
              scrub: 0.6,
            },
          });

          gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
            gsap.from(element, {
              autoAlpha: 0,
              y: 32,
              duration: 0.75,
              ease: "power3.out",
              scrollTrigger: {
                trigger: element,
                start: "top 88%",
                once: true,
              },
            });
          });

          gsap.from("[data-process-line='x']", {
            scaleX: 0,
            transformOrigin: rtl ? "right center" : "left center",
            duration: 0.9,
            ease: "power2.out",
            scrollTrigger: {
              trigger: "[data-process]",
              start: "top 78%",
              once: true,
            },
          });

          gsap.from("[data-process-line='y']", {
            scaleY: 0,
            transformOrigin: "top center",
            duration: 0.9,
            ease: "power2.out",
            scrollTrigger: {
              trigger: "[data-process]",
              start: "top 85%",
              once: true,
            },
          });

          gsap.from("[data-process-step]", {
            autoAlpha: 0,
            y: 18,
            duration: 0.55,
            stagger: 0.08,
            ease: "power3.out",
            scrollTrigger: {
              trigger: "[data-process]",
              start: "top 80%",
              once: true,
            },
          });
        });
      }, scope);

      ScrollTrigger.refresh();
    };

    start();
    const observer = new MutationObserver(start);
    observer.observe(scope, { childList: true, subtree: true });

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);

    return () => {
      observer.disconnect();
      window.removeEventListener("load", refresh);
      ctx?.revert();
    };
  }, []);

  return <div ref={root}>{children}</div>;
}
