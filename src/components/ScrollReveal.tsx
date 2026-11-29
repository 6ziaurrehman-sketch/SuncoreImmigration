"use client";

import { useEffect } from "react";

export default function ScrollReveal() {
  useEffect(() => {
    if (typeof window === "undefined") return;

    const revealElements = document.querySelectorAll(".suncore-rv");

    revealElements.forEach((el) => {
      el.classList.add("suncore-rv-ready");
    });

    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries, io) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("suncore-in");
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );

      revealElements.forEach((el) => {
        observer.observe(el);
      });

      return () => observer.disconnect();
    } else {
      revealElements.forEach((el) => {
        el.classList.add("suncore-in");
      });
    }
  }, []);

  return null;
}
