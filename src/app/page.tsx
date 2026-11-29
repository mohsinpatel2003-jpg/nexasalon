import HomeClient from "@/components/HomeClient";

/**
 * Home Page — Server Component Composition Root
 *
 * Isolates interactive smooth-scrolling, GSAP animations, and booking state
 * inside HomeClient so metadata, JSON-LD, and static HTML stay server-rendered.
 */
export default function HomePage() {
  return <HomeClient />;
}
