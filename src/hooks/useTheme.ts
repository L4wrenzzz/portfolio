import { useCallback, useEffect } from 'react';

type StoredScheme = 'light' | 'dark';

const STORAGE_KEY = 'color-scheme';
const DARK_QUERY = '(prefers-color-scheme: dark)';

function readStoredScheme(): StoredScheme | null {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return value === 'light' || value === 'dark' ? value : null;
  } catch {
    return null;
  }
}

function applyMetaScheme(scheme: StoredScheme | null): void {
  const meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
  if (meta) {
    meta.content = scheme ?? 'light dark';
  }
}

function readMetaScheme(): StoredScheme | null {
  const value = document
    .querySelector<HTMLMetaElement>('meta[name="color-scheme"]')
    ?.getAttribute('content');
  return value === 'light' || value === 'dark' ? value : null;
}

function getSystemScheme(): StoredScheme {
  return window.matchMedia(DARK_QUERY).matches ? 'dark' : 'light';
}

/**
 * Two-state theme toggle backed by <meta name="color-scheme"> and localStorage.
 * Defaults to the browser/OS color scheme and reverts cleanly to system tracking
 * when toggled back to match the current OS preference.
 */
export function useTheme() {
  useEffect(() => {
    applyMetaScheme(readStoredScheme());

    const handleStorage = (event: StorageEvent) => {
      if (event.key === null || event.key === STORAGE_KEY) {
        applyMetaScheme(readStoredScheme());
      }
    };

    window.addEventListener('storage', handleStorage);
    return () => {
      window.removeEventListener('storage', handleStorage);
    };
  }, []);

  const toggleTheme = useCallback((): StoredScheme => {
    const systemScheme = getSystemScheme();
    const currentRendered: StoredScheme =
      readStoredScheme() ?? readMetaScheme() ?? systemScheme;
    const target: StoredScheme = currentRendered === 'dark' ? 'light' : 'dark';

    if (target === systemScheme) {
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch {
        // Storage blocked: still apply to current page
      }
      applyMetaScheme(null);
    } else {
      try {
        localStorage.setItem(STORAGE_KEY, target);
      } catch {
        // Storage blocked: still apply to current page
      }
      applyMetaScheme(target);
    }

    return target;
  }, []);

  return { toggleTheme };
}
