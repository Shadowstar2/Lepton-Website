import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Cpu,
  Download,
  ExternalLink,
  Layers,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import {
  CURATED_MODS,
  LAUNCHER_VERSION,
  RELEASES_LATEST_URL,
  RELEASES_URL,
  REPO_URL,
} from '../constants';

const FEATURES = [
  {
    icon: Terminal,
    title: 'Pure Rust egui / eframe UI',
    description:
      'Dark-mode native desktop interface rendered with egui (eframe over glow). Zero WebView2, Chromium, or Electron runtime overhead.',
    accent: 'text-accent-cyan',
    iconBg: 'border-accent-cyan/30 bg-[#102838]',
  },
  {
    icon: Cpu,
    title: 'Headless Daemon Handoff',
    description:
      'When Minecraft launches, lepton-launcher hands off PID and crash supervision to lepton-daemon (< 5 MB RSS target) and exits completely.',
    accent: 'text-[#C4B5FD]',
    iconBg: 'border-accent-violet/30 bg-[#241A3E]',
  },
  {
    icon: ShieldCheck,
    title: 'Official Microsoft OAuth 2.0',
    description:
      'Authenticates directly through Microsoft OAuth 2.0 → Xbox Live → XSTS → Minecraft Services, storing session credentials with OS-level encryption.',
    accent: 'text-ok',
    iconBg: 'border-ok/30 bg-[#0F2A24]',
  },
  {
    icon: Layers,
    title: 'SHA-Verified Modrinth Stack',
    description:
      'Automatically resolves and SHA-1 / SHA-512 verifies curated Fabric performance mods from Modrinth with a deduplicated global cache.',
    accent: 'text-accent-cyan',
    iconBg: 'border-accent-cyan/30 bg-[#102838]',
  },
];

const METRICS = [
  { value: '< 1 GB', label: 'Launcher + game RAM budget' },
  { value: '< 5 MB', label: 'lepton-daemon target RSS' },
  { value: '0 MB', label: 'WebView2 / Electron overhead' },
  { value: 'MIT', label: 'Open-source codebase license' },
];

