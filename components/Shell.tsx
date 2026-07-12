"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/anim";
import Preloader from "./Preloader";
import Cursor from "./Cursor";
import Nav from "./Nav";
import ScrollProgress from "./ScrollProgress";

type ShellContext = {
  introDone: boolean;
  scrollTo: (target: string) => void;
  lockScroll: (lock: boolean) => void;
};

const Ctx = createContext<ShellContext>({
  introDone: false,
  scrollTo: () => {},
  lockScroll: () => {},
});

export const useShell = () => useContext(Ctx);

export default function Shell({ children }: { children: React.ReactNode }) {
  const [introDone, setIntroDone] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);
  const lockCount = useRef(0);

  useEffect(() => {
    if (prefersReducedMotion()) {
      setTimeout(() => ScrollTrigger.refresh(), 100);
      return;
    }
    const lenis = new Lenis({ lerp: 0.11, wheelMultiplier: 1 });
    lenisRef.current = lenis;
    lenis.stop(); // held until the preloader finishes

    lenis.on("scroll", ScrollTrigger.update);
    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Recalculate trigger positions once fonts have settled.
  useEffect(() => {
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
  }, []);

  const lockScroll = useCallback((lock: boolean) => {
    lockCount.current = Math.max(0, lockCount.current + (lock ? 1 : -1));
    const locked = lockCount.current > 0;
    if (lenisRef.current) {
      if (locked) lenisRef.current.stop();
      else lenisRef.current.start();
    }
    document.documentElement.style.overflow = locked ? "hidden" : "";
  }, []);

  const scrollTo = useCallback((target: string) => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { duration: 1.4, offset: 0 });
    } else {
      document.querySelector(target)?.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  const handleIntroDone = useCallback(() => {
    setIntroDone(true);
    lenisRef.current?.start();
    ScrollTrigger.refresh();
    // honor deep links like /#work once the preloader releases the page
    const hash = window.location.hash;
    if (hash && document.querySelector(hash)) {
      if (lenisRef.current) lenisRef.current.scrollTo(hash, { immediate: true });
      else document.querySelector(hash)?.scrollIntoView();
      ScrollTrigger.refresh();
    }
  }, []);

  return (
    <Ctx.Provider value={{ introDone, scrollTo, lockScroll }}>
      <Preloader onDone={handleIntroDone} />
      <Cursor />
      <ScrollProgress />
      <Nav />
      {children}
    </Ctx.Provider>
  );
}
