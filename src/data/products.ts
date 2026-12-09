import type { CategoryId } from './categories';

import heroPartyDressImg from '../assets/images/hero_lilorva_party_dress_1796803433903.jpg';
import satinEveningDressImg from '../assets/images/product_satin_evening_dress_1796803435581.jpg';
import velvetMiniDressImg from '../assets/images/product_velvet_mini_dress_1796803435370.jpg';
import pleatedMiniSkirtImg from '../assets/images/product_pleated_mini_skirt_1796803435395.jpg';
import organzaBlouseSetImg from '../assets/images/product_organza_blouse_set_1796803437411.jpg';
import laceCorsetDressImg from '../assets/images/product_lace_corset_dress_1796803437342.jpg';

import boucleSetSvg from '../assets/images/product_boucle_set.svg';
import satinSkirtSvg from '../assets/images/product_satin_skirt.svg';
import chiffonDressSvg from '../assets/images/product_chiffon_dress.svg';
import pearlClutchSvg from '../assets/images/product_pearl_clutch.svg';
import bowAccessorySvg from '../assets/images/product_bow_accessory.svg';

export interface ProductVariant {
  id: string;
  label: string;
  colorName: string;
  colorHex: string;
  optionGroupLabel: string;
  optionValue: string;
  price: number;
  originalPrice?: number;
  stock: number;
  image: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  title: string;
  englishModel: string;
  brandName: string;
  categoryId: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  image: string;
  gallery: string[];
  hasVariants: boolean;
  variants: ProductVariant[];
  shortDescription: string;
  fullDescription: string;
  specs: ProductSpec[];
  faqs: ProductFaq[];
  isSpecialOffer?: boolean;
  specialBadge?: string;
  bestSellerRank?: number;
}

