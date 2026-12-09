export type CategoryId =
  | 'all'
  | 'party-dresses'
  | 'girls-dresses'
  | 'mini-skirts'
  | 'chic-sets'
  | 'accessories';

export interface CategoryItem {
  id: CategoryId;
  title: string;
  shortTitle: string;
  description: string;
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'all',
    title: 'همه مدل‌ها',
    shortTitle: 'همه',
    description: 'نمایش تمامی لباس‌های مهمانی، پیراهن‌ها، دامن‌ها و ست‌های منتخب لیلوروا',
  },
  {
    id: 'party-dresses',
    title: 'لباس مهمانی',
    shortTitle: 'مهمانی',
    description: 'پیراهن‌های مجلسی ساتن، مخمل و مدل‌های شیک شب برای دورهمی‌های خاص',
  },
  {
    id: 'girls-dresses',
    title: 'پیراهن دخترانه',
    shortTitle: 'پیراهن',
    description: 'پیراهن‌های کورسِتی، حریر و مدل‌های ترند و جوان‌پسند',
  },
  {
    id: 'mini-skirts',
    title: 'دامن کوتاه',
    shortTitle: 'دامن',
    description: 'دامن‌های پلیسه، لاله‌ای و ساتن مناسب استایل‌های مدرن دخترانه',
  },
  {
    id: 'chic-sets',
    title: 'ست و بلوز شیک',
    shortTitle: 'ست و بلوز',
    description: 'ست‌های کت و دامن بوکله، شومیزهای ارگانزا و بلوزهای مجلسی',
  },
  {
    id: 'accessories',
    title: 'کیف و اکسسوری',
    shortTitle: 'اکسسوری',
    description: 'کیف‌های دستی مرواریدی و اکسسوری‌های تکمیل‌کننده استایل مهمانی',
  },
];
