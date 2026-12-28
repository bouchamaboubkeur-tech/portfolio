import fs from "fs";
import path from "path";
import Image from "next/image";
import Link from "next/link";
import { User, ArrowDown, MapPin, Mail } from "lucide-react";

/**
 * Checks for a user-provided profile picture in /public/images/.
 * Supports .jpg, .jpeg, .png, and .webp formats.
 */
function getProfileImagePath(): string | null {
  const supportedExtensions = ["jpg", "jpeg", "png", "webp"];
  for (const ext of supportedExtensions) {
    const filename = `profile.${ext}`;
    const fullPath = path.join(process.cwd(), "public", "images", filename);
    if (fs.existsSync(fullPath)) {
      return `/images/${filename}`;
    }
  }
  return null;
}

export default function HeroSection() {
  const profileImage = getProfileImagePath();

  return (
    <section id="hero" aria-label="Introduction"
      className="mx-auto grid w-full max-w-6xl items-center gap-8 px-6 py-10 md:grid-cols-[34%_1fr] md:gap-[7%] md:py-18 lg:py-22">
      <div className="relative mx-auto aspect-[5/6] w-full max-w-60 overflow-hidden rounded-[22px] bg-surface md:max-w-none">
        {profileImage ? (
          <Image src={profileImage} alt="Boubkeur Bouchama" fill preload
            sizes="(max-width: 767px) 240px, 380px" className="object-cover" />
        ) : <User className="m-auto h-full w-1/3" />}
        <div className="absolute bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-2.5 whitespace-nowrap rounded-full bg-white px-4 py-2 text-xs font-medium">
          <span className="size-2 rounded-full bg-emerald-500 ring-4 ring-emerald-50"/>
          Available for internships
        </div>
      </div>
      <div className="text-center md:text-left">
        <p className="flex items-center justify-center gap-3 text-xs font-semibold tracking-[.16em] text-muted-foreground uppercase md:justify-start">
          <span className="hidden h-px w-8 bg-current md:block"/> Data Science &amp; AI Engineer
        </p>
        <h1 className="mt-4 text-[clamp(2.2rem,8vw,3.8rem)] leading-[1.07] font-semibold tracking-[-.058em] md:text-[clamp(2rem,5.55vw,4.05rem)]">
          Boubkeur Bouchama
        </h1>
        <p className="mx-auto mt-5 max-w-[57ch] text-base leading-[1.7] text-muted-foreground md:mx-0 lg:text-lg">
          I work across data science and machine learning, with a special interest in large language models and agentic AI.
          After studying at École Nationale Polytechnique, I’m now pursuing the TRIED master’s (M2) within the Paris-Saclay network.
        </p>
        <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-sm text-muted-foreground md:justify-start">
          <MapPin size={16}/> Paris, France <span className="mx-1 size-1 rounded-full bg-neutral-400"/> Open to relocation
        </div>
        <div className="mt-8 flex flex-wrap justify-center gap-3 text-sm font-medium md:justify-start">
          <Link href="/#projects" className="inline-flex h-12 items-center gap-3 rounded-lg bg-foreground px-4 text-white hover:bg-neutral-800 sm:px-6">
            View projects <ArrowDown size={17}/>
          </Link>
          <Link href="/#contact" className="inline-flex h-12 items-center gap-2 rounded-lg border border-black/15 px-4 hover:bg-muted sm:px-6">
            <Mail size={17}/> Get in touch
          </Link>
        </div>
      </div>
    </section>
  );
}