export function HomePage() {
  return (
    <div className="relative overflow-x-clip">
      <div
        aria-hidden="true"
        className="lepton-grid-bg pointer-events-none absolute inset-x-0 top-0 h-[560px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-6 h-80 w-[620px] -translate-x-1/2 rounded-full bg-gradient-to-r from-accent-cyan/15 via-accent-violet/15 to-accent-cyan/10 blur-3xl"
      />

      {/* Hero */}
      <section className="relative mx-auto max-w-5xl px-5 pb-16 pt-16 text-center sm:px-6 sm:pb-20 sm:pt-24">
        <div className="mx-auto mb-6 flex justify-center">
          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute -inset-2 rounded-[28px] bg-gradient-to-tr from-accent-cyan/30 via-transparent to-accent-violet/35 blur-xl"
            />
            <img
              src="/icon.png"
              alt="Lepton Launcher icon"
              width={104}
              height={104}
              className="relative h-24 w-24 rounded-[22px] border border-border-subtle shadow-2xl sm:h-[104px] sm:w-[104px]"
            />
          </div>
        </div>

        <div className="mb-5 inline-flex items-center gap-2 rounded-lg border border-border-subtle bg-card px-3 py-1 text-xs font-medium text-text-muted">
          <span className="h-1.5 w-1.5 rounded-full bg-ok" aria-hidden="true" />
          <span className="font-mono text-text-primary">{LAUNCHER_VERSION}</span>
          <span className="text-text-dim">·</span>
          <span>Minecraft: Java Edition (Fabric)</span>
        </div>

        <h1 className="text-4xl font-bold tracking-tight text-text-bright sm:text-5xl md:text-6xl">
          Lepton Launcher
        </h1>

        <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-text-muted sm:text-xl">
          Ultra-lightweight Minecraft: Java Edition Fabric launcher built in Rust
        </p>

        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href={RELEASES_LATEST_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-accent-cyan px-6 py-3 text-sm font-semibold text-[#0B1117] transition-colors hover:bg-[#5CC9FA] sm:w-auto"
          >
            <Download className="h-4 w-4" />
            Download for Windows
          </a>

          <a
            href={REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-border-button bg-hover px-6 py-3 text-sm font-semibold text-text-primary transition-colors hover:border-accent-cyan hover:bg-btn-hover hover:text-text-bright sm:w-auto"
          >
            View on GitHub
            <ExternalLink className="h-3.5 w-3.5 text-text-muted" />
          </a>
        </div>

        <p className="mt-4 text-xs text-text-dim">
          Distributed exclusively via GitHub Releases.{' '}
          <a
            href={RELEASES_LATEST_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent-cyan transition-colors hover:underline"
          >
            SHA-256 checksums &amp; release notes
          </a>
          <span className="mx-1.5">·</span>
          <a
            href={RELEASES_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-text-muted transition-colors hover:text-text-bright hover:underline"
          >
            All releases
          </a>
        </p>

        {/* Compact Metrics Strip */}
        <div className="mx-auto mt-14 grid max-w-4xl grid-cols-2 gap-3 sm:grid-cols-4">
          {METRICS.map((metric) => (
            <div
              key={metric.label}
              className="rounded-xl border border-border-subtle bg-card/90 px-4 py-4 text-center"
            >
              <div className="font-mono text-xl font-semibold text-text-bright sm:text-2xl">
                {metric.value}
              </div>
              <div className="mt-1 text-xs text-text-muted">{metric.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Feature Highlights */}
      <section className="mx-auto max-w-5xl px-5 py-12 sm:px-6 sm:py-16">
        <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-text-bright">
              Engineered for minimal overhead
            </h2>
            <p className="mt-1.5 text-sm text-text-muted">
              Preserves vanilla gameplay and visuals while cutting launcher bloat to zero.
            </p>
          </div>
          <span className="inline-flex w-fit items-center rounded-lg border border-border-subtle bg-card px-2.5 py-1 font-mono text-xs text-text-dim">
            Windows &amp; macOS · Linux compatible
          </span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {FEATURES.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="rounded-xl border border-border-subtle bg-card p-6 transition-colors hover:border-[#343C4B]"
              >
                <div
                  className={`inline-flex h-10 w-10 items-center justify-center rounded-lg border ${feature.iconBg}`}
                >
                  <Icon className={`h-5 w-5 ${feature.accent}`} />
                </div>
                <h3 className="mt-4 text-base font-semibold text-text-bright">{feature.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-text-muted">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Curated Modrinth Stack */}
      <section className="mx-auto max-w-5xl px-5 py-8 sm:px-6 sm:py-12">
        <div className="rounded-xl border border-border-subtle bg-card p-6 sm:p-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <h2 className="text-xl font-semibold tracking-tight text-text-bright">
                Curated Modrinth Optimization Stack
              </h2>
              <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-text-muted">
                Automatically resolved and hash-verified for your selected Minecraft version and
                Fabric loader.
              </p>
            </div>
            <span className="inline-flex w-fit shrink-0 items-center rounded-lg border border-accent-cyan/40 bg-[#102838] px-2.5 py-1 text-xs font-medium text-accent-cyan">
              Fabric · SHA-1 / SHA-512
            </span>
          </div>

          <div className="mt-6 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {CURATED_MODS.map((mod) => (
              <div
                key={mod.slug}
                className="flex flex-col justify-between rounded-lg border border-border-subtle bg-row px-4 py-3"
              >
                <span className="font-mono text-sm font-medium text-text-bright">{mod.slug}</span>
                <span className="mt-1 text-xs text-text-muted">{mod.role}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Governance / Links strip */}
      <section className="mx-auto max-w-5xl px-5 pb-20 pt-8 sm:px-6">
        <div className="flex flex-col gap-5 rounded-xl border border-border-subtle bg-sidebar px-6 py-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-base font-semibold text-text-bright">
              Transparent licensing &amp; direct authentication
            </h2>
            <p className="mt-1 text-sm text-text-muted">
              MIT-licensed source code with reserved branding assets and official Microsoft Entra
              OAuth 2.0 compliance.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              to="/privacy"
              className="inline-flex items-center gap-1.5 rounded-lg border border-border-button bg-hover px-3.5 py-2 text-xs font-medium text-text-primary transition-colors hover:border-accent-cyan hover:text-text-bright"
            >
              Privacy Policy
            </Link>
            <Link
              to="/terms"
              className="inline-flex items-center gap-1.5 rounded-lg border border-border-button bg-hover px-3.5 py-2 text-xs font-medium text-text-primary transition-colors hover:border-accent-cyan hover:text-text-bright"
            >
              Terms of Service
            </Link>
            <Link
              to="/branding"
              className="inline-flex items-center gap-1.5 rounded-lg border border-accent-cyan/40 bg-[#102838] px-3.5 py-2 text-xs font-medium text-accent-cyan transition-colors hover:border-accent-cyan hover:text-text-bright"
            >
              Branding Policy
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
