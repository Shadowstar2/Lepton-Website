import { Link } from 'react-router-dom';
import { DocumentShell, DocSection } from '../components/DocumentShell';
import { ENTRA_CLIENT_ID, REPO_URL } from '../constants';

export function PrivacyPage() {
  return (
    <DocumentShell
      badge="Legal · Privacy Policy"
      title="Privacy Policy"
      summary="How Lepton Launcher handles authentication, credentials, and network requests—no third-party telemetry servers, no credential collection, and no data selling."
    >
      <div className="rounded-xl border border-ok/30 bg-[#0F2A24]/60 p-5 text-sm leading-relaxed text-text-primary">
        <strong className="text-ok">Summary:</strong> Lepton Launcher authenticates directly with
        Microsoft, Xbox Live, and Minecraft Services using official OAuth 2.0. It does not operate
        third-party credential or analytics servers and does not collect, share, or sell your
        credentials or telemetry.
      </div>

      <DocSection title="1. Direct Microsoft OAuth 2.0 Authentication">
        <p>
          When you sign in, Lepton Launcher communicates directly from your device with official
          Microsoft, Xbox Live, XSTS, and Minecraft Services endpoints using the official public
          Microsoft Entra OAuth 2.0 Client ID (
          <code className="rounded bg-input px-1.5 py-0.5 font-mono text-xs text-accent-cyan">
            {ENTRA_CLIENT_ID}
          </code>
          , no client secret) and standard Device Code / PKCE flows (redirect URI:{' '}
          <code className="rounded bg-input px-1.5 py-0.5 font-mono text-xs text-text-primary">
            http://localhost
          </code>
          ).
        </p>
        <p>
          Your Microsoft account password is never seen by, entered into, or transmitted through
          Lepton Launcher or any project-operated server.
        </p>
      </DocSection>

      <DocSection title="2. Local Storage of Session Credentials">
        <p>
          Authentication tokens required to keep you signed in and launch Minecraft are stored
          locally on your device using OS-level encrypted storage. Lepton Launcher does not upload
          these tokens to any third-party server.
        </p>
        <p>
          You can sign out and clear stored local credentials at any time from inside the launcher.
        </p>
      </DocSection>

      <DocSection title="3. No Telemetry or Data Selling">
        <p>
          Lepton Launcher does <strong className="text-text-primary">not</strong> collect, transmit,
          or sell user telemetry, crash analytics, usage profiles, or personal credentials to
          third-party servers.
        </p>
      </DocSection>

      <DocSection title="4. Third-Party Services Contacted Directly">
        <p>
          To authenticate your account and download game files or mods, the desktop application
          connects directly to the following services from your device:
        </p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            <strong className="text-text-primary">Microsoft / Xbox Live / Minecraft Services</strong>{' '}
            — official OAuth 2.0 authentication and profile/entitlement verification.
          </li>
          <li>
            <strong className="text-text-primary">Mojang &amp; Fabric</strong> — official game
            version manifests, assets, libraries, and Fabric loader metadata.
          </li>
          <li>
            <strong className="text-text-primary">Modrinth</strong> — resolving and SHA-verifying
            curated optimization mods, shaders, and resource packs you request.
          </li>
        </ul>
        <p>
          Your interactions with those services are governed by their respective privacy policies.
        </p>
      </DocSection>

      <DocSection title="5. This Website">
        <p>
          This static website is hosted on Cloudflare Pages to provide official project information,
          legal disclosures, and links to GitHub Releases. It does not set advertising cookies, run
          user-profiling scripts, or collect personal accounts. Standard network request metadata may
          be processed by Cloudflare to serve and protect the site.
        </p>
      </DocSection>

      <DocSection title="6. Open Source Transparency & Contact">
        <p>
          You can audit every network request and storage call directly in the MIT-licensed{' '}
          <a
            href={REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent-cyan hover:underline"
          >
            Lepton Launcher source code
          </a>
          . For privacy questions, open an issue in that repository. See also our{' '}
          <Link to="/terms" className="text-accent-cyan hover:underline">
            Terms of Service
          </Link>
          .
        </p>
      </DocSection>
    </DocumentShell>
  );
}
