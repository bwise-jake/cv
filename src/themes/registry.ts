import type { ThemeId } from '../types';

export interface Theme {
  id: ThemeId;
  label: string;
  /** Google Fonts css2 query (without the base URL). Null when the fonts are already loaded. */
  fonts: string | null;
  /** Font families that must be ready before printing. */
  families: string[];
  /** Tooltip note on type substitutions. */
  note: string;
}

export const themes: Theme[] = [
  {
    id: 'default',
    label: 'Default',
    fonts: null,
    families: ['Geist', 'Geist Mono'],
    note: 'Geist · Jake’s own design',
  },
  {
    id: 'anduril',
    label: 'Anduril',
    fonts: 'family=Inter+Tight:wght@400..700',
    families: ['Inter Tight'],
    note: 'Inter Tight, standing in for Helvetica Now Display',
  },
  {
    id: 'anthropic',
    label: 'Anthropic',
    fonts: 'family=Poppins:wght@400;500;600;700&family=Lora:ital,wght@0,400..600;1,400&family=DM+Mono:wght@400;500',
    families: ['Poppins', 'Lora', 'DM Mono'],
    note: 'Poppins + Lora + DM Mono, standing in for Anthropic Sans, Serif & Mono',
  },
  {
    id: 'atlassian',
    label: 'Atlassian',
    fonts: 'family=Inter:wght@400..700&family=Outfit:wght@700',
    families: ['Inter', 'Outfit'],
    note: 'Outfit for Charlie Display headings, Inter for Atlassian Sans body',
  },
  {
    id: 'canva',
    label: 'Canva',
    fonts: 'family=Plus+Jakarta+Sans:wght@400..800&family=DM+Mono:wght@400;500',
    families: ['Plus Jakarta Sans', 'DM Mono'],
    note: 'Plus Jakarta Sans, standing in for Canva Sans',
  },
  {
    id: 'everlab',
    label: 'Everlab',
    fonts: 'family=Newsreader:opsz,wght@6..72,400&family=Schibsted+Grotesk:wght@400..700&family=DM+Mono:wght@400;500',
    families: ['Newsreader', 'Schibsted Grotesk', 'DM Mono'],
    note: 'Newsreader + Schibsted Grotesk + DM Mono, standing in for Tobias, Saans & Saans Mono',
  },
  {
    id: 'finguide',
    label: 'finguide',
    fonts: 'family=Hanken+Grotesk:wght@400..700',
    families: ['Hanken Grotesk'],
    note: 'Hanken Grotesk, finguide’s own typeface · Jake’s app',
  },
  {
    id: 'google',
    label: 'Google',
    fonts: 'family=Google+Sans:wght@400..700&family=Roboto:wght@400..700',
    families: ['Google Sans', 'Roboto'],
    note: 'Google Sans + Roboto, the Google Careers typefaces',
  },
  {
    id: 'linear',
    label: 'Linear',
    fonts: 'family=Inter:wght@400..700&family=JetBrains+Mono:wght@400;500',
    families: ['Inter', 'JetBrains Mono'],
    note: 'Inter + JetBrains Mono, standing in for Berkeley Mono',
  },
  {
    id: 'mitti',
    label: 'Mitti',
    fonts: 'family=Funnel+Display:wght@400..800',
    families: ['Funnel Display', 'Geist'],
    note: 'Funnel Display + Geist, Mitti’s own open typefaces',
  },
  {
    id: 'notion',
    label: 'Notion',
    fonts: 'family=Inter:wght@400..700',
    families: ['Inter'],
    note: 'Inter, the open base of NotionInter',
  },
  {
    id: 'relevance',
    label: 'Relevance AI',
    fonts: 'family=Sora:wght@400;600&family=Inter:wght@400..700&family=JetBrains+Mono:wght@400;500',
    families: ['Sora', 'Inter', 'JetBrains Mono'],
    note: 'Sora + Inter, Relevance AI’s own open-source typefaces',
  },
  {
    id: 'remitly',
    label: 'Remitly',
    fonts: 'family=Figtree:wght@400..700',
    families: ['Figtree'],
    note: 'Figtree, standing in for Greycliff CF',
  },
  {
    id: 'stripe',
    label: 'Stripe',
    fonts: 'family=Inter+Tight:wght@300..700&family=Source+Code+Pro:wght@400;500',
    families: ['Inter Tight', 'Source Code Pro'],
    note: 'Inter Tight, standing in for Söhne',
  },
  {
    id: 'uber',
    label: 'Uber',
    fonts: 'family=Figtree:wght@400..700',
    families: ['Figtree'],
    note: 'Figtree, standing in for Uber Move & Uber Move Text',
  },
];

export const getTheme = (id: ThemeId): Theme => themes.find((t) => t.id === id) ?? themes[0];

const stylesheets = new Map<string, Promise<void>>();

/** Inject the theme's Google Fonts stylesheet once; resolves when its @font-face rules are parsed. */
function injectFonts(theme: Theme): Promise<void> {
  if (!theme.fonts) return Promise.resolve();
  let loaded = stylesheets.get(theme.fonts);
  if (!loaded) {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = `https://fonts.googleapis.com/css2?${theme.fonts}&display=swap`;
    loaded = new Promise((resolve) => {
      link.onload = () => resolve();
      link.onerror = () => resolve();
    });
    document.head.append(link);
    stylesheets.set(theme.fonts, loaded);
  }
  return loaded;
}

/**
 * Load a theme's fonts and resolve once they're usable (or after `timeout` ms, so a slow
 * network never blocks switching). Regular + semibold covers the weights the CV uses.
 */
export async function ensureThemeFonts(theme: Theme, timeout = 1500): Promise<void> {
  const ready = injectFonts(theme).then(() =>
    Promise.all(
      theme.families.flatMap((family) =>
        ['400', '600'].map((weight) => document.fonts.load(`${weight} 16px "${family}"`).catch(() => [])),
      ),
    ),
  );
  await Promise.race([ready, new Promise((r) => setTimeout(r, timeout))]);
}
