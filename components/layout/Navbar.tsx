"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Download, Menu, X } from "lucide-react";

const sections = [
  ["hero", "Home"], ["projects", "Projects"], ["events", "Associations"],
  ["skills", "Skills"], ["contact", "Contact"],
];

export default function Navbar() {
  const path = usePathname();
  const [active, setActive] = useState("hero");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (path !== "/") return;
    function update() {
      const current = sections.filter(([id]) => {
        const section = document.getElementById(id);
        return section && section.getBoundingClientRect().top <= 110;
      });
      setActive(window.innerHeight + scrollY >= document.documentElement.scrollHeight - 2
        ? "contact" : current.at(-1)?.[0] ?? "hero");
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [path]);

  return (
    <header className="sticky top-0 z-50 border-b bg-white/95 backdrop-blur-md"
      onKeyDown={e => { if (e.key === "Escape") setOpen(false); }}>
      <div className="mx-auto flex h-17 max-w-6xl items-center justify-between px-6 md:h-19">
        <Link href="/#hero" onClick={() => setOpen(false)} aria-label="Boubkeur Bouchama home"
          className="text-[29px] font-extrabold tracking-[-0.085em]">BB.</Link>
        <nav id="navigation" aria-label="Primary"
          className={(open ? "flex" : "hidden") + " absolute inset-x-0 top-full flex-col border-b bg-white px-6 py-3 md:static md:flex md:flex-row md:gap-8 md:border-0 md:bg-transparent md:p-0 md:pl-20"}>
          {sections.map(([id, label]) => (
            <Link key={id} href={"/#" + id} onClick={() => setOpen(false)}
              aria-current={(path === "/" ? active : path.split("/")[1]) === id ? "location" : undefined}
              className="py-2 text-sm font-medium text-muted-foreground hover:text-black aria-current:text-black aria-current:underline underline-offset-8 decoration-2">
              {label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-4">
          <a href="/cv.pdf" download className="flex items-center gap-2 rounded-lg border border-black/15 px-4 py-2 text-sm font-medium hover:bg-muted">
            <Download size={16}/> Download CV
          </a>
          <button aria-controls="navigation" aria-expanded={open} aria-label="Toggle navigation"
            onClick={() => setOpen(!open)} className="md:hidden">{open ? <X/> : <Menu/>}</button>
        </div>
      </div>
    </header>
  );
}
