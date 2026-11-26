import { useCallback, useEffect, useRef, useState } from 'react';

type CopySource = 'hero' | 'footer' | null;

async function writeToClipboard(text: string): Promise<boolean> {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall through to selection-based fallback
    }
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    textarea.style.pointerEvents = 'none';
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    textarea.setSelectionRange(0, text.length);
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export function useCopyEmail(email: string, onAnnounce: (message: string) => void) {
  const [copiedFrom, setCopiedFrom] = useState<CopySource>(null);
  const [copyErrorFrom, setCopyErrorFrom] = useState<CopySource>(null);
  const timerRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    return () => {
      window.clearTimeout(timerRef.current);
    };
  }, []);

  const copyEmail = useCallback(
    async (source: Exclude<CopySource, null>) => {
      window.clearTimeout(timerRef.current);
      const ok = await writeToClipboard(email);

      if (ok) {
        setCopyErrorFrom(null);
        setCopiedFrom(source);
        onAnnounce('Email copied to clipboard');
      } else {
        setCopiedFrom(null);
        setCopyErrorFrom(source);
        onAnnounce(`Could not copy automatically. Email address is ${email}`);
      }

      timerRef.current = window.setTimeout(() => {
        setCopiedFrom(null);
        setCopyErrorFrom(null);
      }, 2500);
    },
    [email, onAnnounce]
  );

  return { copiedFrom, copyErrorFrom, copyEmail };
}
