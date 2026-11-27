import { useCallback, useEffect } from "react";

interface LightboxProps {
  images: string[];
  index: number | null;
  onClose: () => void;
  onNavigate: (i: number) => void;
}

export default function Lightbox({ images, index, onClose, onNavigate }: LightboxProps) {
  const close = useCallback(onClose, [onClose]);
  const next = useCallback(() => {
    if (index === null) return;
    onNavigate((index + 1) % images.length);
  }, [index, images.length, onNavigate]);
  const prev = useCallback(() => {
    if (index === null) return;
    onNavigate((index - 1 + images.length) % images.length);
  }, [index, images.length, onNavigate]);

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [index, close, next, prev]);

  if (index === null) return null;

  return (
    <div
      className="animate-fade fixed inset-0 z-[100] flex items-center justify-center bg-charcoal/95 p-4 md:p-10"
      role="dialog"
      aria-modal="true"
      aria-label="Image gallery"
      onClick={close}
    >
      <button
        onClick={close}
        className="absolute right-5 top-5 z-10 flex h-11 w-11 items-center justify-center border border-ivory/40 text-ivory transition hover:bg-ivory hover:text-charcoal"
        aria-label="Close gallery"
      >
        ✕
      </button>
      <span className="absolute left-5 top-6 text-[11px] uppercase tracking-[0.2em] text-ivory/60">
        {index + 1} / {images.length}
      </span>

      <button
        onClick={(e) => {
          e.stopPropagation();
          prev();
        }}
        className="absolute left-3 z-10 flex h-12 w-12 items-center justify-center border border-ivory/40 text-xl text-ivory transition hover:bg-ivory hover:text-charcoal md:left-8"
        aria-label="Previous image"
      >
        ←
      </button>

      <figure className="animate-scale max-h-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
        <img src={images[index]} alt={`Gallery image ${index + 1}`} className="max-h-[78vh] w-full object-contain" />
        <figcaption className="mt-4 text-center text-[11px] uppercase tracking-[0.2em] text-ivory/50">
          FORME — Conceptual Study
        </figcaption>
      </figure>

      <button
        onClick={(e) => {
          e.stopPropagation();
          next();
        }}
        className="absolute right-3 z-10 flex h-12 w-12 items-center justify-center border border-ivory/40 text-xl text-ivory transition hover:bg-ivory hover:text-charcoal md:right-8"
        aria-label="Next image"
      >
        →
      </button>
    </div>
  );
}
