import { useCallback, useState } from 'react';
import { DahanGallery } from './components/DahanGallery';
import {
  CheckIcon,
  ClockIcon,
  CopyIcon,
  DownloadIcon,
  ExternalIcon,
  GitHubIcon,
  MailIcon,
  MoonIcon,
  SunIcon,
} from './components/Icons';
import { ScreenshotDialog } from './components/ScreenshotDialog';
import { DAHAN, HOW_I_BUILD, PROFILE } from './data/portfolio';
import { useCopyEmail } from './hooks/useCopyEmail';
import { useManilaTime } from './hooks/useManilaTime';
import { useTheme } from './hooks/useTheme';

export function App() {
  const [liveMessage, setLiveMessage] = useState('');
  const [activeShotIndex, setActiveShotIndex] = useState<number | null>(null);

  const announce = useCallback((message: string) => {
    setLiveMessage('');
    window.requestAnimationFrame(() => {
      setLiveMessage(message);
    });
  }, []);

  const { toggleTheme } = useTheme();
  const manilaTime = useManilaTime(PROFILE.timeZone);
  const { copiedFrom, copyErrorFrom, copyEmail } = useCopyEmail(PROFILE.email, announce);

  const handleThemeToggle = () => {
    const nextScheme = toggleTheme();
    announce(`Switched to ${nextScheme} theme`);
  };

  const renderCopyLabel = (source: 'hero' | 'footer') => {
    if (copiedFrom === source) return 'Copied email';
    if (copyErrorFrom === source) return 'Copy failed';
    return 'Copy email';
  };

  return (
    <>
      <a href="#main-content" className="skip-link visually-hidden">
        Skip to main content
      </a>

      <header className="top-bar">
        <div className="stage top-bar-inner">
          <p className="live-location">
            <ClockIcon />
            <span>
              {PROFILE.location},{' '}
              <time dateTime={manilaTime.iso}>{manilaTime.display}</time>{' '}
              ({PROFILE.utcOffsetLabel})
            </span>
          </p>

          <button
            type="button"
            className="theme-toggle"
            onClick={handleThemeToggle}
          >
            <span className="theme-option theme-option-dark">
              <MoonIcon />
              <span>
                <span className="visually-hidden">Switch to </span>Dark
                <span className="visually-hidden"> theme</span>
              </span>
            </span>
            <span className="theme-option theme-option-light">
              <SunIcon />
              <span>
                <span className="visually-hidden">Switch to </span>Light
                <span className="visually-hidden"> theme</span>
              </span>
            </span>
          </button>
        </div>
      </header>

      <main>
        {/* Section 1: Hero */}
        <section className="hero">
          <div className="stage">
            <div className="hero-inner">
              <h1 id="main-content" className="hero-title" tabIndex={-1}>
                {PROFILE.name}
              </h1>
              <p className="hero-tagline">{PROFILE.tagline}</p>

              <div className="hero-actions">
                <a href={`mailto:${PROFILE.email}`} className="btn-primary">
                  <MailIcon />
                  <span>Email me</span>
                </a>
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => copyEmail('hero')}
                >
                  {copiedFrom === 'hero' ? <CheckIcon /> : <CopyIcon />}
                  <span>{renderCopyLabel('hero')}</span>
                </button>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  <GitHubIcon />
                  <span>GitHub</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Featured Project — Dahan */}
        <section className="project-band" id="dahan">
          <div className="stage">
            <div className="project-header">
              <div className="project-title-row">
                <h2 className="section-heading">{DAHAN.name}</h2>
                <span className="project-meta">
                  <span className="version-pill">{DAHAN.version}</span>
                  <span>{DAHAN.platforms}</span>
                </span>
              </div>

              <p className="project-summary">{DAHAN.summary}</p>

              <div className="project-actions">
                <a
                  href={DAHAN.webDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  <ExternalIcon />
                  <span>Try live web demo</span>
                </a>
                <a
                  href={DAHAN.apkDownloadUrl}
                  className="btn-secondary"
                  download
                >
                  <DownloadIcon />
                  <span>Download Android APK ({DAHAN.version})</span>
                </a>
                <a
                  href={DAHAN.releasesUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link"
                >
                  GitHub releases
                </a>
              </div>
            </div>

            <DahanGallery
              screenshots={DAHAN.screenshots}
              onSelect={setActiveShotIndex}
            />

            <div className="engineering-block">
              <h3 className="subsection-heading">Engineering notes</h3>
              <ul className="ruled-list engineering-list" role="list">
                {DAHAN.engineeringNotes.map((note) => (
                  <li key={note.title} className="ruled-item">
                    <p className="ruled-item-title">{note.title}</p>
                    <p className="ruled-item-detail">{note.detail}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Section 3: How I Build */}
        <section className="principles-section" id="how-i-build">
          <div className="stage">
            <h2 className="section-heading">How I build</h2>
            <ul className="ruled-list principles-list" role="list">
              {HOW_I_BUILD.map((item) => (
                <li key={item.title} className="ruled-item">
                  <p className="ruled-item-title">{item.title}</p>
                  <p className="ruled-item-detail">{item.detail}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      {/* Section 4: Contact Footer */}
      <footer className="site-footer" id="contact">
        <div className="stage">
          <p className="footer-availability">{PROFILE.availability}</p>

          <div className="footer-actions">
            <a
              href={`mailto:${PROFILE.email}`}
              className="btn-primary footer-email-link"
            >
              <MailIcon />
              <span>{PROFILE.email}</span>
            </a>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => copyEmail('footer')}
            >
              {copiedFrom === 'footer' ? <CheckIcon /> : <CopyIcon />}
              <span>{renderCopyLabel('footer')}</span>
            </button>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link"
            >
              GitHub
            </a>
          </div>

          <p className="footer-colophon">
            Built by {PROFILE.name} with React, TypeScript, and plain CSS. Hosted static on Cloudflare Pages.
          </p>
        </div>
      </footer>

      <ScreenshotDialog
        screenshots={DAHAN.screenshots}
        activeIndex={activeShotIndex}
        onChangeIndex={setActiveShotIndex}
        onClose={() => setActiveShotIndex(null)}
      />

      {/* Single centralized polite live region for clipboard and theme updates */}
      <div className="visually-hidden" role="status" aria-live="polite" aria-atomic="true">
        {liveMessage}
      </div>
    </>
  );
}
