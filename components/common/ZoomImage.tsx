"use client";

import Image, { type ImageProps } from "next/image";
import { X } from "lucide-react";
import { useRef, useState } from "react";

export default function ZoomImage({ src, alt, ...props }: ImageProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const thumbnail = useRef<HTMLImageElement>(null);
  const [ratio, setRatio] = useState<number | null>(null);

  function enlarge() {
    const image = thumbnail.current;
    if (!image?.naturalHeight) return;
    setRatio(image.naturalWidth / image.naturalHeight);
    dialog.current?.showModal();
  }

  return (
    <>
      <button
        type="button"
        aria-label={`Enlarge image: ${alt}`}
        aria-haspopup="dialog"
        className={props.fill ? "absolute inset-0 cursor-zoom-in" : "block w-full cursor-zoom-in"}
        onClick={enlarge}
      >
        <Image {...props} src={src} alt={alt} ref={thumbnail} />
      </button>
      <dialog
        ref={dialog}
        aria-label={alt}
        className="image-viewer"
        onClose={() => setRatio(null)}
        onClick={event => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <button
          type="button"
          className="fixed top-3 right-3 grid size-10 cursor-pointer place-items-center rounded-full bg-white text-black shadow-md"
          aria-label="Close image"
          onClick={() => dialog.current?.close()}
        >
          <X size={20} />
        </button>
        {ratio && (
          <div
            className="relative overflow-hidden rounded-lg bg-white shadow-2xl"
            style={{ width: `min(80vw, ${80 * ratio}dvh)`, aspectRatio: ratio }}
          >
            <Image src={src} alt={alt} fill unoptimized className="object-contain" />
          </div>
        )}
      </dialog>
    </>
  );
}
