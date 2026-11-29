"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

export default function NavigationSync() {
  const pathname = usePathname();
  const currentPathRef = useRef(pathname);

  useEffect(() => {
    currentPathRef.current = pathname;
  }, [pathname]);

  useEffect(() => {
    const handlePopState = () => {
      const targetPath = window.location.pathname;
      // If browser popped back to root '/' while Next.js is still displaying a sub-route
      if (targetPath === "/" && currentPathRef.current !== "/") {
        window.location.reload();
      }
    };

    window.addEventListener("popstate", handlePopState);
    return () => {
      window.removeEventListener("popstate", handlePopState);
    };
  }, []);

  return null;
}
