"use client";

import { useEffect } from "react";

export default function PinchoEffects() {
  useEffect(() => {
    const nav = document.getElementById("main-nav");
    const onScroll = () => {
      nav?.classList.toggle("scrolled", window.scrollY > 60);
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    const revealEls = document.querySelectorAll(
      ".reveal, .reveal-left, .reveal-right, .reveal-scale",
    );
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" },
    );
    revealEls.forEach((el) => io.observe(el));

    const countEls = document.querySelectorAll<HTMLElement>(".count-num");
    const countIO = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const el = e.target as HTMLElement;
          const target = parseInt(el.dataset.target ?? "0", 10);
          const duration = 1400;
          const start = performance.now();
          const step = (now: number) => {
            const progress = Math.min((now - start) / duration, 1);
            const ease = 1 - Math.pow(1 - progress, 3);
            el.textContent = String(Math.floor(ease * target));
            if (progress < 1) requestAnimationFrame(step);
            else el.textContent = String(target);
          };
          requestAnimationFrame(step);
          countIO.unobserve(el);
        });
      },
      { threshold: 0.5 },
    );
    countEls.forEach((el) => countIO.observe(el));

    const heroOrbs = document.querySelectorAll<HTMLElement>(
      ".hero-orb, .hero-orb2",
    );
    const onMouse = (e: MouseEvent) => {
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      const dx = (e.clientX - cx) / cx;
      const dy = (e.clientY - cy) / cy;
      heroOrbs.forEach((orb, i) => {
        const factor = i === 0 ? 18 : -12;
        orb.style.transform = `translate(${dx * factor}px, ${dy * factor}px)`;
      });
    };
    document.addEventListener("mousemove", onMouse, { passive: true });

    const steps = document.querySelectorAll<HTMLElement>(".process-step");
    const onEnter = (step: HTMLElement) => () => {
      steps.forEach((s) => (s.style.opacity = "0.5"));
      step.style.opacity = "1";
    };
    const onLeave = () => {
      steps.forEach((s) => (s.style.opacity = ""));
    };
    const stepHandlers: Array<{
      el: HTMLElement;
      enter: () => void;
      leave: () => void;
    }> = [];
    steps.forEach((step) => {
      const enter = onEnter(step);
      step.addEventListener("mouseenter", enter);
      step.addEventListener("mouseleave", onLeave);
      stepHandlers.push({ el: step, enter, leave: onLeave });
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
      countIO.disconnect();
      document.removeEventListener("mousemove", onMouse);
      stepHandlers.forEach(({ el, enter, leave }) => {
        el.removeEventListener("mouseenter", enter);
        el.removeEventListener("mouseleave", leave);
      });
    };
  }, []);

  return null;
}
