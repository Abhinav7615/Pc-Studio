interface ThemePalette {
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  surface: string;
  border: string;
  text: string;
  heading: string;
  footer: string;
  footerText: string;
  hero: string;
  heroText: string;
  section: string;
  announcementText: string;
  buttonText: string;
  font: string;
  headingFont: string;
  buttonRadius: string;
  cardRadius: string;
  containerWidth: string;
}

function createPreset(
  id: string,
  name: string,
  description: string,
  design: string,
  palette: ThemePalette,
) {
  return {
    id,
    name,
    description,
    design,
    swatches: [palette.primary, palette.secondary, palette.accent, palette.background],
    settings: {
      primaryColor: palette.primary,
      secondaryColor: palette.secondary,
      accentColor: palette.accent,
      backgroundColor: palette.background,
      headerBgColor: palette.surface,
      footerBgColor: palette.footer,
      footerTextColor: palette.footerText,
      textColor: palette.text,
      headingColor: palette.heading,
      websiteNameColor: palette.primary,
      cardColor: palette.surface,
      cardBorderColor: palette.border,
      buttonPrimaryBg: palette.primary,
      buttonPrimaryText: palette.buttonText,
      buttonSecondaryBg: palette.secondary,
      buttonSecondaryText: '#ffffff',
      productCardBg: palette.surface,
      productCardBorder: palette.border,
      productPriceColor: palette.primary,
      productTitleColor: palette.heading,
      featureBgColor: palette.section,
      featureCardBg: palette.surface,
      featureTextColor: palette.text,
      heroBgColor: palette.hero,
      heroTextColor: palette.heroText,
      heroButtonBg: palette.surface,
      heroButtonTextColor: palette.primary,
      announcementBgColor: palette.accent,
      announcementTextColor: palette.announcementText,
      welcomeBgColor: palette.surface,
      welcomeTextColor: palette.text,
      fontFamily: palette.font,
      headingFontFamily: palette.headingFont,
      buttonRadius: palette.buttonRadius,
      cardRadius: palette.cardRadius,
      containerMaxWidth: palette.containerWidth,
    },
  };
}

export const THEME_PRESETS = [
  createPreset('aurora', 'Aurora Blue', 'Bright blue accents with a soft, rounded storefront.', 'rounded', {
    primary: '#2563eb',
    secondary: '#7c3aed',
    accent: '#14b8a6',
    background: '#f4f7ff',
    surface: '#ffffff',
    border: '#dbe5f4',
    text: '#334155',
    heading: '#0f172a',
    footer: '#172554',
    footerText: '#e0e7ff',
    hero: '#1d4ed8',
    heroText: '#ffffff',
    section: '#eaf0ff',
    announcementText: '#0f172a',
    buttonText: '#ffffff',
    font: 'system-ui, -apple-system, sans-serif',
    headingFont: 'system-ui, -apple-system, sans-serif',
    buttonRadius: '9999px',
    cardRadius: '1.25rem',
    containerWidth: '1280px',
  }),
  createPreset('midnight', 'Midnight Tech', 'Deep navy surfaces with vivid cyan and violet highlights.', 'midnight', {
    primary: '#22d3ee',
    secondary: '#a78bfa',
    accent: '#fbbf24',
    background: '#0b1220',
    surface: '#111c2e',
    border: '#26364c',
    text: '#cbd5e1',
    heading: '#f8fafc',
    footer: '#050a14',
    footerText: '#cbd5e1',
    hero: '#172554',
    heroText: '#f8fafc',
    section: '#101a2b',
    announcementText: '#0b1220',
    buttonText: '#082f49',
    font: 'system-ui, -apple-system, sans-serif',
    headingFont: 'system-ui, -apple-system, sans-serif',
    buttonRadius: '0.5rem',
    cardRadius: '0.75rem',
    containerWidth: '1440px',
  }),
  createPreset('forest', 'Forest Market', 'A calm green and cream palette with sturdy card shapes.', 'forest', {
    primary: '#15803d',
    secondary: '#0f766e',
    accent: '#d97706',
    background: '#f4f7f0',
    surface: '#ffffff',
    border: '#d7e4d3',
    text: '#33483a',
    heading: '#173b2a',
    footer: '#123b2b',
    footerText: '#e4f2e8',
    hero: '#166534',
    heroText: '#ffffff',
    section: '#e8f0e5',
    announcementText: '#173b2a',
    buttonText: '#ffffff',
    font: 'system-ui, -apple-system, sans-serif',
    headingFont: 'Georgia, serif',
    buttonRadius: '0.65rem',
    cardRadius: '0.75rem',
    containerWidth: '1280px',
  }),
  createPreset('terracotta', 'Terracotta', 'Warm clay tones, cream backgrounds, and editorial typography.', 'editorial', {
    primary: '#c2410c',
    secondary: '#9f1239',
    accent: '#eab308',
    background: '#fff7ed',
    surface: '#fffcf7',
    border: '#f0d7c5',
    text: '#594336',
    heading: '#431f14',
    footer: '#431d1d',
    footerText: '#ffedd5',
    hero: '#9a3412',
    heroText: '#fff7ed',
    section: '#fcebdc',
    announcementText: '#431f14',
    buttonText: '#ffffff',
    font: 'Georgia, serif',
    headingFont: 'Georgia, serif',
    buttonRadius: '0.25rem',
    cardRadius: '0.25rem',
    containerWidth: '1280px',
  }),
  createPreset('graphite', 'Graphite Minimal', 'Monochrome surfaces, crisp edges, and a clean compact layout.', 'minimal', {
    primary: '#27272a',
    secondary: '#52525b',
    accent: '#0e7490',
    background: '#f4f4f5',
    surface: '#ffffff',
    border: '#d4d4d8',
    text: '#3f3f46',
    heading: '#18181b',
    footer: '#18181b',
    footerText: '#e4e4e7',
    hero: '#27272a',
    heroText: '#fafafa',
    section: '#e4e4e7',
    announcementText: '#18181b',
    buttonText: '#ffffff',
    font: 'system-ui, -apple-system, sans-serif',
    headingFont: 'system-ui, -apple-system, sans-serif',
    buttonRadius: '0.25rem',
    cardRadius: '0.25rem',
    containerWidth: '1152px',
  }),
] as const;

type ThemePresetSignatureKey =
  | 'primaryColor'
  | 'secondaryColor'
  | 'accentColor'
  | 'backgroundColor'
  | 'cardRadius'
  | 'buttonRadius'
  | 'fontFamily';

interface ThemePresetSignature extends Partial<Record<ThemePresetSignatureKey, string>> {
  themePreset?: string;
}

export function findThemePreset(settings: ThemePresetSignature) {
  const savedPreset = THEME_PRESETS.find(({ id }) => id === settings.themePreset);
  if (savedPreset || settings.themePreset) return savedPreset;

  const signatureKeys: ThemePresetSignatureKey[] = [
    'primaryColor',
    'secondaryColor',
    'accentColor',
    'backgroundColor',
    'cardRadius',
    'buttonRadius',
    'fontFamily',
  ];

  return THEME_PRESETS.find((preset) =>
    signatureKeys.every((key) => settings[key] === preset.settings[key]),
  );
}
