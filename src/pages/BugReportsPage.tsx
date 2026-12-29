import { Bug, ExternalLink, MessageSquare, ShieldAlert } from 'lucide-react';
import { Link } from 'react-router-dom';
import { DocumentShell, DocSection } from '../components/DocumentShell';
import {
  BUG_REPORT_FORM_URL,
  BUG_REPORT_GITHUB_URL,
  RELEASES_LATEST_URL,
  SHA256SUMS_URL,
} from '../constants';

export function BugReportsPage() {
  return (
    <DocumentShell
      badge="Support · Bug Reports"
      title="Report a Bug"
      summary="Run into a crash, launch error, or unexpected behavior in Lepton Launcher? Pick whichever reporting option works best for you."
      dateLabel="Maintained by Shadow Software"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col justify-between rounded-xl border border-accent-cyan/40 bg-card p-6">
          <div>
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-accent-cyan/30 bg-[#102838]">
              <Bug className="h-5 w-5 text-accent-cyan" />
            </div>
            <h2 className="mt-4 text-lg font-semibold text-text-bright">GitHub Issues</h2>
            <p className="mt-1 text-xs font-medium text-accent-cyan">
              Recommended if you have an account
            </p>
            <p className="mt-3 text-sm leading-relaxed text-text-muted">
              Best for attaching logs or screenshots, discussing details, and tracking when a fix
              is merged and released.
            </p>
          </div>
          <a
            href={BUG_REPORT_GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center justify-center gap-2 rounded-lg border border-accent-cyan/50 bg-[#10202C] px-4 py-2.5 text-sm font-medium text-accent-cyan transition-colors hover:border-accent-cyan hover:text-text-bright"
          >
            <Bug className="h-4 w-4" />
            Report a Bug (GitHub)
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="flex flex-col justify-between rounded-xl border border-border-subtle bg-card p-6">
          <div>
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border-button bg-row">
              <MessageSquare className="h-5 w-5 text-text-muted" />
            </div>
            <h2 className="mt-4 text-lg font-semibold text-text-bright">Quick Google Form</h2>
            <p className="mt-1 text-xs font-medium text-text-dim">No GitHub account required</p>
            <p className="mt-3 text-sm leading-relaxed text-text-muted">
              Submit a short bug report right away without signing in to GitHub. Helpful for quick
              feedback and crash notes.
            </p>
          </div>
          <a
            href={BUG_REPORT_FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center justify-center gap-2 rounded-lg border border-border-button bg-hover px-4 py-2.5 text-sm font-medium text-text-primary transition-colors hover:border-accent-cyan hover:bg-btn-hover hover:text-text-bright"
          >
            <MessageSquare className="h-4 w-4 text-text-muted" />
            Quick Report (No GitHub)
            <ExternalLink className="h-3.5 w-3.5 text-text-dim" />
          </a>
        </div>
      </div>

      <DocSection title="What to include for faster fixes">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            <strong className="text-text-primary">Operating system &amp; architecture:</strong> e.g.
            Windows x64, Linux x64, macOS Apple Silicon (arm64), or macOS Intel (x64).
          </li>
          <li>
            <strong className="text-text-primary">Versions:</strong> Lepton Launcher release tag,
            Minecraft version, Fabric loader version, and any relevant mods or shaders.
          </li>
          <li>
            <strong className="text-text-primary">Steps to reproduce:</strong> what you clicked or
            ran right before the issue occurred, plus what you expected to happen.
          </li>
          <li>
            <strong className="text-text-primary">Logs or error text:</strong> paste the relevant
            error message or attach a screenshot on GitHub Issues.
          </li>
        </ul>
      </DocSection>

      <div className="flex items-start gap-3 rounded-xl border border-warn/30 bg-[#241E12]/60 p-5 text-sm leading-relaxed text-text-muted">
        <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-warn" />
        <p>
          <strong className="text-text-primary">Privacy reminder:</strong> Never include Microsoft
          account passwords, OAuth tokens, or session credentials in bug reports, screenshots, or
          uploaded logs.
        </p>
      </div>

      <p className="px-1 pt-1 text-xs leading-relaxed text-text-dim">
        Before reporting, you can check{' '}
        <Link to="/changelog" className="text-accent-cyan hover:underline">
          Changelog
        </Link>{' '}
        or verify you are on the{' '}
        <a
          href={RELEASES_LATEST_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="text-accent-cyan hover:underline"
        >
          latest GitHub Release
        </a>{' '}
        (
        <a
          href={SHA256SUMS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono text-text-muted hover:text-text-bright hover:underline"
        >
          SHA256SUMS.txt
        </a>
        ).
      </p>
    </DocumentShell>
  );
}
