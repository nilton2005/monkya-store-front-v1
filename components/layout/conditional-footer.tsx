"use client";

import { usePathname } from "next/navigation";
import Footer from "./footer";

const FULLSCREEN_ROUTES = ["/ai-designer", "/admin"];

export function ConditionalFooter() {
  const pathname = usePathname();
  const isFullscreen = FULLSCREEN_ROUTES.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`),
  );

  if (isFullscreen) return null;
  return <Footer />;
}
