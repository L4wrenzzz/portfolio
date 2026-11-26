import { useRef, useState } from 'react';
import type { ScreenshotItem } from '../data/portfolio';
import { ExpandIcon } from './Icons';

interface DahanGalleryProps {
  screenshots: readonly ScreenshotItem[];
  onSelect: (index: number) => void;
}

export function DahanGallery({ screenshots, onSelect }: DahanGalleryProps) {
  const [activeSlide, setActiveSlide] = useState(0);
  const slideRefs = useRef<Array<HTMLElement | null>>([]);
  const trackRef = useRef<HTMLDivElement | null>(null);

  const jumpToSlide = (index: number) => {
    setActiveSlide(index);
    const target = slideRefs.current[index];
    if (target && trackRef.current) {
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      trackRef.current.scrollTo({
        left: target.offsetLeft,
        behavior: reducedMotion ? 'auto' : 'smooth',
      });
    }
  };

  const handleTrackScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    const trackCenter = track.scrollLeft + track.clientWidth / 2;
    let closestIndex = 0;
    let smallestDistance = Number.POSITIVE_INFINITY;

    slideRefs.current.forEach((slide, index) => {
      if (!slide) return;
      const slideCenter = slide.offsetLeft + slide.clientWidth / 2;
      const distance = Math.abs(slideCenter - trackCenter);
      if (distance < smallestDistance) {
        smallestDistance = distance;
        closestIndex = index;
      }
    });

    setActiveSlide(closestIndex);
  };

  return (
    <div className="gallery-wrapper">
      <div className="gallery-mobile-switcher" role="group" aria-label="Jump to Dahan screenshot">
        {screenshots.map((shot, index) => (
          <button
            key={shot.id}
            type="button"
            className="gallery-jump-btn"
            aria-pressed={activeSlide === index}
            onClick={() => jumpToSlide(index)}
          >
            {shot.label}
          </button>
        ))}
      </div>

      <div
        ref={trackRef}
        className="gallery-track"
        onScroll={handleTrackScroll}
      >
        {screenshots.map((shot, index) => (
          <figure
            key={shot.id}
            ref={(el) => {
              slideRefs.current[index] = el;
            }}
            className="screenshot-figure"
          >
            <button
              type="button"
              className="screenshot-trigger"
              onClick={() => onSelect(index)}
              aria-label={`Inspect ${shot.label} screen full size`}
            >
              <span className="device-frame">
                <picture>
                  <source
                    type="image/webp"
                    srcSet={`${shot.webp480} 480w, ${shot.webp780} 780w`}
                    sizes="(max-width: 767px) 78vw, 340px"
                  />
                  <img
                    src={shot.pngFallback}
                    alt={shot.alt}
                    width={shot.width}
                    height={shot.height}
                    loading={index === 0 ? 'eager' : 'lazy'}
                    fetchPriority={index === 0 ? 'high' : 'auto'}
                    decoding="async"
                  />
                </picture>
              </span>
              <span className="screenshot-heading-row">
                <strong className="screenshot-label">{shot.label}</strong>
                <span className="screenshot-zoom-hint" aria-hidden="true">
                  <ExpandIcon />
                </span>
              </span>
            </button>

            <figcaption className="screenshot-caption">
              {shot.caption}
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
