import { Check, Lock } from 'lucide-react';
import { DocumentShell, DocSection } from '../components/DocumentShell';
import {
  APPID_REVIEW_URL,
  ASSETS_LICENSE_URL,
  ENTRA_CLIENT_ID,
  LICENSE_URL,
  REPO_URL,
} from '../constants';

export function BrandingPage() {
  return (
    <DocumentShell
      badge="Licensing · Branding & Assets"
      title="Branding & Assets Policy"
      summary="Summary of the assets/LICENSE branding exception: source code is MIT-licensed, while the Lepton Launcher name, logos, icons, and official Microsoft Entra Client ID are All Rights Reserved."
    >
      {/* Visual preview strip */}
      <div className="flex flex-col items-start gap-5 rounded-xl border border-border-subtle bg-card p-6 sm:flex-row sm:items-center">
        <img
          src="/icon.png"
          alt="Official Lepton Launcher icon"
          width={80}
          height={80}
          className="h-20 w-20 shrink-0 rounded-2xl border border-border-subtle"
        />
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-1.5 rounded-md border border-accent-violet/40 bg-[#241A3E] px-2 py-0.5 text-[11px] font-medium text-[#C4B5FD]">
            <Lock className="h-3 w-3" />
            All Rights Reserved
          </div>
          <h2 className="text-base font-semibold text-text-bright">
            Copyright (c) 2026 Yang (Shadowstar2). All Rights Reserved.
          </h2>
          <p className="text-sm leading-relaxed text-text-muted">
            The visual branding assets shown here identify official builds of Lepton Launcher and
            are excluded from the root MIT source code license.
          </p>
        </div>
      </div>

      {/* Side-by-side summary */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-ok/30 bg-card p-6">
          <div className="inline-flex items-center gap-2 text-sm font-semibold text-ok">
            <Check className="h-4 w-4" />
            Covered by MIT License
          </div>
          <p className="mt-2 text-xs text-text-dim">Applies strictly to repository source code.</p>
          <ul className="mt-4 space-y-2 text-sm text-text-muted">
            <li className="rounded-lg border border-border-subtle bg-row px-3 py-2">
              Rust workspace crates and build logic
            </li>
            <li className="rounded-lg border border-border-subtle bg-row px-3 py-2">
              Permitted to use, modify, and redistribute under MIT terms
            </li>
            <li className="rounded-lg border border-border-subtle bg-row px-3 py-2">
              Non-branding files unless explicitly noted otherwise
            </li>
          </ul>
        </div>

        <div className="rounded-xl border border-[#7F313A] bg-[#28161A]/70 p-6">
          <div className="inline-flex items-center gap-2 text-sm font-semibold text-err">
            <Lock className="h-4 w-4" />
            All Rights Reserved
          </div>
          <p className="mt-2 text-xs text-text-muted">
            Excluded from MIT. Written permission required.
          </p>
          <ul className="mt-4 space-y-2 text-sm text-text-primary/90">
            <li className="rounded-lg border border-[#7F313A]/60 bg-canvas/40 px-3 py-2">
              &ldquo;Lepton Launcher&rdquo; name and wordmark
            </li>
            <li className="rounded-lg border border-[#7F313A]/60 bg-canvas/40 px-3 py-2">
              Logos, app icons (<code className="font-mono text-xs">.ico</code>,{' '}
              <code className="font-mono text-xs">.icns</code>,{' '}
              <code className="font-mono text-xs">.png</code>), and UI branding artwork
            </li>
            <li className="rounded-lg border border-[#7F313A]/60 bg-canvas/40 px-3 py-2">
              Official Entra OAuth Client ID (
              <code className="font-mono text-xs text-accent-cyan">{ENTRA_CLIENT_ID}</code>)
            </li>
          </ul>
        </div>
      </div>

      <DocSection title="Requirements for Forks & Modified Builds">
        <p>
          You are welcome to fork and build upon the MIT-licensed source code in{' '}
          <a
            href={REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent-cyan hover:underline"
          >
            Shadowstar2/Lepton-Launcher
          </a>
          . If you distribute a fork or modified version, you must:
        </p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            Replace the <strong className="text-text-primary">Lepton Launcher</strong> name,
            wordmark, logos, icons, and banner/UI branding artwork with your own original branding.
          </li>
          <li>
            Do <strong className="text-text-primary">not</strong> reuse the official Lepton Launcher
            Microsoft Entra OAuth Client ID (
            <code className="rounded bg-input px-1.5 py-0.5 font-mono text-xs text-accent-cyan">
              {ENTRA_CLIENT_ID}
            </code>
            ).
          </li>
          <li>
            Register and use your own Microsoft Entra AppID through the{' '}
            <a
              href={APPID_REVIEW_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent-cyan hover:underline"
            >
              official Minecraft AppID review process
            </a>
            .
          </li>
        </ul>
      </DocSection>

      <DocSection title="Official License Documents">
        <p>
          The authoritative license texts live in the GitHub repository:
        </p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            <a
              href={LICENSE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent-cyan hover:underline"
            >
              LICENSE
            </a>{' '}
            — MIT License for source code, plus the Branding, Assets &amp; OAuth Client ID Exception.
          </li>
          <li>
            <a
              href={ASSETS_LICENSE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent-cyan hover:underline"
            >
              assets/LICENSE
            </a>{' '}
            — Branding &amp; Visual Assets License covering names, wordmarks, logos, and icons.
          </li>
        </ul>
      </DocSection>

      <DocSection title="Third-Party Trademarks">
        <p>
          Lepton Launcher is not affiliated with, associated with, authorized by, endorsed by, or
          sponsored by Mojang AB, Microsoft Corporation, or Minecraft. Minecraft is a trademark of
          Mojang AB. All other trademarks and copyrights belong to their respective owners.
        </p>
      </DocSection>
    </DocumentShell>
  );
}
