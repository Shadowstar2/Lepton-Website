export const REPO_URL = 'https://github.com/Shadowstar2/Lepton-Launcher';
export const RELEASES_LATEST_URL = 'https://github.com/Shadowstar2/Lepton-Launcher/releases/latest';
export const RELEASES_URL = 'https://github.com/Shadowstar2/Lepton-Launcher/releases';
export const ISSUES_URL = 'https://github.com/Shadowstar2/Lepton-Launcher/issues';
export const LICENSE_URL = 'https://github.com/Shadowstar2/Lepton-Launcher/blob/main/LICENSE';
export const ASSETS_LICENSE_URL = 'https://github.com/Shadowstar2/Lepton-Launcher/blob/main/assets/LICENSE';
export const APPID_REVIEW_URL = 'https://aka.ms/mce-reviewappid';

export const ENTRA_CLIENT_ID = '1ddd72bd-4e17-44cc-b5e2-c7e4a56c70e6';
export const LAUNCHER_VERSION = 'v1.0.0';
export const EFFECTIVE_DATE = 'December 29, 2026';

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
