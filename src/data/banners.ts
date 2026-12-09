import type { CategoryId } from './categories';

import heroPartyDressImg from '../assets/images/hero_lilorva_party_dress_1796803433903.jpg';
import satinEveningDressImg from '../assets/images/product_satin_evening_dress_1796803435581.jpg';
import velvetMiniDressImg from '../assets/images/product_velvet_mini_dress_1796803435370.jpg';
import pleatedMiniSkirtImg from '../assets/images/product_pleated_mini_skirt_1796803435395.jpg';
import organzaBlouseSetImg from '../assets/images/product_organza_blouse_set_1796803437411.jpg';
import laceCorsetDressImg from '../assets/images/product_lace_corset_dress_1796803437342.jpg';
import pearlClutchSvg from '../assets/images/product_pearl_clutch.svg';

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  targetProductId?: string;
  targetCategory?: CategoryId;
  image: string;
  gradientBg: string;
}

export interface PromoQuadCard {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
  surfaceGradient: string;
}

export interface CollectionHighlight {
  id: string;
  name: string;
  subtitle: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-party-edit',
    eyebrow: 'کلکسیون لباس مهمانی لیلوروا',
    title: 'درخشش خاص در هر مهمانی',
    subtitle: 'پیراهن‌های ساتن ابریشمی، کورسِتی و مدل‌های شب با طراحی ویژه بانوان و دختران خوش‌استایل',
    ctaLabel: 'مشاهده کلکسیون مهمانی',
    targetProductId: 'lilorva-champagne-satin-midi',
    image: heroPartyDressImg,
    gradientBg: 'from-[#f8f3ed] via-[#efe5da] to-[#e5d6c5]',
  },
  {
    id: 'slide-velvet-night',
    eyebrow: 'استایل شیک و متفاوت',
    title: 'پیراهن‌های مخمل و کورسِتی',
    subtitle: 'مدل رُزا با یقه دلبری و سرشانه‌های افتاده برای دورهمی‌ها و جشن‌های به‌یادماندنی',
    ctaLabel: 'بررسی مدل رُزا',
    targetProductId: 'lilorva-velvet-offshoulder-mini',
    image: velvetMiniDressImg,
    gradientBg: 'from-[#f7f1ea] via-[#ede1d5] to-[#e3d2c3]',
  },
  {
    id: 'slide-chic-sets',
    eyebrow: 'ترندهای جدید دورهمی',
    title: 'ست‌های ارگانزا و دامن کوتاه',
    subtitle: 'ترکیب ظریف شومیزهای آستین‌پفی و دامن‌های پلیسه برای استایلی شیک، دخترانه و امروزی',
    ctaLabel: 'مشاهده ست‌های شیک',
    targetCategory: 'chic-sets',
    image: organzaBlouseSetImg,
    gradientBg: 'from-[#f9f4ee] via-[#efe4d7] to-[#e6d7c6]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-party',
    tag: 'استایل شب و جشن',
    title: 'لباس‌های مهمانی ساتن',
    subtitle: 'برش‌های ظریف و درخشش ملایم',
    categoryId: 'party-dresses',
    image: satinEveningDressImg,
    surfaceGradient: 'from-[#f7f1ea] via-[#efe4d8] to-[#e6d6c5]',
  },
  {
    id: 'quad-girls',
    tag: 'ترند دخترانه',
    title: 'پیراهن‌های کورسِتی و حریر',
    subtitle: 'شیک و چشم‌گیر برای دورهمی‌ها',
    categoryId: 'girls-dresses',
    image: laceCorsetDressImg,
    surfaceGradient: 'from-[#f8f0ee] via-[#f0e1dd] to-[#e7d2cc]',
  },
  {
    id: 'quad-skirts',
    tag: 'تنوع ست‌پذیر',
    title: 'دامن‌های کوتاه پلیسه و ساتن',
    subtitle: 'طراحی جوان‌پسند و به‌روز',
    categoryId: 'mini-skirts',
    image: pleatedMiniSkirtImg,
    surfaceGradient: 'from-[#f5ede4] via-[#ece0d3] to-[#e1d0be]',
  },
  {
    id: 'quad-accessories',
    tag: 'تکمیل استایل',
    title: 'کیف مجلسی و اکسسوری',
    subtitle: 'جزئیات مرواریدی و پاپیونی',
    categoryId: 'accessories',
    image: pearlClutchSvg,
    surfaceGradient: 'from-[#f7f2ec] via-[#eee4d8] to-[#e4d5c4]',
  },
];

export const PARTNER_BRANDS_ROW_1: CollectionHighlight[] = [
  { id: 'c-satin', name: 'Satin Luxe', subtitle: 'درخشش ابریشمی لباس شب' },
  { id: 'c-velvet', name: 'Velvet Noir', subtitle: 'مخمل نرم و لطیف مهمانی' },
  { id: 'c-organza', name: 'Organza Glow', subtitle: 'آستین‌پفی و شومیز شفاف' },
  { id: 'c-corset', name: 'Corset Line', subtitle: 'پیراهن‌های کورسِتی ترند' },
  { id: 'c-pleats', name: 'Mini Pleats', subtitle: 'دامن کوتاه پلیسه و لاله‌ای' },
  { id: 'c-pearl', name: 'Pearl Touch', subtitle: 'دکمه و کیف دستی مرواریدی' },
];

export const PARTNER_BRANDS_ROW_2: CollectionHighlight[] = [
  { id: 'c-boucle', name: 'Bouclé Chic', subtitle: 'ست کت کوتاه و دامن مینی' },
  { id: 'c-chiffon', name: 'Chiffon Air', subtitle: 'حریر سبک دورهمی‌های عصر' },
  { id: 'c-champagne', name: 'Champagne Edit', subtitle: 'پالت گرم شامپاینی و موکا' },
  { id: 'c-rose', name: 'Rosé Capsule', subtitle: 'طراحی ظریف رز پودری و گیپور' },
  { id: 'c-evening', name: 'Evening Drape', subtitle: 'برش اریب و دراپه خوش‌فرم' },
  { id: 'c-atelier', name: 'Lilorva Atelier', subtitle: 'استایل خاص بانوان و دختران' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-party',
    title: 'لباس‌های مهمانی و شب',
    subtitle: 'پیراهن‌های ساتن و مخمل با فرم‌دهی ظریف',
    categoryId: 'party-dresses',
    image: satinEveningDressImg,
  },
  {
    id: 'spot-skirts',
    title: 'پیراهن دخترانه و دامن کوتاه',
    subtitle: 'مدل‌های کورسِتی، پلیسه و ست‌پذیر دورهمی',
    categoryId: 'mini-skirts',
    image: pleatedMiniSkirtImg,
  },
];
