import type { RouteId, SupportedLocale } from '../i18n/config';

export type ToolRouteId =
  | 'tools'
  | 'tool-commission'
  | 'tool-invoice-vat'
  | 'tool-stack-savings';

export interface ToolFaqItem {
  question: string;
  answer: string;
}

export interface ToolCardSummary {
  routeId: Exclude<ToolRouteId, 'tools'>;
  kicker: string;
  title: string;
  description: string;
  highlights: string[];
  cta: string;
}

export interface ToolPageCopy {
  kicker: string;
  h1: string;
  lead: string;
  relatedModuleRoute: RouteId;
  relatedModuleLabel: string;
  relatedFreeRoute: RouteId;
  relatedFreeLabel: string;
  ctaHeading: string;
  ctaBody: string;
  faqs: ToolFaqItem[];
}

export function getToolsHubCards(locale: SupportedLocale): ToolCardSummary[] {
  if (locale === 'fa') {
    return [
      {
        routeId: 'tool-commission',
        kicker: 'تیم فروش و منابع انسانی',
        title: 'محاسبه‌گر آنلاین پورسانت پلکانی فروش',
        description:
          'پورسانت کارشناسان فروش را با سه روش نرخ ثابت، پلکانی تصاعدی و کل فروش به همراه حقوق پایه و مساعده دقیق محاسبه کنید.',
        highlights: [
          'پشتیبانی از ۳ مدل پورسانت واقعی در شرکت‌های فروش',
          'امکان ویرایش پله‌ها، درصدها و کسر مساعده',
          'نمایش جزئیات هر پله و پیش‌نمایش فیش حقوقی',
        ],
        cta: 'شروع محاسبه پورسانت',
      },
      {
        routeId: 'tool-invoice-vat',
        kicker: 'حسابداری و فاکتور رسمی',
        title: 'محاسبه‌گر مالیات ارزش‌افزوده، فاکتور و حاشیه سود',
        description:
          'ارزش‌افزوده ۱۰ درصد، تخفیف ردیفی، محاسبه معکوس از مبلغ نهایی و حاشیه سود واقعی هر فاکتور چندقلمی را فوری به دست بیاورید.',
        highlights: [
          'حالت مستقیم (افزودن ارزش‌افزوده) و معکوس (استخراج از جمع کل)',
          'محاسبه هم‌زمان چند قلم کالا با بهای تمام‌شده و سود ناخالص',
          'آماده کپی سریع برای ارسال پیش‌فاکتور یا چاپ تمیز',
        ],
        cta: 'باز کردن ماشین‌حساب فاکتور',
      },
      {
        routeId: 'tool-stack-savings',
        kicker: 'مدیریت هزینه و تصمیم‌گیری',
        title: 'محاسبه‌گر صرفه‌جویی جایگزینی نرم‌افزارهای پراکنده',
        description:
          'ببینید پرداخت اشتراک‌های جداگانه برای CRM، حسابداری، انبارداری و سایت فروشگاهی چقدر در سال هزینه و وقت از تیمتان می‌گیرد.',
        highlights: [
          'مقایسه زنده با تعرفه شفاف برندیار بر اساس تعداد کاربران',
          'پیشنهاد خودکار رایگان (۱ کاربر) یا پرو آفلاین و کلود',
          'محاسبه ساعات دوباره‌کاری صرفه‌جویی‌شده در طول سال',
        ],
        cta: 'محاسبه صرفه‌جویی سالانه',
      },
    ];
  }

  return [
    {
      routeId: 'tool-commission',
      kicker: 'Sales Teams & HR Payroll',
      title: 'Free Tiered Sales Commission Calculator',
      description:
        'Model Flat, Marginal (progressive), and Non-Marginal (cliff) commission tiers alongside base salary and salary advances with a live payslip breakdown.',
      highlights: [
        'Compare Flat, Marginal, and Non-Marginal commission models side by side',
        'Customize sales brackets, percentages, base salary, and deductions',
        'Instant effective commission rate and itemized payslip preview',
      ],
      cta: 'Open Commission Calculator',
    },
    {
      routeId: 'tool-invoice-vat',
      kicker: 'Accounting & Multi-Currency Billing',
      title: 'Free VAT, Margin & Multi-Currency Invoice Calculator',
      description:
        'Calculate forward or reverse VAT (EU, UK, KSA 15%, UAE 5%, Reverse Charge 0%), line-item discounts, and true gross profit margin in seconds.',
      highlights: [
        'Switch between USD, EUR, GBP, AED, and SAR with regional VAT presets',
        'Forward tax addition or reverse VAT extraction from gross totals',
        'Multi-line invoice builder with unit cost, gross margin, and quick copy',
      ],
      cta: 'Open Invoice & VAT Calculator',
    },
    {
      routeId: 'tool-stack-savings',
      kicker: 'Operations & Cost Planning',
      title: 'SaaS Stack Consolidation & Savings Calculator',
      description:
        'Calculate how much your team spends every year across separate CRM, accounting, inventory, storefront, and project subscriptions compared to Brandyar.',
      highlights: [
        'Toggle the disconnected subscriptions your team currently pays for',
        'Live comparison with Brandyar Free, Pro (Offline, 10–25), and Cloud (10–500)',
        'Estimates annual cash savings plus manual reconciliation hours saved',
      ],
      cta: 'Calculate Annual Savings',
    },
  ];
}