export const PRODUCTS: Product[] = [
  {
    id: 'lilorva-champagne-satin-midi',
    title: 'پیراهن مهمانی ساتن دراپه‌دار لیلوروا مدل لیلیان',
    englishModel: 'LILORVA Lilian Satin Midi',
    brandName: 'LILORVA',
    categoryId: 'party-dresses',
    categoryLabel: 'لباس مهمانی',
    image: satinEveningDressImg,
    gallery: [satinEveningDressImg, heroPartyDressImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'پیشنهاد ویژه',
    bestSellerRank: 1,
    shortDescription:
      'پیراهن مجلسی میدی با پارچه ساتن ابریشمی، یقه دراپه و برش اریب خوش‌فرم مناسب مهمانی‌های شب.',
    fullDescription:
      'مدل نمونه لیلیان با الهام از استایل مینیمال و شیک شب برای پیش‌نمایش فروشگاه لیلوروا طراحی شده است. دراپه ظریف بالاتنه، بندهای قابل تنظیم و چاک ظریف کنار دامن، جلوه‌ای کشیده و متعادل در مهمانی‌ها و دورهمی‌ها ایجاد می‌کند.',
    variants: [
      {
        id: 'lilian-champagne-s',
        label: 'شامپاینی موکا · سایز S',
        colorName: 'شامپاینی موکا',
        colorHex: '#b89f8a',
        optionGroupLabel: 'سایز',
        optionValue: 'S (۳۶ تا ۳۸)',
        price: 3850000,
        originalPrice: 4350000,
        stock: 7,
        image: satinEveningDressImg,
      },
      {
        id: 'lilian-champagne-m',
        label: 'شامپاینی موکا · سایز M',
        colorName: 'شامپاینی موکا',
        colorHex: '#b89f8a',
        optionGroupLabel: 'سایز',
        optionValue: 'M (۳۸ تا ۴۰)',
        price: 3850000,
        originalPrice: 4350000,
        stock: 5,
        image: satinEveningDressImg,
      },
      {
        id: 'lilian-espresso-m',
        label: 'قهوه‌ای اسپرسو · سایز M',
        colorName: 'قهوه‌ای اسپرسو',
        colorHex: '#5c4435',
        optionGroupLabel: 'سایز',
        optionValue: 'M (۳۸ تا ۴۰)',
        price: 3980000,
        stock: 3,
        image: heroPartyDressImg,
      },
      {
        id: 'lilian-onyx-l',
        label: 'مشکی ابریشمی · سایز L',
        colorName: 'مشکی ابریشمی',
        colorHex: '#231e1b',
        optionGroupLabel: 'سایز',
        optionValue: 'L (۴۰ تا ۴۲)',
        price: 3980000,
        stock: 0,
        image: satinEveningDressImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه', value: 'ساتن ابریشمی با کشسانی ملایم و ریزش لطیف (نمونه)' },
      { label: 'برش و قد لباس', value: 'میدی آزاد با برش اریب و چاک کنار زانو' },
      { label: 'آستر و دوخت', value: 'آستر نیم‌تنه هم‌رنگ با زیپ مخفی پشت' },
      { label: 'مناسب برای', value: 'مهمانی‌های شب، تولد، نامزدی و دورهمی‌های رسمی' },
      { label: 'نحوه نگهداری', value: 'شست‌وشوی ملایم با آب سرد و اتوکشی بخار غیرمستقیم' },
    ],
    faqs: [
      {
        question: 'آیا بندهای سرشانه این مدل قابل تنظیم هستند؟',
        answer: 'در طراحی نمونه این پیراهن، بندهای ظریف دارای حلقه تنظیم قد برای تطبیق بهتر با بالاتنه در نظر گرفته شده‌اند.',
      },
      {
        question: 'چه کفش و اکسسوری با رنگ شامپاینی هماهنگ‌تر است؟',
        answer: 'صندل پاشنه‌باریک کرم، طلایی مات یا قهوه‌ای موکا به همراه کیف دستی مرواریدی بهترین هارمونی را می‌سازند.',
      },
    ],
  },
  {
    id: 'lilorva-velvet-offshoulder-mini',
    title: 'پیراهن کوتاه مخمل یقه دلبری لیلوروا مدل رُزا',
    englishModel: 'LILORVA Rosa Velvet Mini',
    brandName: 'LILORVA',
    categoryId: 'party-dresses',
    categoryLabel: 'لباس مهمانی',
    image: velvetMiniDressImg,
    gallery: [velvetMiniDressImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'محبوب مهمانی',
    bestSellerRank: 2,
    shortDescription:
      'پیراهن کوتاه مجلسی با بالاتنه کورسِتی، سرشانه افتاده چین‌دار و مخمل نرم مشکی.',
    fullDescription:
      'مدل رُزا برای علاقه‌مندان به استایل کلاسیک و جذاب مهمانی طراحی شده است. سرشانه‌های چین‌دار و یقه دلبری در کنار دامن کلوش کوتاه، استایلی متفاوت و چشم‌گیر برای مهمانی‌های عصر و شب می‌سازد.',
    variants: [
      {
        id: 'rosa-black-xs',
        label: 'مشکی مخملی · سایز XS',
        colorName: 'مشکی مخملی',
        colorHex: '#1c1917',
        optionGroupLabel: 'سایز',
        optionValue: 'XS (۳۴ تا ۳۶)',
        price: 3290000,
        originalPrice: 3750000,
        stock: 6,
        image: velvetMiniDressImg,
      },
      {
        id: 'rosa-black-s',
        label: 'مشکی مخملی · سایز S',
        colorName: 'مشکی مخملی',
        colorHex: '#1c1917',
        optionGroupLabel: 'سایز',
        optionValue: 'S (۳۶ تا ۳۸)',
        price: 3290000,
        originalPrice: 3750000,
        stock: 9,
        image: velvetMiniDressImg,
      },
      {
        id: 'rosa-burgundy-m',
        label: 'زرشکی شبی · سایز M',
        colorName: 'زرشکی شبی',
        colorHex: '#6b2737',
        optionGroupLabel: 'سایز',
        optionValue: 'M (۳۸ تا ۴۰)',
        price: 3450000,
        stock: 4,
        image: velvetMiniDressImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه', value: 'مخمل نرم مات با بافت متراکم (نمونه)' },
      { label: 'فرم بالاتنه', value: 'یقه دلبری و برش ساختارمند کمر' },
      { label: 'آستین', value: 'سرشانه افتاده با چین ظریف' },
      { label: 'قد دامن', value: 'مینی (بالای زانو)' },
    ],
    faqs: [
      {
        question: 'آیا پارچه مخمل این مدل در نور مهمانی برق زننده دارد؟',
        answer: 'بافت مخمل در نظر گرفته‌شده از نوع مات و مخملی نرم است تا انعکاس نور ملایم و شیکی داشته باشد.',
      },
    ],
  },
  {
    id: 'lilorva-pearl-pleated-skirt',
    title: 'دامن کوتاه پلیسه دکمه‌مروارید لیلوروا مدل کُلارا',
    englishModel: 'LILORVA Clara Pleated Skirt',
    brandName: 'LILORVA',
    categoryId: 'mini-skirts',
    categoryLabel: 'دامن کوتاه',
    image: pleatedMiniSkirtImg,
    gallery: [pleatedMiniSkirtImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 3,
    shortDescription:
      'دامن کوتاه پیلی‌دار کمرپهن با ردیف دکمه‌های مرواریدی و فرم A-Line خوش‌ایست.',
    fullDescription:
      'دامن کُلارا یک آیتم پرکاربرد برای ساخت استایل‌های دخترانه و کژوال‌شیک است. چین‌های منظم، کمربند پهن فرم‌دهنده و دکمه‌های مرواریدی جانبی، آن را برای ست‌شدن با شومیز حریر یا بلوز یقه اسکی کاملاً آماده می‌کند.',
    variants: [
      {
        id: 'clara-espresso-s',
        label: 'قهوه‌ای اسپرسو · سایز S',
        colorName: 'قهوه‌ای اسپرسو',
        colorHex: '#4b362b',
        optionGroupLabel: 'سایز',
        optionValue: 'S (۳۶ تا ۳۸)',
        price: 1780000,
        originalPrice: 2050000,
        stock: 11,
        image: pleatedMiniSkirtImg,
      },
      {
        id: 'clara-espresso-m',
        label: 'قهوه‌ای اسپرسو · سایز M',
        colorName: 'قهوه‌ای اسپرسو',
        colorHex: '#4b362b',
        optionGroupLabel: 'سایز',
        optionValue: 'M (۳۸ تا ۴۰)',
        price: 1780000,
        originalPrice: 2050000,
        stock: 8,
        image: pleatedMiniSkirtImg,
      },
      {
        id: 'clara-oat-l',
        label: 'کرم شنی · سایز L',
        colorName: 'کرم شنی',
        colorHex: '#cfc0ae',
        optionGroupLabel: 'سایز',
        optionValue: 'L (۴۰ تا ۴۲)',
        price: 1850000,
        stock: 5,
        image: pleatedMiniSkirtImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه', value: 'فوتر ظریف مخلوط کتان و ویسکوز آستردار (نمونه)' },
      { label: 'مدل دامن', value: 'پلیسه مرتب با برش A-Line' },
      { label: 'جزئیات تزیینی', value: '۴ عدد دکمه مرواریدی دوخته‌شده در سمت راست' },
      { label: 'آستر داخلی', value: 'دارای آستر شلوارکی راحت و هم‌رنگ' },
    ],
    faqs: [
      {
        question: 'آیا دامن کُلارا برای استفاده بدون آستر اضافی راحت است؟',
        answer: 'در طراحی نمونه این مدل، آستر داخلی سبک برای ایستایی بهتر و راحتی در حرکت در نظر گرفته شده است.',
      },
    ],
  },
  {
    id: 'lilorva-organza-blouse-set',
    title: 'ست بلوز آستین‌پفی ارگانزا و شلوار راسته مدل وِنیسا',
    englishModel: 'LILORVA Venisa Organza Set',
    brandName: 'LILORVA',
    categoryId: 'chic-sets',
    categoryLabel: 'ست و بلوز شیک',
    image: organzaBlouseSetImg,
    gallery: [organzaBlouseSetImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 4,
    shortDescription:
      'ست دو تکه مجلسی شامل بلوز ارگانزا آستین‌بلند مرواریددوزی و شلوار کمر بلند.',
    fullDescription:
      'ست وِنیسا انتخابی ظریف و مدرن برای دورهمی‌ها، جشن‌های خانوادگی و مهمانی‌های عصر است. آستین‌های پفی ارگانزا با نوار مروارید در کنار شلوار راسته فاق‌بلند، تناسبی شیک و امروزی ایجاد می‌کنند.',
    variants: [
      {
        id: 'venisa-ivory-s',
        label: 'عاجی و شنی · سایز S',
        colorName: 'عاجی و شنی',
        colorHex: '#e7d7c5',
        optionGroupLabel: 'سایز',
        optionValue: 'S (۳۶ تا ۳۸)',
        price: 4250000,
        originalPrice: 4800000,
        stock: 6,
        image: organzaBlouseSetImg,
      },
      {
        id: 'venisa-ivory-m',
        label: 'عاجی و شنی · سایز M',
        colorName: 'عاجی و شنی',
        colorHex: '#e7d7c5',
        optionGroupLabel: 'سایز',
        optionValue: 'M (۳۸ تا ۴۰)',
        price: 4250000,
        originalPrice: 4800000,
        stock: 9,
        image: organzaBlouseSetImg,
      },
      {
        id: 'venisa-mocha-l',
        label: 'شیری و موکا · سایز L',
        colorName: 'شیری و موکا',
        colorHex: '#a38772',
        optionGroupLabel: 'سایز',
        optionValue: 'L (۴۰ تا ۴۲)',
        price: 4390000,
        stock: 4,
        image: organzaBlouseSetImg,
      },
    ],
    specs: [
      { label: 'جنس بلوز', value: 'ارگانزا شفاف با تاپ آستری داخلی (نمونه)' },
      { label: 'جنس شلوار', value: 'کرپ مازراتی لطیف با کمربند هم‌رنگ' },
      { label: 'برش شلوار', value: 'راسته فاق‌بلند با پیلی ظریف کمر' },
      { label: 'جزئیات', value: 'نوار مرواریدی ظریف روی درز سرشانه و آستین' },
    ],
    faqs: [
      {
        question: 'آیا بلوز و شلوار با هم عرضه می‌شوند؟',
        answer: 'بله، در این آیتم نمونه، بلوز ارگانزا همراه با زیرسارافون و شلوار کمر بلند به‌صورت ست کامل تعریف شده است.',
      },
    ],
  },
  {
    id: 'lilorva-rose-lace-corset',
    title: 'پیراهن دخترانه کورسِتی حاشیه گیپور مدل اِما',
    englishModel: 'LILORVA Emma Corset Dress',
    brandName: 'LILORVA',
    categoryId: 'girls-dresses',
    categoryLabel: 'پیراهن دخترانه',
    image: laceCorsetDressImg,
    gallery: [laceCorsetDressImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'ترند فصل',
    bestSellerRank: 5,
    shortDescription:
      'پیراهن کوتاه دخترانه با بالاتنه کورسِتی ساتن، دامن چین‌دار و حاشیه دانتل کرم.',
    fullDescription:
      'پیراهن اِما یکی از مدل‌های محبوب دخترانه برای جشن تولد و مهمانی‌های دوستانه است. ترکیب ساتن رز پودری با توری کرم در لبه یقه و پایین دامن، حس لطیف و رمانتیکی به استایل می‌بخشد.',
    variants: [
      {
        id: 'emma-rose-xs',
        label: 'رز پودری و کرم · سایز XS',
        colorName: 'رز پودری',
        colorHex: '#c89490',
        optionGroupLabel: 'سایز',
        optionValue: 'XS (۳۴ تا ۳۶)',
        price: 3120000,
        originalPrice: 3580000,
        stock: 8,
        image: laceCorsetDressImg,
      },
      {
        id: 'emma-rose-s',
        label: 'رز پودری و کرم · سایز S',
        colorName: 'رز پودری',
        colorHex: '#c89490',
        optionGroupLabel: 'سایز',
        optionValue: 'S (۳۶ تا ۳۸)',
        price: 3120000,
        originalPrice: 3580000,
        stock: 10,
        image: laceCorsetDressImg,
      },
      {
        id: 'emma-cream-m',
        label: 'شامپاینی روشن · سایز M',
        colorName: 'شامپاینی روشن',
        colorHex: '#e2cfc0',
        optionGroupLabel: 'سایز',
        optionValue: 'M (۳۸ تا ۴۰)',
        price: 3250000,
        stock: 5,
        image: laceCorsetDressImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه', value: 'ساتن براق لطیف با خرج‌کار دانتل گیپور (نمونه)' },
      { label: 'ساختار بالاتنه', value: 'کورسِت نرم با خطوط فرم‌دهنده' },
      { label: 'مدل دامن', value: 'کلوش چین‌دار کوتاه' },
      { label: 'بسته‌شدن', value: 'زیپ مخفی پهلو' },
    ],
    faqs: [
      {
        question: 'این مدل بیشتر برای چه رده سنی و موقعیتی مناسب است؟',
        answer: 'برای دختران نوجوان و جوان در جشن‌های تولد، مهمانی‌های عصر و عکاسی فرمالیته گزینه‌ای بسیار جذاب است.',
      },
    ],
  },
  {
    id: 'lilorva-boucle-skirt-set',
    title: 'ست کت کوتاه بوکله و دامن مینی لیلوروا مدل سوفیا',
    englishModel: 'LILORVA Sofia Boucle Set',
    brandName: 'LILORVA',
    categoryId: 'chic-sets',
    categoryLabel: 'ست و بلوز شیک',
    image: boucleSetSvg,
    gallery: [boucleSetSvg],
    hasVariants: true,
    bestSellerRank: 6,
    shortDescription:
      'ست دو تکه کت کوتاه بافت بوکله با دکمه مرواریدی و دامن مینی کمر بلند.',
    fullDescription:
      'ست سوفیا الهام‌گرفته از استایل کلاسیک پاریسی است که می‌توان کت و دامن آن را هم به‌صورت ست کامل و هم به‌صورت جداگانه با سایر لباس‌های کمد ترکیب کرد.',
    variants: [
      {
        id: 'sofia-bone-s',
        label: 'کرم استخوانی · سایز S',
        colorName: 'کرم استخوانی',
        colorHex: '#ece3d8',
        optionGroupLabel: 'سایز',
        optionValue: 'S (۳۶ تا ۳۸)',
        price: 4480000,
        originalPrice: 4950000,
        stock: 5,
        image: boucleSetSvg,
      },
      {
        id: 'sofia-mocha-m',
        label: 'موکا روشن · سایز M',
        colorName: 'موکا روشن',
        colorHex: '#b39982',
        optionGroupLabel: 'سایز',
        optionValue: 'M (۳۸ تا ۴۰)',
        price: 4480000,
        stock: 4,
        image: boucleSetSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه', value: 'بافت بوکله ظریف آستردار (نمونه)' },
      { label: 'تعداد تکه', value: '۲ تکه (کت کوتاه + دامن مینی)' },
      { label: 'یراق و دکمه', value: 'دکمه‌های مرواریدی با قاب طلایی مات' },
    ],
    faqs: [
      {
        question: 'آیا کت و دامن قابلیت استفاده جداگانه دارند؟',
        answer: 'بله، کت کوتاه با شلوار جین روشن یا مشکی و دامن با شومیز ساده هم به‌خوبی ست می‌شود.',
      },
    ],
  },
  {
    id: 'lilorva-tulip-mini-skirt',
    title: 'دامن کوتاه ساتن برش لاله‌ای لیلوروا مدل آوا',
    englishModel: 'LILORVA Ava Satin Mini Skirt',
    brandName: 'LILORVA',
    categoryId: 'mini-skirts',
    categoryLabel: 'دامن کوتاه',
    image: satinSkirtSvg,
    gallery: [satinSkirtSvg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 7,
    shortDescription:
      'دامن کوتاه چپ‌وراستی با جلوه ساتن، کمرپهن فرم‌دهنده و چاک ظریف جلو.',
    fullDescription:
      'دامن آوا با طراحی لاله‌ای و درخشش ملایم ساتن، استایلی مدرن و شیک برای مهمانی‌های عصر و شب خلق می‌کند و به‌سادگی با تاپ کورسِتی یا بلوز حریر هماهنگ می‌شود.',
    variants: [
      {
        id: 'ava-champagne-s',
        label: 'شامپاینی · سایز S',
        colorName: 'شامپاینی',
        colorHex: '#d8c0a8',
        optionGroupLabel: 'سایز',
        optionValue: 'S (۳۶ تا ۳۸)',
        price: 1620000,
        originalPrice: 1890000,
        stock: 12,
        image: satinSkirtSvg,
      },
      {
        id: 'ava-black-m',
        label: 'مشکی مات · سایز M',
        colorName: 'مشکی مات',
        colorHex: '#25211e',
        optionGroupLabel: 'سایز',
        optionValue: 'M (۳۸ تا ۴۰)',
        price: 1620000,
        stock: 7,
        image: satinSkirtSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه', value: 'ساتن کرپ سنگین با ایستایی مناسب (نمونه)' },
      { label: 'مدل برش', value: 'لاله‌ای چپ‌وراست' },
      { label: 'ارتفاع فاق', value: 'کمر بلند فرم‌دهنده' },
    ],
    faqs: [],
  },
  {
    id: 'lilorva-babydoll-chiffon-dress',
    title: 'پیراهن دخترانه حریر آستین‌دار چین‌دار مدل نیلا',
    englishModel: 'LILORVA Nila Chiffon Dress',
    brandName: 'LILORVA',
    categoryId: 'girls-dresses',
    categoryLabel: 'پیراهن دخترانه',
    image: chiffonDressSvg,
    gallery: [chiffonDressSvg],
    hasVariants: true,
    bestSellerRank: 8,
    shortDescription:
      'پیراهن سبک حریر با آستین پفی ظریف، یقه دلبری و دامن دوطبقه چین‌دار.',
    fullDescription:
      'مدل نیلا با پارچه حریر خنک و آستر کامل، گزینه‌ای دلنشین برای مهمانی‌های عصر، تولدها و دورهمی‌های بهار و تابستان است.',
    variants: [
      {
        id: 'nila-blush-s',
        label: 'رز پودری · سایز S',
        colorName: 'رز پودری',
        colorHex: '#deb8b3',
        optionGroupLabel: 'سایز',
        optionValue: 'S (۳۶ تا ۳۸)',
        price: 2680000,
        stock: 9,
        image: chiffonDressSvg,
      },
      {
        id: 'nila-cream-m',
        label: 'نباتی · سایز M',
        colorName: 'نباتی',
        colorHex: '#f1e5d8',
        optionGroupLabel: 'سایز',
        optionValue: 'M (۳۸ تا ۴۰)',
        price: 2680000,
        stock: 6,
        image: chiffonDressSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه', value: 'حریر ژورژت لطیف با آستر نخی خنک (نمونه)' },
      { label: 'مدل آستین', value: 'کوتاه پفی کش‌دار' },
      { label: 'فرم دامن', value: 'چین‌دار دوطبقه بالای زانو' },
    ],
    faqs: [],
  },
  {
    id: 'lilorva-clutch-pearl-bag',
    title: 'کیف دستی مجلسی ساتن دسته مروارید مدل نُرا',
    englishModel: 'LILORVA Nora Satin Clutch',
    brandName: 'LILORVA',
    categoryId: 'accessories',
    categoryLabel: 'کیف و اکسسوری',
    image: pearlClutchSvg,
    gallery: [pearlClutchSvg],
    hasVariants: false,
    bestSellerRank: 9,
    shortDescription:
      'کیف دستی شامپاینی با دسته مرواریدی، قفل طلایی مات و بند زنجیری مخفی.',
    fullDescription:
      'کیف نُرا به‌طور اختصاصی برای تکمیل استایل لباس‌های مهمانی و پیراهن‌های شب طراحی شده و فضای کافی برای گوشی، رژ لب و وسایل ضروری مهمانی دارد.',
    variants: [
      {
        id: 'nora-pearl-std',
        label: 'شامپاینی صدفی · تک‌سایز',
        colorName: 'شامپاینی صدفی',
        colorHex: '#decbb8',
        optionGroupLabel: 'ابعاد',
        optionValue: '۲۲ × ۱۳ سانتی‌متر',
        price: 1450000,
        originalPrice: 1680000,
        stock: 15,
        image: pearlClutchSvg,
      },
    ],
    specs: [
      { label: 'رویه کیف', value: 'ساتن مات ابریشمی با آستر جیر نرم (نمونه)' },
      { label: 'دسته و بند', value: 'دسته مرواریدی + زنجیر شانه‌ای جداشونده' },
      { label: 'ابعاد تقریبی', value: '۲۲ × ۱۳ × ۵ سانتی‌متر' },
    ],
    faqs: [],
  },
  {
    id: 'lilorva-silk-bow-hairpin',
    title: 'ست گیره پاپیون ساتن و گوشواره مرواریدی مدل لونا',
    englishModel: 'LILORVA Luna Hair & Pearl Set',
    brandName: 'LILORVA',
    categoryId: 'accessories',
    categoryLabel: 'کیف و اکسسوری',
    image: bowAccessorySvg,
    gallery: [bowAccessorySvg],
    hasVariants: false,
    shortDescription:
      'گیره موی پاپیونی ساتن کرم به همراه یک جفت گوشواره آویز مروارید برای تکمیل استایل دخترانه.',
    fullDescription:
      'اکسسوری لونا جلوه‌ای ظریف و زنانه به شینیون باز یا نیمه‌بسته می‌دهد و در کنار پیراهن‌های کورسِتی و دامن‌های کوتاه لیلوروا هماهنگی دلنشینی ایجاد می‌کند.',
    variants: [
      {
        id: 'luna-cream-std',
        label: 'کرم شیری و طلایی · تک‌سایز',
        colorName: 'کرم شیری',
        colorHex: '#efe4d8',
        optionGroupLabel: 'محتویات ست',
        optionValue: 'گیره پاپیون + گوشواره مروارید',
        price: 780000,
        stock: 20,
        image: bowAccessorySvg,
      },
    ],
    specs: [
      { label: 'متریال پاپیون', value: 'ساتن دو لایه با گیره فلزی ضدلغزش (نمونه)' },
      { label: 'گوشواره', value: 'آویز مروارید پرورشی مصنوعی با پایه استیل رنگ ثابت' },
    ],
    faqs: [],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}
