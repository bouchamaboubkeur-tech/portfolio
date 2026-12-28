"use client";

import { Play, X } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import styles from "./DemoVideo.module.css";
import type { ProjectDemo } from "@/types/portfolio";

export default function DemoVideo({ video, title }: { video: ProjectDemo; title: string }) {
  const playerId = useId();
  const trigger = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const media = useRef<HTMLVideoElement>(null);
  const [closing, setClosing] = useState(false);
  const [failed, setFailed] = useState(false);
  const label = `${title} demo`;

  useEffect(() => {
    if (!closing) return;
    const timer = setTimeout(() => setClosing(false), 150);
    return () => clearTimeout(timer);
  }, [closing]);

  function close() {
    media.current?.pause();
    setClosing(Boolean(media.current));
    setOpen(false);
    requestAnimationFrame(() => trigger.current?.focus({ preventScroll: true }));
  }

  return (
    <div className={styles.demo} onKeyDown={event => {
      if (open && event.key === "Escape" && !document.fullscreenElement) close();
    }}>
      <div className={styles.frame} data-open={open}>
        <button
          ref={trigger}
          type="button"
          aria-expanded={open}
          aria-controls={playerId}
          tabIndex={open ? -1 : 0}
          className={styles.trigger}
          onClick={() => {
            setClosing(false);
            setFailed(false);
            setOpen(true);
          }}
        >
          <Play size={15} fill="currentColor" aria-hidden="true" />
          Watch demo
        </button>
        <div id={playerId} className={styles.player} inert={!open}>
          {(open || closing) && (
            <>
              <button
                type="button"
                ref={button => { if (open) button?.focus({ preventScroll: true }); }}
                className="absolute right-3 top-3 z-10 grid size-9 cursor-pointer place-items-center rounded-full bg-black/70 text-white hover:bg-black focus-visible:outline-black"
                aria-label="Close demo"
                onClick={close}
              >
                <X size={18} />
              </button>
              {"youtubeId" in video ? (
                <iframe
                  title={label}
                  className="size-full"
                  src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(video.youtubeId)}?autoplay=1`}
                  allow="autoplay; encrypted-media; picture-in-picture"
                  allowFullScreen
                />
              ) : failed ? (
                <p role="alert" className="p-4 text-center text-sm">
                  This video couldn’t play. <a className="underline" href={video.src}>Open video file</a>
                </p>
              ) : (
                <video
                  ref={media}
                  className="size-full min-h-0 min-w-0 object-contain"
                  aria-label={label}
                  src={video.src}
                  controls
                  playsInline
                  autoPlay
                  onError={() => setFailed(true)}
                >
                  {video.captions && (
                    <track kind="captions" src={video.captions.src} srcLang={video.captions.language} label={video.captions.label} default />
                  )}
                </video>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
