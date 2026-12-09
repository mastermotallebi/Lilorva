import type { CategoryId } from './categories';

export type StoryIconKey =
  | 'sparkles'
  | 'gem'
  | 'shirt'
  | 'crown'
  | 'heart'
  | 'layers'
  | 'feather'
  | 'shoppingbag';

export interface StorySlide {
  id: string;
  headline: string;
  caption: string;
  accentLabel: string;
  targetProductId: string;
  targetCategory?: CategoryId;
  gradientClass: string;
}

export interface StoryItem {
  id: string;
  title: string;
  icon: StoryIconKey;
  badge?: string;
  slides: StorySlide[];
}

export const STORIES: StoryItem[] = [
  {
    id: 'story-satin-party',
    title: 'لباس مهمانی',
    icon: 'sparkles',
    badge: 'جدید',
    slides: [
      {
        id: 'st-1-1',
        headline: 'پیراهن ساتن دراپه‌دار لیلیان',
        caption: 'درخشش ملایم ساتن در رنگ‌های شامپاینی و اسپرسو برای مهمانی‌های خاص شب.',
        accentLabel: 'استایل شب',
        targetProductId: 'lilorva-champagne-satin-midi',
        gradientClass: 'from-[#f8f3ed] via-[#efe5da] to-[#e6d7c6]',
      },
      {
        id: 'st-1-2',
        headline: 'انتخاب دقیق رنگ و سایز در صفحه کالا',
        caption: 'امکان بررسی موجودی هر سایز (S تا L) و مقایسه رنگ‌ها پیش از افزودن به سبد خرید.',
        accentLabel: 'انتخاب تنوع',
        targetProductId: 'lilorva-champagne-satin-midi',
        gradientClass: 'from-[#f6efe7] via-[#ede1d4] to-[#e2d2c0]',
      },
    ],
  },
  {
    id: 'story-velvet-mini',
    title: 'مخمل ترند',
    icon: 'gem',
    badge: 'ویژه',
    slides: [
      {
        id: 'st-2-1',
        headline: 'پیراهن کوتاه مخمل یقه دلبری رُزا',
        caption: 'سرشانه افتاده چین‌دار و مخمل نرم مشکی؛ انتخابی شیک برای تولد و دورهمی.',
        accentLabel: 'محبوب‌ترین',
        targetProductId: 'lilorva-velvet-offshoulder-mini',
        gradientClass: 'from-[#f7f1ea] via-[#eee2d6] to-[#e5d5c6]',
      },
    ],
  },
  {
    id: 'story-pleated-skirt',
    title: 'دامن کوتاه',
    icon: 'layers',
    slides: [
      {
        id: 'st-3-1',
        headline: 'دامن پلیسه دکمه‌مروارید کُلارا',
        caption: 'دامن کوتاه خوش‌فرم در رنگ‌های قهوه‌ای اسپرسو و کرم شنی با آستر راحت.',
        accentLabel: 'دامن کوتاه',
        targetProductId: 'lilorva-pearl-pleated-skirt',
        gradientClass: 'from-[#f5ede4] via-[#ece0d2] to-[#e2d1bf]',
      },
    ],
  },
  {
    id: 'story-organza-set',
    title: 'ست دورهمی',
    icon: 'shirt',
    badge: 'جدید',
    slides: [
      {
        id: 'st-4-1',
        headline: 'ست بلوز ارگانزا و شلوار راسته وِنیسا',
        caption: 'آستین‌های پفی مرواریددوزی همراه با شلوار کمر بلند شنی برای مهمانی عصر.',
        accentLabel: 'ست و بلوز',
        targetProductId: 'lilorva-organza-blouse-set',
        gradientClass: 'from-[#f9f4ee] via-[#efe5da] to-[#e6d7c6]',
      },
    ],
  },
  {
    id: 'story-corset-dress',
    title: 'پیراهن کورسِتی',
    icon: 'heart',
    slides: [
      {
        id: 'st-5-1',
        headline: 'پیراهن دخترانه کورسِتی و گیپور اِما',
        caption: 'ترکیب رز پودری و دانتل کرم برای استایل رمانتیک و دخترانه در جشن‌ها.',
        accentLabel: 'پیراهن دخترانه',
        targetProductId: 'lilorva-rose-lace-corset',
        gradientClass: 'from-[#f9f1ef] via-[#f1e2de] to-[#e7d1cc]',
      },
    ],
  },
  {
    id: 'story-boucle-set',
    title: 'کت و دامن',
    icon: 'crown',
    slides: [
      {
        id: 'st-6-1',
        headline: 'ست کت کوتاه بوکله و دامن مینی سوفیا',
        caption: 'طراحی کلاسیک پاریسی با دکمه‌های مرواریدی در رنگ کرم استخوانی و موکا.',
        accentLabel: 'استایل کلاسیک',
        targetProductId: 'lilorva-boucle-skirt-set',
        gradientClass: 'from-[#f8f3ec] via-[#efe5da] to-[#e5d6c5]',
      },
    ],
  },
  {
    id: 'story-chiffon-dress',
    title: 'پیراهن حریر',
    icon: 'feather',
    slides: [
      {
        id: 'st-7-1',
        headline: 'پیراهن حریر آستین‌دار نیلا',
        caption: 'سبک و خنک با دامن چین‌دار دوطبقه؛ مناسب مهمانی‌های عصر و عید.',
        accentLabel: 'ظریف و سبک',
        targetProductId: 'lilorva-babydoll-chiffon-dress',
        gradientClass: 'from-[#f8f0ee] via-[#efe0dc] to-[#e5d1cc]',
      },
    ],
  },
  {
    id: 'story-pearl-bag',
    title: 'کیف و اکسسوری',
    icon: 'shoppingbag',
    slides: [
      {
        id: 'st-8-1',
        headline: 'کیف مجلسی ساتن دسته مروارید نُرا',
        caption: 'جزئیات مرواریدی و رنگ شامپاینی هماهنگ با تمامی پیراهن‌های شب لیلوروا.',
        accentLabel: 'اکسسوری مهمانی',
        targetProductId: 'lilorva-clutch-pearl-bag',
        gradientClass: 'from-[#f7f2ec] via-[#eee4d9] to-[#e4d5c4]',
      },
    ],
  },
];
