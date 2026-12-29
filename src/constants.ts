export const REPO_URL = 'https://github.com/Shadowstar2/Lepton-Launcher';
export const RELEASES_LATEST_URL = 'https://github.com/Shadowstar2/Lepton-Launcher/releases/latest';
export const RELEASES_URL = 'https://github.com/Shadowstar2/Lepton-Launcher/releases';
export const SHA256SUMS_URL =
  'https://github.com/Shadowstar2/Lepton-Launcher/releases/latest/download/SHA256SUMS.txt';
export const ISSUES_URL = 'https://github.com/Shadowstar2/Lepton-Launcher/issues';
export const BUG_REPORT_GITHUB_URL = 'https://github.com/Shadowstar2/Lepton-Launcher/issues/new';
export const BUG_REPORT_FORM_URL = 'https://forms.gle/dPwWxhywyLy1GpL87';
export const LICENSE_URL = 'https://github.com/Shadowstar2/Lepton-Launcher/blob/main/LICENSE';
export const ASSETS_LICENSE_URL = 'https://github.com/Shadowstar2/Lepton-Launcher/blob/main/assets/LICENSE';
export const APPID_REVIEW_URL = 'https://aka.ms/mce-reviewappid';

export const ENTRA_CLIENT_ID = '1ddd72bd-4e17-44cc-b5e2-c7e4a56c70e6';
export const LAUNCHER_VERSION = 'v1.0.0';
export const EFFECTIVE_DATE = 'December 29, 2026';

export type PlatformId = 'windows-x64' | 'linux-x64' | 'macos-arm64' | 'macos-x64';

export interface PlatformDownload {
  id: PlatformId;
  label: string;
  arch: string;
  archivePattern: string;
  format: '.zip' | '.tar.gz';
  href: string;
}

export const PLATFORM_DOWNLOADS: PlatformDownload[] = [
  {
    id: 'windows-x64',
    label: 'Windows',
    arch: 'x64',
    archivePattern: 'lepton-launcher-*-windows-x64.zip',
    format: '.zip',
    href: RELEASES_LATEST_URL,
  },
  {
    id: 'linux-x64',
    label: 'Linux',
    arch: 'x64',
    archivePattern: 'lepton-launcher-*-linux-x64.tar.gz',
    format: '.tar.gz',
    href: RELEASES_LATEST_URL,
  },
  {
    id: 'macos-arm64',
    label: 'macOS',
    arch: 'Apple Silicon (arm64)',
    archivePattern: 'lepton-launcher-*-macos-arm64.tar.gz',
    format: '.tar.gz',
    href: RELEASES_LATEST_URL,
  },
  {
    id: 'macos-x64',
    label: 'macOS',
    arch: 'Intel (x64)',
    archivePattern: 'lepton-launcher-*-macos-x64.tar.gz',
    format: '.tar.gz',
    href: RELEASES_LATEST_URL,
  },
];

export interface CuratedMod {
  slug: string;
  role: string;
}

export const CURATED_MODS: CuratedMod[] = [
  { slug: 'sodium', role: 'Rendering optimization' },
  { slug: 'lithium', role: 'Server & physics tick optimization' },
  { slug: 'ferrite-core', role: 'Memory footprint reduction' },
  { slug: 'modernfix', role: 'RAM & load-time optimizations' },
  { slug: 'immediatelyfast', role: 'UI & immediate-mode rendering optimization' },
  { slug: 'entityculling', role: 'Hidden entity rendering culling' },
];
