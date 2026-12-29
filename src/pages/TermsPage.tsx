import { Link } from 'react-router-dom';
import { DocumentShell, DocSection } from '../components/DocumentShell';
import {
  APPID_REVIEW_URL,
  ASSETS_LICENSE_URL,
  ENTRA_CLIENT_ID,
  LICENSE_URL,
  RELEASES_LATEST_URL,
  REPO_URL,
} from '../constants';

export function TermsPage() {
  return (
    <DocumentShell
      badge="Legal · Terms of Service"
      title="Terms of Service"
      summary="Terms governing use of the Lepton Launcher website, official desktop releases, and Microsoft Entra OAuth 2.0 application."
    >
      <DocSection title="1. Acceptance of Terms">
        <p>
          By downloading, installing, or using <strong className="text-text-primary">Lepton Launcher</strong>{' '}
          or visiting this website, you agree to these Terms of Service. If you do not agree, do not
          use the application or site.
        </p>
      </DocSection>

      <DocSection title="2. Independent, Unofficial Project">
        <p>
          Lepton Launcher is an independent, unofficial project and is <strong className="text-text-primary">not</strong>{' '}
          affiliated with, associated with, authorized by, endorsed by, or sponsored by Mojang AB,
          Microsoft Corporation, or Minecraft. Minecraft is a trademark of Mojang AB; all other
          trademarks belong to their respective owners.
        </p>
      </DocSection>

      <DocSection title="3. Official Microsoft Account Authentication">
        <p>
          Lepton Launcher authenticates players exclusively through the official Microsoft OAuth 2.0
          → Xbox Live → XSTS → Minecraft Services chain. You must possess a valid Microsoft account
          that owns Minecraft: Java Edition and comply with the{' '}
          <a
            href="https://www.minecraft.net/en-us/eula"
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent-cyan hover:underline"
          >
            Minecraft EULA
          </a>{' '}
          and Microsoft Services Agreement.
        </p>
      </DocSection>

      <DocSection title="4. Source Code License vs. Reserved Rights">
        <p>
          The Lepton Launcher source code is licensed under the{' '}
          <a
            href={LICENSE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent-cyan hover:underline"
          >
            MIT License
          </a>
          . However, the MIT License applies strictly to the source code. The{' '}
          <strong className="text-text-primary">Lepton Launcher</strong> name, wordmark, logos,
          icons, visual branding assets, and the official Microsoft Entra OAuth Client ID (
          <code className="rounded bg-input px-1.5 py-0.5 font-mono text-xs text-accent-cyan">
            {ENTRA_CLIENT_ID}
          </code>
          ) are <strong className="text-text-primary">All Rights Reserved</strong>.
        </p>
        <p>
          If you fork or redistribute modified versions of the software, you must replace all
          branding assets with your own and register your own Microsoft Entra AppID via the{' '}
          <a
            href={APPID_REVIEW_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent-cyan hover:underline"
          >
            official Minecraft AppID review process
          </a>
          . See our{' '}
          <Link to="/branding" className="text-accent-cyan hover:underline">
            Branding &amp; Assets Policy
          </Link>{' '}
          and{' '}
          <a
            href={ASSETS_LICENSE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent-cyan hover:underline"
          >
            assets/LICENSE
          </a>{' '}
          for details.
        </p>
      </DocSection>

      <DocSection title="5. Official Distribution & Integrity">
        <p>
          Official prebuilt releases of Lepton Launcher are published exclusively on{' '}
          <a
            href={RELEASES_LATEST_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent-cyan hover:underline"
          >
            GitHub Releases
          </a>{' '}
          along with release notes and SHA-256 checksums. You are encouraged to verify downloaded
          installers against the published checksums before running them.
        </p>
      </DocSection>

      <DocSection title="6. Disclaimer of Warranties & Limitation of Liability">
        <p>
          Lepton Launcher and this website are provided <strong className="text-text-primary">&ldquo;as is&rdquo;</strong>{' '}
          without warranty of any kind, express or implied, including merchantability, fitness for a
          particular purpose, and non-infringement. To the maximum extent permitted by law, the
          authors and copyright holders shall not be liable for any claim, damages, data loss, or
          other liability arising from the use of this software or third-party mods downloaded
          through it.
        </p>
      </DocSection>

      <DocSection title="7. Changes & Contact">
        <p>
          These Terms may be updated as the project evolves, with the revision date reflected at
          the top of this page. For questions, bug reports, or legal inquiries, please open an
          issue on the{' '}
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
    </DocumentShell>
  );
}
