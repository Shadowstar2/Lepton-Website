import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { Bug, ExternalLink, Menu, X } from 'lucide-react';
import {
  BUG_REPORT_FORM_URL,
  BUG_REPORT_GITHUB_URL,
  RELEASES_LATEST_URL,
  REPO_URL,
} from '../constants';

const NAV_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/changelog', label: 'Changelog' },
  { to: '/terms', label: 'Terms' },
  { to: '/privacy', label: 'Privacy' },
  { to: '/branding', label: 'Branding' },
];

const PAGE_TITLES: Record<string, string> = {
  '/': 'Lepton Launcher — Ultra-lightweight Minecraft Fabric Launcher',
  '/changelog': 'Changelog — Lepton Launcher',
  '/bugs': 'Report a Bug — Lepton Launcher',
  '/terms': 'Terms of Service — Lepton Launcher',
  '/privacy': 'Privacy Policy — Lepton Launcher',
  '/branding': 'Branding & Assets — Lepton Launcher',
};

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  );
}

export function Layout() {
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'instant' });
    document.title = PAGE_TITLES[pathname] ?? PAGE_TITLES['/'];
  }, [pathname]);

  return (
    <div className="flex min-h-screen flex-col bg-canvas text-text-primary">
      <header className="sticky top-0 z-40 border-b border-border-subtle/80 bg-canvas/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-5 sm:px-6">
          <Link
            to="/"
            className="flex items-center gap-2.5 text-text-bright transition-opacity hover:opacity-90"
          >
            <img
              src="/icon.png"
              alt="Lepton Launcher logo"
              width={28}
              height={28}
              className="h-7 w-7 rounded-md"
            />
            <span className="text-[15px] font-semibold tracking-tight">Lepton Launcher</span>
          </Link>

          <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-hover text-accent-cyan'
                      : 'text-text-muted hover:bg-hover/70 hover:text-text-bright'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <span className="mx-2 h-4 w-px bg-border-subtle" aria-hidden="true" />
            <NavLink
              to="/bugs"
              className={({ isActive }) =>
                `inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-sm font-medium transition-colors ${
                  isActive
                    ? 'border-accent-cyan bg-[#10202C] text-accent-cyan'
                    : 'border-border-subtle bg-row text-text-muted hover:border-accent-cyan/60 hover:bg-hover hover:text-text-bright'
                }`
              }
            >
              <Bug className="h-3.5 w-3.5" />
              Report a Bug
            </NavLink>
            <a
              href={REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-1 inline-flex items-center gap-1.5 rounded-lg border border-border-button bg-hover px-3 py-1.5 text-sm font-medium text-text-primary transition-colors hover:border-accent-cyan hover:bg-btn-hover hover:text-text-bright"
            >
              <GitHubIcon className="h-4 w-4" />
              GitHub
            </a>
          </nav>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            className="inline-flex items-center justify-center rounded-lg border border-border-button bg-hover p-2 text-text-primary transition-colors hover:border-accent-cyan hover:text-text-bright md:hidden"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>

        {menuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="border-t border-border-subtle bg-sidebar px-5 py-3 md:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-hover text-accent-cyan'
                        : 'text-text-muted hover:bg-hover/70 hover:text-text-bright'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <NavLink
                to="/bugs"
                className={({ isActive }) =>
                  `mt-1 inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-sm font-medium ${
                    isActive
                      ? 'border-accent-cyan bg-[#10202C] text-accent-cyan'
                      : 'border-border-subtle bg-row text-text-primary'
                  }`
                }
              >
                <Bug className="h-4 w-4" />
                Report a Bug
              </NavLink>
              <a
                href={REPO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-flex items-center gap-2 rounded-lg border border-border-button bg-hover px-3 py-2 text-sm font-medium text-text-primary"
              >
                <GitHubIcon className="h-4 w-4" />
                GitHub Repository
                <ExternalLink className="ml-auto h-3.5 w-3.5 text-text-dim" />
              </a>
            </div>
          </nav>
        )}
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t border-border-subtle bg-sidebar/60">
        <div className="mx-auto max-w-5xl px-5 py-10 sm:px-6">
          <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
            <div className="max-w-md space-y-2.5">
              <Link to="/" className="inline-flex items-center gap-2 text-text-bright">
                <img
                  src="/icon.png"
                  alt="Lepton Launcher logo"
                  width={22}
                  height={22}
                  className="h-[22px] w-[22px] rounded"
                />
                <span className="text-sm font-semibold">Lepton Launcher</span>
              </Link>
              <p className="text-xs leading-relaxed text-text-muted">
                Independent, unofficial open-source project. Not affiliated with, associated with,
                authorized by, endorsed by, or sponsored by Mojang AB, Microsoft Corporation, or
                Minecraft. Minecraft is a trademark of Mojang AB.
              </p>
            </div>

            <div className="flex flex-wrap gap-x-10 gap-y-4 text-xs">
              <div className="flex flex-col gap-2">
                <span className="font-semibold uppercase tracking-wider text-text-dim">Legal</span>
                <Link to="/terms" className="text-text-muted transition-colors hover:text-accent-cyan">
                  Terms of Service
                </Link>
                <Link to="/privacy" className="text-text-muted transition-colors hover:text-accent-cyan">
                  Privacy Policy
                </Link>
                <Link to="/branding" className="text-text-muted transition-colors hover:text-accent-cyan">
                  Branding &amp; Assets
                </Link>
              </div>
              <div className="flex flex-col gap-2">
                <span className="font-semibold uppercase tracking-wider text-text-dim">Project</span>
                <a
                  href={RELEASES_LATEST_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-text-muted transition-colors hover:text-accent-cyan"
                >
                  GitHub Releases
                </a>
                <Link
                  to="/changelog"
                  className="text-text-muted transition-colors hover:text-accent-cyan"
                >
                  Changelog
                </Link>
                <a
                  href={REPO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-text-muted transition-colors hover:text-accent-cyan"
                >
                  Source Code (MIT)
                </a>
              </div>
              <div className="flex flex-col gap-2">
                <span className="font-semibold uppercase tracking-wider text-text-dim">Support</span>
                <Link to="/bugs" className="text-text-muted transition-colors hover:text-accent-cyan">
                  Bug Reports
                </Link>
                <a
                  href={BUG_REPORT_GITHUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-text-muted transition-colors hover:text-accent-cyan"
                >
                  Report a Bug (GitHub)
                </a>
                <a
                  href={BUG_REPORT_FORM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-text-muted transition-colors hover:text-accent-cyan"
                >
                  Quick Report (No GitHub)
                </a>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-2 border-t border-border-subtle pt-6 text-xs text-text-dim sm:flex-row sm:items-center sm:justify-between">
            <p>© 2026 Shadow Software. Source code MIT-licensed.</p>
            <p>Name, logos, icons &amp; official Entra Client ID: All Rights Reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
