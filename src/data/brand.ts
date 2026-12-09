export interface BrandPalette {
  primary: string;
  primaryHover: string;
  primarySoft: string;
  secondary: string;
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  muted: string;
  border: string;
  dark: string;
  darkElevated: string;
}

export interface BrandConfig {
  id: string;
  persianName: string;
  latinName: string;
  latinTagline: string;
  domainTitle: string;
  slogan: string;
  description: string;
  previewNotice: string;
  logoUrl?: string;
  palette: BrandPalette;
  searchKeywords: string[];
}

export const BRAND: BrandConfig = {
  id: 'lilorva',
  persianName: 'لیلوروا',
  latinName: 'LILORVA',
  latinTagline: 'DRESS TO IMPRESS',
  domainTitle: 'پوشاک زنانه، دخترانه و لباس مهمانی',
  slogan: 'استایل شیک و خاص برای درخشش در هر مهمانی',
  description:
    'پیش‌نمایش فروشگاه اینترنتی لیلوروا برای نمایش کلکسیون پوشاک زنانه و دخترانه، لباس‌های مهمانی، پیراهن‌های ترند، دامن کوتاه و ست‌های مجلسی ویژه دورهمی‌ها.',
  previewNotice: 'پیش‌نمایش طراحی؛ مدل‌ها، قیمت‌ها و موجودی‌ها نمونه هستند.',
  logoUrl: `${import.meta.env.BASE_URL}assets/aistudio/723066823_18117930604631075_9001083181632796910_n_5cea1655.jpg`,
  palette: {
    primary: '#7d624e',
    primaryHover: '#654e3d',
    primarySoft: 'rgba(125, 98, 78, 0.12)',
    secondary: '#9e6b64',
    background: '#fcf9f5',
    surface: '#ffffff',
    surfaceAlt: '#f3ece3',
    text: '#3b2e24',
    muted: '#78685a',
    border: '#e5d9cc',
    dark: '#efe5da',
    darkElevated: '#e6d8c9',
  },
  searchKeywords: [
    'لباس مهمانی',
    'پیراهن ساتن',
    'پیراهن مخمل',
    'دامن کوتاه پلیسه',
    'پیراهن کورسِتی',
    'ست مجلسی',
  ],
};

export function getBrandStorageKey(key: string): string {
  return `${BRAND.id}_${key}`;
}

export function applyBrandCssVariables(palette: BrandPalette = BRAND.palette): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.style.setProperty('--brand-primary', palette.primary);
  root.style.setProperty('--brand-primary-hover', palette.primaryHover);
  root.style.setProperty('--brand-primary-soft', palette.primarySoft);
  root.style.setProperty('--brand-secondary', palette.secondary);
  root.style.setProperty('--brand-background', palette.background);
  root.style.setProperty('--brand-surface', palette.surface);
  root.style.setProperty('--brand-surface-alt', palette.surfaceAlt);
  root.style.setProperty('--brand-text', palette.text);
  root.style.setProperty('--brand-muted', palette.muted);
  root.style.setProperty('--brand-border', palette.border);
  root.style.setProperty('--brand-dark', palette.dark);
  root.style.setProperty('--brand-dark-elevated', palette.darkElevated);
}