export function getToolPageCopy(
  routeId: ToolRouteId,
  locale: SupportedLocale,
): ToolPageCopy {
  const isFa = locale === 'fa';

  if (routeId === 'tools') {
    return isFa
      ? {
          kicker: 'ابزارهای رایگان و بدون نیاز به ثبت‌نام',
          h1: 'ابزارهای آنلاین رایگان برای مدیریت فروش، فاکتور و هزینه نرم‌افزار.',
          lead: 'بدون ساخت حساب کاربری و بدون تبلیغات مزاحم، پورسانت پلکانی تیم فروش، مالیات ارزش‌افزوده و حاشیه سود فاکتور و صرفه‌جویی جایگزینی نرم‌افزارهای پراکنده را دقیق محاسبه کنید.',
          relatedModuleRoute: 'product-modules',
          relatedModuleLabel: 'مشاهده فهرست تمام امکانات برندیار',
          relatedFreeRoute: 'free',
          relatedFreeLabel: 'نسخه رایگان همیشگی (۱ کاربر آفلاین)',
          ctaHeading: 'همین محاسبات را به‌صورت خودکار در کسب‌وکارتان اجرا کنید.',
          ctaBody:
            'در برندیار پورسانت فروشندگان، مالیات ارزش‌افزوده، کسر انبار و اسناد حسابداری دوبل خودکار با هر فاکتور ثبت می‌شوند. رایگان و آفلاین شروع کنید و با رشد تیم به پرو آفلاین یا کلود ارتقا دهید.',
          faqs: [
            {
              question: 'آیا استفاده از این ابزارهای آنلاین واقعاً رایگان و بدون ثبت‌نام است؟',
              answer:
                'بله. تمام ماشین‌حساب‌های آنلاین برندیار مستقیماً در مرورگر شما اجرا می‌شوند، هیچ اطلاعاتی ذخیره یا ارسال نمی‌کنند و بدون نیاز به وارد کردن شماره یا ایمیل قابل استفاده هستند.',
            },
            {
              question: 'آیا همین منطق محاسبه پورسانت و مالیات داخل خود نرم‌افزار برندیار هم وجود دارد؟',
              answer:
                'بله. محاسبه پورسانت ساده، پلکانی تصاعدی و کل فروش و همچنین محاسبه دقیق ارزش‌افزوده، تخفیف و سود ناخالص دقیقاً مطابق منطق واقعی بخش‌های منابع انسانی، فروش و مالی برندیار ساخته شده‌اند.',
            },
            {
              question: 'تفاوت این ابزارها با نسخه رایگان دسکتاپ برندیار چیست؟',
              answer:
                'این ابزارهای تحت وب برای محاسبه سریع و لحظه‌ای هستند. اگر می‌خواهید فاکتورها، مشتریان، انبار و فیش حقوقی تیم را به‌صورت دائمی و آفلاین ثبت و نگهداری کنید، می‌توانید نسخه رایگان (۱ کاربر آفلاین) را دانلود کنید یا برای تیم‌های ۱۰ تا ۲۵ نفره لایسنس پرو آفلاین (ماهانه یا سالانه) بگیرید.',
            },
          ],
        }
      : {
          kicker: 'Free Business Utilities, Zero Signup Required',
          h1: 'Free online calculators for commissions, VAT invoices, and SaaS savings.',
          lead: 'Run instant calculations straight in your browser with no account wall: model tiered sales commissions, check VAT and gross margin across currencies, and estimate your SaaS stack savings.',
          relatedModuleRoute: 'product-modules',
          relatedModuleLabel: 'Explore all 14 connected Brandyar features',
          relatedFreeRoute: 'free',
          relatedFreeLabel: 'Free offline forever (1 seat on Desktop)',
          ctaHeading: 'Automate these calculations inside your live workspace.',
          ctaBody:
            'Brandyar runs tiered commission payroll, multi-currency VAT invoicing, stock deduction, and balanced double-entry accounting automatically on every order. Start offline for free today, or scale to Pro (Offline) and Cloud.',
          faqs: [
            {
              question: 'Are these online calculators completely free with no signup?',
              answer:
                'Yes. Every Brandyar utility runs locally in your browser with zero login wall, zero tracking of your financial figures, and unlimited calculations.',
            },
            {
              question: 'Do these calculators match Brandyar’s built-in software logic?',
              answer:
                'Yes. The Flat, Marginal, and Non-Marginal commission engines, regional VAT rules, and seat pricing formula mirror the exact calculations built into Brandyar.',
            },
            {
              question: 'Can I save my invoices and commission runs permanently for free?',
              answer:
                'Yes. Download Brandyar Free for Windows, macOS, or Linux to store unlimited customers, invoices, inventory movements, and payroll runs 100% offline forever for 1 user. Teams can upgrade to Pro (Offline, 10–25 seats, monthly or annual) or Cloud (10–500 seats).',
            },
          ],
        };
  }

  if (routeId === 'tool-commission') {
    return isFa
      ? {
          kicker: 'ابزار رایگان فروش و منابع انسانی',
          h1: 'محاسبه‌گر آنلاین پورسانت پلکانی فروش و حقوق کارشناسان.',
          lead: 'فروش ماهانه، حقوق پایه، مساعده و پله‌های پورسانت را وارد کنید تا مبلغ دقیق پورسانت به هر سه روش «نرخ ثابت»، «پلکانی تصاعدی» و «کل فروش» به همراه جدول تفکیک پله‌ها محاسبه شود.',
          relatedModuleRoute: 'module-hr-payroll',
          relatedModuleLabel: 'آشنایی با امکانات حقوق و پورسانت خودکار برندیار',
          relatedFreeRoute: 'free-crm',
          relatedFreeLabel: 'شروع با CRM رایگان و آفلاین برندیار',
          ctaHeading: 'دیگر پایان هر ماه پورسانت فروشندگان را در اکسل حساب نکنید.',
          ctaBody:
            'در برندیار، سفارش‌های تأییدشده هر کارشناس فروش مستقیم به بخش منابع انسانی وصل می‌شوند و فیش حقوقی چاپی با تفکیک پله‌های پورسانت و کسر مساعده خودکار ساخته می‌شود.',
          faqs: [
            {
              question: 'تفاوت پورسانت پلکانی تصاعدی (Marginal) با کل فروش (Non-Marginal) چیست؟',
              answer:
                'در روش پلکانی تصاعدی، فقط مازاد فروش در هر پله با درصد بالاتر محاسبه می‌شود (شبیه پلکان مالیاتی). اما در روش کل فروش، به محض اینکه فروشنده به سقف پله بالاتر برسد، کل فروش ماهانه او با درصد پله جدید ضرب می‌شود.',
            },
            {
              question: 'آیا می‌توانم هم حقوق پایه و هم پورسانت پلکانی را با هم محاسبه کنم؟',
              answer:
                'بله. می‌توانید حالت «حقوق ثابت + پورسانت» یا «فقط پورسانت» را انتخاب کنید و حتی مبلغ مساعده یا کسورات ماهانه را وارد نمایید تا خالص پرداختی دقیق نمایش داده شود.',
            },
            {
              question: 'آیا در نرم‌افزار برندیار این محاسبه به شکل خودکار انجام می‌شود؟',
              answer:
                'بله. در برندیار با محدوده مشاهده داده ۳ سطحی (فقط خودش، دپارتمان خودش، کل سازمان) دسترسی کارشناسان و مدیران تفکیک می‌شود و در پایان ماه، سیستم به‌صورت خودکار فروش‌های قطعی هر کارشناس را از CRM می‌خواند و فیش حقوقی کامل را صادر می‌کند.',
            },
            {
              question: 'آیا امکان اضافه یا کم کردن پله‌های فروش در این ابزار هست؟',
              answer:
                'بله. می‌توانید سقف فروش و درصد هر پله را دلخواه ویرایش کنید یا پله جدید اضافه و حذف نمایید تا دقیقاً با آیین‌نامه فروش شرکت شما منطبق شود.',
            },
          ],
        }
      : {
          kicker: 'Free Sales & Payroll Utility',
          h1: 'Free Tiered Sales Commission Calculator (Flat, Marginal & Non-Marginal).',
          lead: 'Compare Flat Rate, Marginal (progressive), and Non-Marginal (cliff) commission structures with editable brackets, base salary, and salary advances. See the exact tier breakdown and net payslip instantly.',
          relatedModuleRoute: 'module-hr-payroll',
          relatedModuleLabel: 'Explore Brandyar Automated Commission Payroll',
          relatedFreeRoute: 'free-crm',
          relatedFreeLabel: 'Start with Brandyar Free Offline CRM',
          ctaHeading: 'Stop reconciling rep commissions manually in spreadsheets.',
          ctaBody:
            'Brandyar pulls confirmed sales directly from your CRM into Flat, Marginal, or Non-Marginal payroll rules, deducts salary advances, and prints itemized monthly payslips automatically.',
          faqs: [
            {
              question: 'What is the difference between Marginal and Non-Marginal tiered commission?',
              answer:
                'With Marginal (progressive) tiers, only the revenue inside each bracket earns that bracket’s higher rate. With Non-Marginal (cliff) tiers, once a rep crosses a threshold, their entire sales total is multiplied by the higher tier rate.',
            },
            {
              question: 'Can I model both Pure Commission and Base Salary + Commission?',
              answer:
                'Yes. Toggle between Base + Commission and Pure Commission, customize as many tiers as needed, and include optional salary advances to preview exact net payout.',
            },
            {
              question: 'Does Brandyar automate tiered commissions directly from CRM orders?',
              answer:
                'Yes. Brandyar connects CRM orders, sales rep ownership, and HR Payroll natively, eliminating spreadsheet exports and calculation disputes at month-end.',
            },
            {
              question: 'Is my compensation data sent to any server when using this tool?',
              answer:
                'No. Everything computes locally inside your browser and nothing is stored or transmitted.',
            },
          ],
        };
  }

  if (routeId === 'tool-invoice-vat') {
    return isFa
      ? {
          kicker: 'ابزار رایگان حسابداری و فروش',
          h1: 'محاسبه‌گر آنلاین مالیات ارزش‌افزوده، فاکتور رسمی و حاشیه سود.',
          lead: 'ارزش‌افزوده ۱۰ درصد (یا هر نرخ دلخواه)، تخفیف، استخراج معکوس مالیات از مبلغ نهایی و سود ناخالص فاکتورهای چندقلمی را بدون خطای گرد کردن محاسبه کنید.',
          relatedModuleRoute: 'module-checks-moadian',
          relatedModuleLabel: 'آشنایی با صدور فاکتور، چک صیادی و سامانه مؤدیان برندیار',
          relatedFreeRoute: 'free-accounting',
          relatedFreeLabel: 'دانلود نرم‌افزار حسابداری دوبل رایگان برندیار',
          ctaHeading: 'فاکتور رسمی، کسر انبار و سند حسابداری دوبل را با یک کلیک ثبت کنید.',
          ctaBody:
            'در برندیار هر فاکتور به‌صورت خودکار ارزش‌افزوده را محاسبه می‌کند، موجودی انبار را کم می‌کند، شناسه ۲۲ کاراکتری سامانه مؤدیان را آماده می‌سازد و سند تراز دوبل می‌زند.',
          faqs: [
            {
              question: 'محاسبه معکوس ارزش‌افزوده (استخراج مالیات از مبلغ کل) چطور کار می‌کند؟',
              answer:
                'وقتی قیمت نهایی به مشتری را شامل مالیات توافق کرده‌اید (مثلاً ۱۱ میلیون تومان با ۱۰ درصد ارزش‌افزوده)، حالت معکوس مبلغ کل را بر ۱.۱۰ تقسیم می‌کند تا مبلغ پایه خالص (۱۰ میلیون) و سهم دقیق ارزش‌افزوده (۱ میلیون) جدا شود.',
            },
            {
              question: 'نرخ مالیات بر ارزش‌افزوده در این ابزار قابل تغییر است؟',
              answer:
                'بله. پیش‌فرض ابزار روی نرخ رسمی ۱۰ درصد تنظیم شده است، اما می‌توانید با یک کلیک نرخ ۰ درصد (کالاهای معاف)، ۹ درصد یا هر درصد دلخواه را وارد کنید.',
            },
            {
              question: 'تفاوت حاشیه سود (Margin) و درصد افزایش قیمت (Markup) چیست؟',
              answer:
                'حاشیه سود نسبت سود خالص به قیمت فروش است، اما درصد افزایش قیمت نسبت سود به بهای تمام‌شده خرید است. این ماشین‌حساب هر دو عدد را برای کل فاکتور به شما نشان می‌دهد.',
            },
            {
              question: 'چطور می‌توانم فاکتورهای رسمی را با تقویم شمسی و نگهداری سوابق صادر کنم؟',
              answer:
                'نسخه رایگان برندیار برای ۱ کاربر آفلاین برای همیشه رایگان است و صدور نامحدود فاکتور با تقویم شمسی، دفتر چک صیادی و ۱۲ بخش حسابداری دوبل را در اختیار شما می‌گذارد. برای کار تیمی روی شبکه دفتر می‌توانید لایسنس پرو آفلاین (ماهانه یا سالانه) تهیه کنید.',
            },
          ],
        }
      : {
          kicker: 'Free Accounting & Billing Utility',
          h1: 'Free VAT, Profit Margin & Multi-Currency Invoice Calculator.',
          lead: 'Build multi-line invoices in USD, EUR, GBP, AED, or SAR with one-click regional tax presets (EU VAT, Reverse Charge 0%, KSA 15%, UAE 5%), forward or reverse VAT extraction, and live gross profit margin.',
          relatedModuleRoute: 'module-global-invoicing',
          relatedModuleLabel: 'Explore PEPPOL UBL XML, ZATCA QR & Global Invoicing',
          relatedFreeRoute: 'free-accounting',
          relatedFreeLabel: 'Download Brandyar Free Double-Entry Accounting',
          ctaHeading: 'Turn every invoice into balanced books and faster online settlement.',
          ctaBody:
            'Brandyar generates PEPPOL BIS 3.0 UBL XML, ZATCA TLV QR codes, and Stripe/PayPal payment links while automatically updating inventory and your General Ledger.',
          faqs: [
            {
              question: 'How does Reverse VAT calculation work?',
              answer:
                'When you quote a tax-inclusive gross total (for example €1,200 including 20% VAT), Reverse mode divides by 1.20 to extract the exact net revenue (€1,000) and VAT portion (€200) cleanly.',
            },
            {
              question: 'Does this tool calculate both Gross Margin and Markup?',
              answer:
                'Yes. Enter your unit cost alongside each line item’s selling price to see total gross profit, Gross Margin % (profit divided by revenue), and Markup % (profit divided by cost).',
            },
            {
              question: 'Which regional VAT presets are included?',
              answer:
                'You can pick one-click presets for EU Reverse Charge (0%), UAE VAT (5%), US Sales Tax (8.25%), KSA ZATCA VAT (15%), Germany VAT (19%), and UK/EU Standard VAT (20%), or enter any custom rate.',
            },
            {
              question: 'Can Brandyar issue real compliant e-invoices automatically?',
              answer:
                'Yes. Brandyar creates branded PDF invoices, PEPPOL BIS 3.0 UBL 2.1 XML files, Saudi ZATCA TLV QR codes, and online Stripe/PayPal payment links directly linked to double-entry accounting.',
            },
          ],
        };
  }

  return isFa
    ? {
        kicker: 'ابزار رایگان مدیریت هزینه کسب‌وکار',
        h1: 'محاسبه‌گر صرفه‌جویی جایگزینی نرم‌افزارهای پراکنده با برندیار.',
        lead: 'نرم‌افزارهایی که الان جداگانه برای آن‌ها اشتراک می‌دهید را تیک بزنید و تعداد اعضای تیم را انتخاب کنید تا هزینه واقعی ماهانه، سالانه و زمان هدررفته برای دوباره‌کاری در برابر برندیار محاسبه شود.',
        relatedModuleRoute: 'compare-all-in-one',
        relatedModuleLabel: 'مقایسه کامل سیستم یکپارچه در برابر نرم‌افزارهای جدا',
        relatedFreeRoute: 'pricing',
        relatedFreeLabel: 'مشاهده تعرفه شفاف و ۳۰ روز تست رایگان ابری',
        ctaHeading: 'یک نرم‌افزار منظم به جای ۵ اشتراک و ۱۰ فایل اکسل.',
        ctaBody:
          'رایگان و آفلاین را همین امروز روی دسکتاپ شروع کنید؛ و با رشد تیم، روی شبکه دفتر (پرو آفلاین، ۱۰ تا ۲۵ کاربر) یا کلود (۱۰ تا ۵۰۰ کاربر با ۳۰ روز تست رایگان) مقیاس‌پذیر شوید.',
        faqs: [
          {
            question: 'چطور هزینه برندیار در این محاسبه‌گر به دست می‌آید؟',
            answer:
              'برای ۱ کاربر آفلاین (رایگان) هزینه دقیقاً صفر تومان است. برای تیم‌های ۱۰ تا ۲۵ نفره روی شبکه داخلی دفتر، تعرفه پرو آفلاین (ماهانه یا سالانه) محاسبه می‌شود و برای کلود (۱۰ تا ۵۰۰ کاربر) تعرفه شفاف «پلن پایه + کاربر اضافه» (همراه با ۲ ماه رایگان در خرید سالانه) نمایش داده می‌شود. برای استقرار اختصاصی (Self-Hosted)، قیمت‌گذاری توافقی است و با تماس با ما پیشنهاد اختصاصی دریافت می‌کنید.',
          },
          {
            question: 'منظور از ساعات دوباره‌کاری صرفه‌جویی‌شده چیست؟',
            answer:
              'وقتی CRM، انبار، حسابداری و سایت فروشگاهی جدا هستند، تیم شما هر هفته ساعت‌ها وقت صرف کپی کردن فاکتورها، چک کردن موجودی، رفع مغایرت اکسل و محاسبه دستی پورسانت می‌کند. در سیستم یکپارچه این مراحل خودکار انجام می‌شوند.',
          },
          {
            question: 'اگر نخواهم همه امکانات هم‌زمان در منو شلوغ باشند چه؟',
            answer:
              'در برندیار هر بخشی را که نیاز ندارید می‌توانید با یک کلیک خاموش کنید تا فقط امکانات ضروری در منوی تیمتان دیده شوند و هر زمان خواستید بدون هزینه اضافه روشنشان کنید.',
          },
        ],
      }
    : {
        kicker: 'Free SaaS Consolidation Utility',
        h1: 'SaaS Stack Consolidation & Annual Savings Calculator.',
        lead: 'Select the disconnected apps your business currently pays for and set your team size to compare total annual subscription spend and manual reconciliation hours against Brandyar.',
        relatedModuleRoute: 'compare-spreadsheets',
        relatedModuleLabel: 'See how Brandyar replaces disconnected tools',
        relatedFreeRoute: 'pricing',
        relatedFreeLabel: 'Inspect Brandyar transparent seat pricing',
        ctaHeading: 'Replace five disconnected subscriptions with one calm platform.',
        ctaBody:
          'Start offline for free today at $0 on Free, scale to Office LAN (Pro Offline, 10–25 seats monthly or annual) or Cloud (10–500 seats, 30-day free trial) with transparent per-seat billing.',
        faqs: [
          {
            question: 'How is Brandyar’s cost calculated in this comparison?',
            answer:
              'When you work solo offline (1 seat on Free), Brandyar costs $0 forever. For 10–25 seat Office LAN teams, Pro (Offline) monthly or annual pricing is used. For Cloud (10–500 seats), this calculator applies Brandyar’s Base + Extra Seat formula including 2 months free on annual billing. For Self-Hosted Enterprise deployments, pricing is custom—contact us for a tailored proposal.',
          },
          {
            question: 'Why does the calculator include manual reconciliation hours?',
            answer:
              'Paying separate bills is only half the cost of fragmented tools. Teams also lose hours every week re-entering CRM deals into accounting, fixing broken store inventory sync, and manually calculating sales commissions.',
          },
          {
            question: 'Do we have to turn on all 14 features right away?',
            answer:
              'No. Brandyar lets you toggle any feature section on or off anytime without extra per-app fees, so your workspace stays clean as your company grows.',
          },
        ],
      };
}
