import { ExternalLink } from 'lucide-react';
import { DocumentShell } from '../components/DocumentShell';
import { RELEASES_LATEST_URL, RELEASES_URL, SHA256SUMS_URL } from '../constants';

interface ChangelogEntry {
  title: string;
  version: string;
  scope: string;
  date: string;
  changes: string[];
}

const CHANGELOG_ENTRIES: ChangelogEntry[] = [
  {
    title: 'Accounts tab & sign-in flow',
    version: 'v1.0.0',
    scope: 'Launcher UI',
    date: 'December 29, 2026',
    changes: [
      'Added a dedicated Accounts sidebar tab for managing official Microsoft accounts.',
      'Redirected the Microsoft OAuth 2.0 sign-in flow through the Accounts view.',
    ],
  },
  {
    title: 'Branding & OAuth licensing exception',
    version: 'v1.0.0',
    scope: 'Licensing',
    date: 'December 28, 2026',
    changes: [
      'Added assets/LICENSE specifying that the Lepton Launcher name, wordmark, logos, and visual branding assets are All Rights Reserved.',
      'Documented the branding and official Microsoft Entra OAuth Client ID exception in README.md and LICENSE.',
    ],
  },
  {
    title: 'Instance controls, installer & UI polish',
    version: 'v1.0.0',
    scope: 'Launcher + Installer',
    date: 'December 27, 2026',
    changes: [
      'Added a dedicated Manage Instance view inside Instances with per-instance cancel-launch and stop controls.',
      'Added an Inno Setup Windows installer and release build script.',
      'Added modernfix-mvus fallback on unsupported Fabric versions, plus installed mod icons, authors, and bounded row sizing.',
      'Added a saved Skins library tab and local file import with drag-and-drop for mods, shaders, and resource packs.',
      'Embedded the lightweight lepton-ui custom title screen mod and right-shift QoL HUD menu with drag editor.',
      'Improved back-button contrast, hover and pressed button states, RAM slider auto-syncing, and hover cursors.',
      'Added the root MIT LICENSE and Mojang / Microsoft non-affiliation disclaimer.',
    ],
  },
  {
    title: 'Initial core & desktop UI',
    version: 'v1.0.0',
    scope: 'Rust Workspace',
    date: 'December 26, 2026',
    changes: [
      'Built the pure Rust egui / eframe dark-mode launcher UI with zero WebView2, Chromium, or Electron overhead.',
      'Added headless lepton-daemon supervision handoff over newline-delimited JSON IPC.',
      'Added official Microsoft OAuth 2.0 → Xbox Live → XSTS → Minecraft Services authentication with OS-level encrypted token storage.',
      'Added curated Modrinth performance mod resolution with SHA-1 / SHA-512 verification and global caching.',
      'Added unified uninstall modal, live search, Resource Packs browser, Shaders tab, and global/per-instance RAM sliders with advisory warnings.',
    ],
  },
];

export function ChangelogPage() {
  return (
    <DocumentShell
      badge="Release history"
      title="Changelog"
      summary="Product updates, milestones, and changes to Lepton Launcher."
      dateLabel="Source: Shadowstar2/Lepton-Launcher (v1.0.0)"
    >
      <div className="flex flex-wrap items-center gap-3 pb-2">
        <a
          href={RELEASES_LATEST_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-lg border border-accent-cyan/40 bg-[#102838] px-3.5 py-2 text-xs font-medium text-accent-cyan transition-colors hover:border-accent-cyan hover:text-text-bright"
        >
          Latest release notes
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
        <a
          href={SHA256SUMS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-lg border border-border-button bg-hover px-3.5 py-2 font-mono text-xs font-medium text-text-primary transition-colors hover:border-accent-cyan hover:text-text-bright"
        >
          SHA256SUMS.txt
          <ExternalLink className="h-3.5 w-3.5 text-text-dim" />
        </a>
        <a
          href={RELEASES_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-lg border border-border-button bg-hover px-3.5 py-2 text-xs font-medium text-text-primary transition-colors hover:border-accent-cyan hover:text-text-bright"
        >
          All GitHub Releases
          <ExternalLink className="h-3.5 w-3.5 text-text-dim" />
        </a>
      </div>

      <div className="space-y-4">
        {CHANGELOG_ENTRIES.map((entry) => (
          <article
            key={`${entry.date}-${entry.title}`}
            className="rounded-xl border border-border-subtle bg-card p-6"
          >
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <h2 className="text-lg font-semibold tracking-tight text-text-bright">
                {entry.title}
              </h2>
              <span className="font-mono text-xs text-text-dim">{entry.date}</span>
            </div>

            <div className="mt-2.5 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center rounded-md border border-accent-cyan/40 bg-[#102838] px-2 py-0.5 font-mono text-[11px] font-medium text-accent-cyan">
                {entry.version}
              </span>
              <span className="inline-flex items-center rounded-md border border-border-subtle bg-row px-2 py-0.5 text-[11px] font-medium text-text-muted">
                {entry.scope}
              </span>
            </div>

            <ul className="mt-4 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-text-muted">
              {entry.changes.map((change) => (
                <li key={change}>{change}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <p className="px-1 pt-2 text-xs leading-relaxed text-text-dim">
        Lepton Launcher is actively developed. This changelog will be updated as new releases are
        published on GitHub.
      </p>
    </DocumentShell>
  );
}
