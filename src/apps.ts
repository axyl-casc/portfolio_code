import { badukAssets, compiledAssets } from './projectAssets';

export type AppLinkKind = 'app-store' | 'google-play' | 'steam' | 'website';

export type AppLink = {
  label: string;
  href: string;
  kind: AppLinkKind;
};

export type AppListing = {
  slug: string;
  name: string;
  platform: string;
  overview: string;
  image: string;
  imageAlt: string;
  imagePosition: string;
  links: AppLink[];
};

export const apps: AppListing[] = [
  {
    slug: 'compiled',
    name: 'Compiled',
    platform: 'iOS & Android',
    overview:
      'A strategy board game that teaches assembly language through a shared 4-bit CPU. Play solo against adaptive AI or pass-and-play with friends — no coding experience needed.',
    image: compiledAssets.playTab2,
    imageAlt:
      'Compiled Program Board showing the shared CPU registers, secret objective, memory slots, and instruction cards',
    imagePosition: '50% 6%',
    links: [
      {
        label: 'App Store',
        href: 'https://apps.apple.com/us/app/compiled/id6829077065',
        kind: 'app-store'
      },
      {
        label: 'Google Play',
        href: 'https://play.google.com/store/apps/details?id=com.compiled.game',
        kind: 'google-play'
      },
      {
        label: 'Official website',
        href: 'https://axyl-casc.github.io/CompiledWebsite/',
        kind: 'website'
      }
    ]
  },
  {
    slug: 'companion-baduk',
    name: 'Companion Baduk',
    platform: 'Windows · Steam',
    overview:
      'A single-player Go (Baduk) adventure with AI companions, interactive lessons, and life-and-death puzzles. Learn at your own pace and review games with clear move explanations.',
    image: badukAssets.thumbnail,
    imageAlt:
      'A Go match in progress in Companion Baduk, with black and white stones on a wooden board in a courtyard',
    imagePosition: '50% 50%',
    links: [
      {
        label: 'Steam',
        href: 'https://store.steampowered.com/app/4698830/Companion_Baduk/',
        kind: 'steam'
      },
      {
        label: 'Official website',
        href: 'https://axyl-casc.github.io/CompanionBadukWebsite/',
        kind: 'website'
      }
    ]
  }
];
