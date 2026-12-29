import { Link } from 'react-router-dom';
import { DocumentShell, DocSection } from '../components/DocumentShell';
import {
  APPID_REVIEW_URL,
  ASSETS_LICENSE_URL,
  EFFECTIVE_DATE,
  ENTRA_CLIENT_ID,
  LICENSE_URL,
  RELEASES_LATEST_URL,
  REPO_URL,
  SHA256SUMS_URL,
} from '../constants';

export function TermsPage() {
  return (
    <DocumentShell
      badge="Shadow Software · Legal"
      title="Terms of Service"
      summary="Welcome to Lepton Launcher, an ultra-lightweight Minecraft: Java Edition Fabric launcher provided by Shadow Software (“we,” “us,” or “our”). By accessing or using Lepton Launcher or this website (the “Service”), you agree to these Terms. If you do not agree, do not use the Service."
      dateLabel={`Effective Date: ${EFFECTIVE_DATE}`}
    >
      <DocSection title="1. What Lepton Launcher does">
        <p>
          Lepton Launcher is a pure Rust (<code className="rounded bg-input px-1.5 py-0.5 font-mono text-xs text-text-primary">egui</code>/<code className="rounded bg-input px-1.5 py-0.5 font-mono text-xs text-text-primary">eframe</code>)
          desktop launcher for Minecraft: Java Edition with Fabric. It manages game instances,
          authenticates players through official Microsoft OAuth 2.0 services, hands off process
          supervision to a minimal headless watcher (<code className="rounded bg-input px-1.5 py-0.5 font-mono text-xs text-text-primary">lepton-daemon</code>),
          and resolves SHA-verified Fabric optimization mods from Modrinth.
        </p>
      </DocSection>

      <DocSection title="2. Unofficial project and account requirements">
        <p>
          Lepton Launcher is an independent, unofficial project and is{' '}
          <strong className="text-text-primary">not</strong> affiliated with, associated with,
          authorized by, endorsed by, or sponsored by Mojang AB, Microsoft Corporation, or Minecraft.
        </p>
        <p>
          You must use a valid Microsoft account that owns Minecraft: Java Edition and comply with
          the{' '}
          <a
            href="https://www.minecraft.net/en-us/eula"
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent-cyan hover:underline"
          >
            Minecraft EULA
          </a>{' '}
          and the Microsoft Services Agreement.
        </p>
      </DocSection>

      <DocSection title="3. Security and third-party content limits">
        <p>
          Lepton Launcher stores authentication session tokens locally using OS-level encrypted
          storage and verifies curated Modrinth downloads using published SHA-1/SHA-512 checksums.
          Official release archives (containing the native{' '}
          <code className="rounded bg-input px-1.5 py-0.5 font-mono text-xs text-text-primary">
            lepton-launcher
          </code>{' '}
          and{' '}
          <code className="rounded bg-input px-1.5 py-0.5 font-mono text-xs text-text-primary">
            lepton-daemon
          </code>{' '}
          binaries for Windows, Linux, and macOS) are distributed exclusively via{' '}
          <a
            href={RELEASES_LATEST_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent-cyan hover:underline"
          >
            GitHub Releases
          </a>{' '}
          with SHA-256 checksums (
          <a
            href={SHA256SUMS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs text-accent-cyan hover:underline"
          >
            SHA256SUMS.txt
          </a>
          ) for verification.
        </p>
        <p>
          The application has not undergone an independent security audit, and we make no guarantee
          that it meets your organization&apos;s security, compliance, or production requirements.
          Third-party mods, shaders, resource packs, and any local files you import are created and
          maintained by their respective authors. You are responsible for reviewing and evaluating
          third-party content and verifying downloaded release archives before running them.
        </p>
      </DocSection>

      <DocSection title="4. Acceptable use">
        <p>
          You agree to use the Service responsibly and in compliance with applicable law. You may
          not use it to create, transmit, or facilitate unlawful or harmful content, fraud,
          credential theft, malware, unauthorized access, or infringement of another person&apos;s
          rights, or to disrupt or abuse the Service, its hosting infrastructure, or upstream
          services (including Microsoft, Mojang, Fabric, Modrinth, and GitHub).
        </p>
      </DocSection>

      <DocSection title="5. Privacy and technical data">
        <p>
          Lepton Launcher authenticates directly from your device with official Microsoft, Xbox
          Live, XSTS, and Minecraft Services endpoints using OAuth 2.0. Your Microsoft account
          password is never seen by or sent to Shadow Software or any project-operated server.
          Lepton Launcher does not collect or sell user telemetry or credentials.
        </p>
        <p>
          This website&apos;s hosting and network providers (such as Cloudflare) may process
          ordinary connection and diagnostic data, such as IP address, request time, and routing
          information, to deliver and protect the site. See our{' '}
          <Link to="/privacy" className="text-accent-cyan hover:underline">
            Privacy Policy
          </Link>{' '}
          for full details. Regardless, keep your device secure; malicious software or a compromised
          operating system may observe what you enter.
        </p>
      </DocSection>

      <DocSection title="6. Ownership, license, and reserved branding">
        <p>
          Lepton Launcher&apos;s source code is made available under the{' '}
          <a
            href={LICENSE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent-cyan hover:underline"
          >
            MIT License
          </a>{' '}
          included with the project. Nothing in these Terms removes rights granted by that license.
        </p>
        <p>
          <strong className="text-text-primary">Branding &amp; Client ID Exception:</strong> The
          MIT License applies strictly to the source code. The{' '}
          <strong className="text-text-primary">Lepton Launcher</strong> name, wordmark, logos,
          icons, visual branding assets, and the official Microsoft Entra OAuth Client ID (
          <code className="rounded bg-input px-1.5 py-0.5 font-mono text-xs text-accent-cyan">
            {ENTRA_CLIENT_ID}
          </code>
          ) are <strong className="text-text-primary">All Rights Reserved</strong>. Forks or
          modified redistributions must replace all branding assets with their own and register a
          separate AppID through the{' '}
          <a
            href={APPID_REVIEW_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent-cyan hover:underline"
          >
            official Minecraft AppID review process
          </a>
          . See{' '}
          <Link to="/branding" className="text-accent-cyan hover:underline">
            Branding &amp; Assets
          </Link>{' '}
          and{' '}
          <a
            href={ASSETS_LICENSE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent-cyan hover:underline"
          >
            assets/LICENSE
          </a>
          .
        </p>
        <p>
          Third-party names and materials remain the property of their respective owners. Minecraft
          is a trademark of Mojang AB.
        </p>
      </DocSection>

      <DocSection title="7. Availability and changes">
        <p>
          We may modify, suspend, or discontinue the Service at any time. We do not guarantee
          uninterrupted availability, compatibility with future Minecraft, Fabric, Java, or upstream
          API updates, correctness, or preservation of data. You are responsible for keeping
          backups of any worlds, instances, configurations, or files you need.
        </p>
      </DocSection>

      <DocSection title="8. Disclaimer and limitation of liability">
        <p className="text-xs leading-relaxed text-text-primary/90">
          THE SERVICE IS PROVIDED &ldquo;AS IS&rdquo; AND &ldquo;AS AVAILABLE,&rdquo; WITHOUT
          WARRANTIES OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING WARRANTIES OF MERCHANTABILITY,
          FITNESS FOR A PARTICULAR PURPOSE, ACCURACY, AVAILABILITY, AND NON-INFRINGEMENT. TO THE
          MAXIMUM EXTENT PERMITTED BY LAW, SHADOW SOFTWARE AND ITS CONTRIBUTORS WILL NOT BE LIABLE
          FOR INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, OR FOR LOSS OF
          DATA, PROFITS, OR SECURITY ARISING FROM OR RELATED TO YOUR USE OF THE SERVICE.
        </p>
      </DocSection>

      <DocSection title="9. Your responsibility">
        <p>
          You are responsible for your use of the Service and for ensuring that it is appropriate
          for your needs. To the extent permitted by law, you agree to be responsible for claims
          arising from your unlawful use of the Service or violation of these Terms.
        </p>
      </DocSection>

      <DocSection title="10. Governing law">
        <p>
          These Terms are governed by the laws of the Commonwealth of Massachusetts, United States,
          without regard to conflict-of-law rules.
        </p>
      </DocSection>

      <DocSection title="11. Updates">
        <p>
          We may update these Terms by posting a revised version here with a new effective date.
          Continued use of the Service after an update means you accept the updated Terms. Questions
          or issues may be submitted via the{' '}
          <a
            href={REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent-cyan hover:underline"
          >
            Lepton Launcher GitHub repository
          </a>
          .
        </p>
      </DocSection>

      <p className="px-1 pt-2 text-xs leading-relaxed text-text-dim">
        Lepton Launcher is an independent, unofficial open-source project—not a substitute for
        professional security engineering or legal advice.
      </p>
    </DocumentShell>
  );
}
