import type { BilingualText, ScreenshotKey } from '../types/brandyar';

export interface ScreenshotAsset {
  key: ScreenshotKey;
  src: string;
  pathLabel: string;
  title: BilingualText;
  alt: BilingualText;
}

export const BRANDYAR_SCREENSHOTS: Record<ScreenshotKey, ScreenshotAsset> = {
  overview: {
    key: 'overview',
    src: '/assets/aistudio/Screenshot_2026-12-17_at_10.46.57_AM_57a58e48.png',
    pathLabel: 'my.brandyar.com / Overview',
    title: {
      fa: 'داشبورد مدیریتی و نمای کلی',
      en: 'Overview & Hybrid Golden Flow',
    },
    alt: {
      fa: 'نمای داشبورد مرکزی برندیار شامل درآمد تسویه‌شده، مطالبات، پروژه‌های فعال و کارهای مهم امروز',
      en: 'Brandyar workspace overview dashboard displaying Hybrid Golden Flow, settled revenue, accounts receivable, active projects, and daily priorities',
    },
  },
  pipeline: {
    key: 'pipeline',
    src: '/src/assets/images/crm_pipeline_en_1797493589794.jpg',
    pathLabel: 'my.brandyar.com / CRM / Pipeline',
    title: {
      fa: 'برد فروش (CRM) و پیگیری معاملات',
      en: 'CRM Pipeline & Forecast',
    },
    alt: {
      fa: 'نمای برد کانبان پیگیری فروش برندیار با پیش‌بینی درآمد، نرخ تبدیل و کارت‌های فرصت فروش',
      en: 'Brandyar CRM Pipeline Kanban board displaying open pipeline, probability-weighted forecast, win rate, and deal cards',
    },
  },
  inventory: {
    key: 'inventory',
    src: '/assets/aistudio/Screenshot_2026-12-17_at_11.13.17_AM_f24237c0.png',
    pathLabel: 'my.brandyar.com / Inventory / Catalog',
    title: {
      fa: 'کاتالوگ کالا، خدمات و انبارها',
      en: 'Inventory & Service Catalog',
    },
    alt: {
      fa: 'نمای کاتالوگ یکپارچه کالاها و خدمات در برندیار به همراه موجودی انبار و اتصال مستقیم به فروشگاه اینترنتی',
      en: 'Brandyar unified inventory catalog showing physical SKUs, service items, available stock across warehouses, and storefront publishing controls',
    },
  },
  projects: {
    key: 'projects',
    src: '/assets/aistudio/Screenshot_2026-12-17_at_10.50.02_AM_39163193.png',
    pathLabel: 'my.brandyar.com / Projects / Board',
    title: {
      fa: 'برد پروژه و تایمر ثبت زمان',
      en: 'Projects Board & Live Timer',
    },
    alt: {
      fa: 'نمای برد کانبان پروژه‌های برندیار همراه با زیرکارها، تایمر زنده ثبت زمان و ارزش کارکرد فاکتورنشده',
      en: 'Brandyar Projects Kanban board with task columns, live time tracking timer, unbilled value, and list/timeline/time views',
    },
  },
  finance: {
    key: 'finance',
    src: '/assets/aistudio/Screenshot_2026-12-17_at_11.13.02_AM_6b2e0ae6.png',
    pathLabel: 'my.brandyar.com / Finance / Invoices',
    title: {
      fa: 'مالی، فاکتورها و حسابداری دوبل',
      en: 'Finance, Invoices & Double-Entry',
    },
    alt: {
      fa: 'نمای بخش مالی برندیار با ۱۲ بخش شامل فاکتورها، خزانه‌داری، چک صیادی، مالیات، پیش‌فاکتور و دفتر کل',
      en: 'Brandyar Finance Invoices view displaying recognized revenue, net profit, operating cash, payment links, credit notes, and 12 accounting tools',
    },
  },
};
