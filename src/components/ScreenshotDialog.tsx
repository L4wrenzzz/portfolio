import { useEffect, useId, useRef } from 'react';
import type { ScreenshotItem } from '../data/portfolio';
import { CloseIcon } from './Icons';

interface ScreenshotDialogProps {
  screenshots: readonly ScreenshotItem[];
  activeIndex: number | null;
  onChangeIndex: (index: number) => void;
  onClose: () => void;
}

export function ScreenshotDialog({
  screenshots,
  activeIndex,
  onChangeIndex,
  onClose,
}: ScreenshotDialogProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const titleId = useId();
  const activeShot = activeIndex !== null ? screenshots[activeIndex] : null;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (activeIndex !== null && !dialog.open) {
      dialog.showModal();
    } else if (activeIndex === null && dialog.open) {
      dialog.close();
    }
  }, [activeIndex]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      onClose();
    };

    dialog.addEventListener('close', handleClose);

    // Mandatory fallback for browsers without declarative <dialog closedby="any"> support (e.g., Safari)
    const supportsClosedBy = 'closedBy' in HTMLDialogElement.prototype;
    const handleBackdropClick = (event: MouseEvent) => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      const insideDialog =
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width;

      if (!insideDialog) {
        dialog.close();
      }
    };

    if (!supportsClosedBy) {
      dialog.addEventListener('click', handleBackdropClick);
    }

    return () => {
      dialog.removeEventListener('close', handleClose);
      if (!supportsClosedBy) {
        dialog.removeEventListener('click', handleBackdropClick);
      }
    };
  }, [onClose]);

  const handleStep = (delta: number) => {
    if (activeIndex === null) return;
    const nextIndex = (activeIndex + delta + screenshots.length) % screenshots.length;
    onChangeIndex(nextIndex);
  };

  return (
    <dialog
      ref={dialogRef}
      className="screenshot-dialog"
      closedby="any"
      aria-labelledby={titleId}
    >
      {activeShot && activeIndex !== null && (
        <div className="dialog-shell">
          <div className="dialog-header">
            <h2 id={titleId} className="dialog-title">
              Dahan: {activeShot.label}
            </h2>
            <button
              type="button"
              className="dialog-close-btn"
              onClick={() => dialogRef.current?.close()}
              aria-label="Close screenshot viewer"
            >
              <CloseIcon />
              <span>Close</span>
            </button>
          </div>

          <div className="dialog-media">
            <picture>
              <source type="image/webp" srcSet={activeShot.webp780} />
              <img
                src={activeShot.pngFallback}
                alt={activeShot.alt}
                width={activeShot.width}
                height={activeShot.height}
              />
            </picture>
          </div>

          <div className="dialog-footer">
            <p className="dialog-caption">{activeShot.caption}</p>
            <div className="dialog-nav">
              <button
                type="button"
                className="btn-secondary"
                onClick={() => handleStep(-1)}
              >
                Previous screen
              </button>
              <span className="dialog-counter" aria-live="polite">
                {activeIndex + 1} / {screenshots.length}
              </span>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => handleStep(1)}
              >
                Next screen
              </button>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
