import { useState, useEffect } from 'react';

interface HeroPhotoSliderProps {
  images: { id: string; src: string; caption: string; category: string }[];
  intervalMs?: number;
  fill?: boolean; // true = fills parent container (parent must be position:relative)
}

export default function HeroPhotoSlider({
  images,
  intervalMs = 4000,
  fill = false,
}: HeroPhotoSliderProps) {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || !images.length) return;
    const t = setInterval(() => setCurrent((i) => (i + 1) % images.length), intervalMs);
    return () => clearInterval(t);
  }, [images.length, intervalMs, paused]);

  if (!images.length) return null;

  const next = () => setCurrent((i) => (i + 1) % images.length);
  const prev = () => setCurrent((i) => (i - 1 + images.length) % images.length);

  /* ─── Fill mode: stretches to fill a position:relative parent ─── */
  if (fill) {
    return (
      <div
        className="absolute inset-0 overflow-hidden"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {/* Photos */}
        {images.map((img, idx) => (
          <div
            key={img.id}
            className="absolute inset-0 transition-opacity duration-1000 ease-in-out"
            style={{
              opacity: idx === current ? 1 : 0,
              zIndex: idx === current ? 1 : 0,
              pointerEvents: idx === current ? 'auto' : 'none',
            }}
          >
            <img
              src={img.src}
              alt={img.caption}
              className="h-full w-full object-cover object-center"
              loading={idx === 0 ? 'eager' : 'lazy'}
            />
          </div>
        ))}

        {/* Bottom gradient + controls */}
        <div
          className="absolute inset-x-0 bottom-0 z-10 flex items-end justify-between px-5 pb-5 pt-20"
          style={{
            background: 'linear-gradient(to top, rgba(26,23,20,0.6) 0%, transparent 100%)',
          }}
        >
          {/* Dots */}
          <div className="flex items-center gap-1.5">
            {images.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                aria-label={`Go to photo ${i + 1}`}
                className="transition-all duration-400"
                style={{
                  height: 2,
                  width: i === current ? 20 : 6,
                  borderRadius: 1,
                  backgroundColor:
                    i === current ? 'var(--color-accent-light)' : 'rgba(255,255,255,0.35)',
                }}
              />
            ))}
          </div>

          {/* Prev / Next */}
          <div className="flex items-center gap-2">
            <button
              onClick={prev}
              aria-label="Previous"
              className="flex h-7 w-7 items-center justify-center rounded-full transition-colors duration-200"
              style={{ backgroundColor: 'rgba(0,0,0,0.35)', color: '#fff' }}
            >
              <svg viewBox="0 0 24 24" className="h-3 w-3 fill-current">
                <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z" />
              </svg>
            </button>
            <button
              onClick={next}
              aria-label="Next"
              className="flex h-7 w-7 items-center justify-center rounded-full transition-colors duration-200"
              style={{ backgroundColor: 'rgba(0,0,0,0.35)', color: '#fff' }}
            >
              <svg viewBox="0 0 24 24" className="h-3 w-3 fill-current">
                <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    );
  }

  /* ─── Default mode: aspect-ratio constrained card ─────────────── */
  return (
    <div
      className="relative mx-auto w-full overflow-visible"
      style={{ aspectRatio: '3/4', maxWidth: 420 }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="relative h-full w-full overflow-hidden" style={{ borderRadius: 2 }}>
        {images.map((img, idx) => (
          <div
            key={img.id}
            className="absolute inset-0 transition-opacity duration-1000 ease-in-out"
            style={{
              opacity: idx === current ? 1 : 0,
              zIndex: idx === current ? 1 : 0,
              pointerEvents: idx === current ? 'auto' : 'none',
            }}
          >
            <img
              src={img.src}
              alt={img.caption}
              className="h-full w-full object-cover object-center"
              loading={idx === 0 ? 'eager' : 'lazy'}
            />
          </div>
        ))}

        {/* Gradient + controls */}
        <div
          className="absolute inset-x-0 bottom-0 z-10 flex items-end justify-between px-4 pb-4 pt-16"
          style={{
            background: 'linear-gradient(to top, rgba(26,23,20,0.55) 0%, transparent 100%)',
          }}
        >
          <div className="flex items-center gap-1.5">
            {images.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                aria-label={`Go to photo ${i + 1}`}
                className="transition-all duration-400"
                style={{
                  height: 2,
                  width: i === current ? 16 : 5,
                  borderRadius: 1,
                  backgroundColor:
                    i === current ? 'var(--color-accent-light)' : 'rgba(255,255,255,0.35)',
                }}
              />
            ))}
          </div>
          <div className="flex items-center gap-1.5">
            <button
              onClick={prev}
              aria-label="Previous"
              className="flex h-6 w-6 items-center justify-center rounded-full"
              style={{ backgroundColor: 'rgba(0,0,0,0.35)', color: '#fff' }}
            >
              <svg viewBox="0 0 24 24" className="h-2.5 w-2.5 fill-current">
                <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z" />
              </svg>
            </button>
            <button
              onClick={next}
              aria-label="Next"
              className="flex h-6 w-6 items-center justify-center rounded-full"
              style={{ backgroundColor: 'rgba(0,0,0,0.35)', color: '#fff' }}
            >
              <svg viewBox="0 0 24 24" className="h-2.5 w-2.5 fill-current">
                <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
