
import { Victim } from './types';

// ==========================================
// CONFIGURATION
// ==========================================
// 1. Upload your Excel to Google Sheets
// 2. File -> Share -> Publish to web
// 3. Select "Comma-separated values (.csv)"
// 4. Paste the link below:
export const GOOGLE_SHEET_URL = 'https://docs.google.com/spreadsheets/d/1VV3sQzugN7eYBwincZ7YvdH50jnF7ATenX5n6QQe1Zg/export?format=csv'; 

// ==========================================
// PARSING LOGIC
// ==========================================
export const parseCSV = (csvText: string): Victim[] => {
  const victims: Victim[] = [];
  // Handle both Windows (\r\n) and Unix (\n) line endings
  const lines = csvText.split(/\r?\n/);
  
  // Skip header row (index 0) and start from 1
  for (let i = 1; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line) continue;
    
    // Robust regex to split by comma ONLY if not inside quotes
    // Matches: "quoted, text" OR unquoted-text
    const matches = line.match(/(".*?"|[^",\s]+)(?=\s*,|\s*$)/g);
    
    if (!matches || matches.length < 2) continue;

    // Clean up quotes from the extracted values
    const cols = matches.map(c => c.replace(/^"|"$/g, '').trim());
    
    // Mapping: 0:NameFa, 1:NameEn, 2:Father, 3:ID, 4:Date, 5:City
    victims.push({
      id: `real-${i}`,
      nameFa: cols[0] || 'ناشناس',
      name: cols[1] || 'Unknown',
      fatherName: cols[2] && cols[2] !== '-' ? cols[2] : null,
      nationalId: cols[3] && cols[3] !== '-' ? cols[3] : null,
      date: cols[4] || undefined,
      city: cols[5] || undefined
    });
  }
  return victims;
};

// ==========================================
// MOCK DATA GENERATOR (Fallback)
// ==========================================
const FIRST_NAMES = [
  "محمد", "علی", "حسین", "رضا", "مهدی", "حسن", "سعید", "مجید", "مرتضی", "جواد", 
  "ابوالفضل", "امیر", "میثم", "مصطفی", "هادی", "وحید", "احسان", "سجاد", "محسن", 
  "بهزاد", "آرش", "میلاد", "یاسر", "نیلوفر", "مریم", "معصومه", "سیما", "زهرا",
  "نیکا", "سارینا", "حدیث", "مهسا", "کیان", "سپهر", "آیلار", "مبینا", "عسل"
];

const LAST_NAMES = [
  "محمدی", "حسینی", "رضایی", "کریمی", "موسوی", "جعفری", "صادقی", "رحیمی", "طاهری", 
  "عباسی", "یزدانی", "اکبری", "کاظمی", "نجفی", "حیدری", "قاسمی", "رنجبر", "زارع", 
  "سلیمانی", "فراهانی", "گودرزی", "تیموری", "شریفی", "نعیمی", "باقری", "مهرابی",
  "امینی", "شاکرمی", "اسماعیل‌زاده", "نجاتی"
];

const FATHERS = [
  "غلامرضا", "حسین", "علی", "محمد", "حسن", "اکبر", "محمود", "احمد", "جعفر", 
  "مجید", "مرتضی", "جواد", "مهدی", "ابراهیم", "یوسف", "یعقوب", "اسماعیل", "قاسم"
];

const generateNationalId = () => {
  let id = "";
  for(let i=0; i<10; i++) {
    id += Math.floor(Math.random() * 10);
  }
  return id;
};

export const generateVictims = (count: number): Victim[] => {
  const victims: Victim[] = [];
  for (let i = 0; i < count; i++) {
    const isUnknown = Math.random() < 0.05; 
    const missingFather = Math.random() < 0.20; 
    const missingId = Math.random() < 0.30; 

    let fName, lName, nameFa, nameEn;

    if (isUnknown) {
        fName = "ناشناس";
        lName = "";
        nameFa = "ناشناس";
        nameEn = "Unknown";
    } else {
        fName = FIRST_NAMES[Math.floor(Math.random() * FIRST_NAMES.length)];
        lName = LAST_NAMES[Math.floor(Math.random() * LAST_NAMES.length)];
        nameFa = `${fName} ${lName}`;
        nameEn = `Victim ${i+1}`; 
    }
    
    const father = (!isUnknown && !missingFather) ? FATHERS[Math.floor(Math.random() * FATHERS.length)] : null;
    const nid = (!isUnknown && !missingId) ? generateNationalId() : null;
    
    victims.push({
      id: `v-${i}`,
      name: nameEn, 
      nameFa: nameFa,
      fatherName: father,
      nationalId: nid,
    });
  }
  return victims;
};

export const MOCK_DATA = generateVictims(3000);

export const TRANSLATIONS = {
  fa: {
    title: 'خونین‌دِی', 
    subtitle: 'BLOODY DEY',
    enter: 'ورود به یادمان',
    loading: 'در حال فراخوانی نام‌ها...',
    introText: 'هر کلیک، یک نام.\nهر نام، یک زندگی.',
    wallTitle: 'دیوار نام‌ها',
    wallSubtitle: (count: string) => `بیش از ${count} نام ثبت شده`,
    searchPlaceholder: 'جستجو نام، نام پدر یا کد ملی...',
    notFound: 'نامی یافت نشد.',
    moreNames: (count: number) => `... و ${count} نام دیگر`,
    lightCandle: 'روشن کردن شمع',
    candleLit: 'شمع شما روشن شد',
    fatherLabel: 'فرزند:',
    nidLabel: 'کد ملی:',
    
    // Stats Translations
    statsTitle: 'بحران راستی‌آزمایی',
    statsDesc: 'تحلیل داده‌های موجود نشان‌دهنده شکافی عمیق میان "ادعاهای آماری" و "اسناد منتشر شده" است. هرچه عدد ادعا شده بزرگتر می‌شود، اسناد و لیست‌های پشتیبان آن کمتر می‌شوند.',
    statsNote: 'در این سایت از آمار رسمی دولت استفاده شده است.',
    statsComparison: 'ادعا در برابر سند',
    statsCompDesc: 'مقایسه تعداد کشته‌شدگان اعلام شده توسط منابع مختلف با تعداد اسامی واقعی منتشر شده (لیست).',
    
    statsTableTitle: 'تحلیل اعتبار منابع',
    colSource: 'نام منبع',
    colClaim: 'تعداد اعلام شده',
    colList: 'لیست منتشر شده',
    colStatus: 'وضعیت انتشار',
    colDesc: 'توضیحات و سطح اعتبار',
    
    statusVerified: 'دارد (ناقص)',
    statusFull: 'دارد (رسمی)',
    statusNone: 'خیر (ندارد)',
    
    sourceData: [
        { 
            id: 'ihrngo', 
            name: 'سازمان حقوق بشر ایران (IHRNGO)', 
            claimStr: 'بیش از ۲,۰۰۰', 
            claimVal: 2000, 
            listVal: 192, 
            hasList: true, 
            desc: 'لیست ۱۹۲ نفره شامل نام و تاریخ جان‌باختن است. علت پایین بودن عدد لیست، قطع اینترنت و پروسه سخت‌گیرانه تایید است.' 
        },
        { 
            id: 'hrana', 
            name: 'هرانا (HRANA)', 
            claimStr: 'نامشخص', 
            claimVal: 0, 
            listVal: 116, 
            hasList: true, 
            desc: 'تا ۲۰ دی‌ماه لیست ۱۱۶ نفره را تایید کرد. تاکید دارد که آمار واقعی بسیار بالاتر است اما فعلاً فقط موارد احراز هویت شده را لیست کرده.' 
        },
        { 
            id: 'gov', 
            name: 'دولت (جهت مقایسه)', 
            claimStr: '۳,۱۱۷', 
            claimVal: 3117, 
            listVal: 3039, 
            hasList: true, 
            desc: 'لیست در سامانه «همدرد» منتشر شده اما بسیاری از خانواده‌ها و فعالان معتقدند اسامی زیادی در آن نیست.' 
        },
        { 
            id: 'iranint', 
            name: 'ایران اینترنشنال', 
            claimStr: '۳۶,۵۰۰', 
            claimVal: 36500, 
            listVal: 0, 
            hasList: false, 
            desc: 'این آمار بر اساس «منابع خود» اعلام شده اما هیچ لیست عمومی برای این ۳۶ هزار نفر ارائه نشده است.' 
        },
        { 
            id: 'guardian', 
            name: 'روزنامه گاردین', 
            claimStr: 'بیش از ۳۰,۰۰۰', 
            claimVal: 30000, 
            listVal: 0, 
            hasList: false, 
            desc: 'به نقل از منابع داخل ایران گزارش داده اما لیستی ندارد. عدد صرفاً یک برآورد ژورنالیستی است.' 
        },
        { 
            id: 'malard', 
            name: 'کریستین مالارد', 
            claimStr: '۸۴,۶۷۷', 
            claimVal: 84677, 
            listVal: 0, 
            hasList: false, 
            desc: 'عددی بسیار بالا که به نقل از «منابع اداری» ادعا شده اما هیچ سند یا لیستی برای پشتیبانی از آن منتشر نشده است.' 
        },
        { 
            id: 'flynn', 
            name: 'مایک فلین', 
            claimStr: 'بیش از ۹۰,۰۰۰', 
            claimVal: 90000, 
            listVal: 0, 
            hasList: false, 
            desc: 'این عدد بیشتر ماهیت سیاسی دارد و هیچ نهاد حقوق بشری آن را تایید نکرده و لیستی هم ندارد.' 
        },
    ],

    navMemorial: 'یادمان',
    navStats: 'آمار',
    navContact: 'تماس',
    footer: 'به یاد تمامی جان‌باختگان راه آزادی',
    stampText: 'کمکی در راه نبود',
    contactTitle: 'تماس با ما',
    contactDesc: 'ما ادعایی بر مرجعیت نداریم. هدف ما تنها زنده نگه داشتن یادهاست. اگر اطلاعات، تصویر یا بازخوردی دارید، می‌توانید از این طریق ارسال کنید.',
    formName: 'نام (اختیاری)',
    formMessage: 'پیام شما',
    formFile: 'افزودن فایل / تصویر',
    formSend: 'ارسال پیام',
    formSent: 'پیام شما دریافت شد. سپاسگزاریم.',
    sendEmail: 'ارسال ایمیل',
    guestbook: 'یادداشت‌ها',
    writeMsg: 'نوشتن یادداشت...',
    msgPlaceholder: 'متن یادبود خود را بنویسید...',
    sendMsg: 'ثبت یادداشت',
    msgSent: 'پیام دریافت شد.',
    msgApproval: 'پیام شما پس از تایید مدیریت نمایش داده خواهد شد.',
    emptyNotes: 'هنوز یادداشتی برای این نام ثبت نشده است.',
    
    unknown: 'نامشخص',
  },
  en: {
    title: 'Bloody Dey',
    subtitle: 'خونین‌دِی',
    enter: 'Enter Memorial',
    loading: 'CALLING THE NAMES...',
    introText: 'Each click, a name.\nEach name, a life.',
    wallTitle: 'Wall of Names',
    wallSubtitle: (count: string) => `Over ${count} names recorded`,
    searchPlaceholder: 'Search name or ID...',
    notFound: 'No names found.',
    moreNames: (count: number) => `... and ${count} more names`,
    lightCandle: 'Light a Candle',
    candleLit: 'Candle Lit',
    fatherLabel: 'Son/Daughter of:',
    nidLabel: 'National ID:',
    
    // Stats Translations
    statsTitle: 'Verification Crisis',
    statsDesc: 'Analysis reveals a deep gap between "Statistical Claims" and "Published Evidence". As claimed numbers rise, supporting lists disappear.',
    statsNote: 'Official government statistics have been used in this site.',
    statsComparison: 'Claims vs Evidence',
    statsCompDesc: 'Comparing estimated death tolls by various sources against actual published names (Lists).',

    statsTableTitle: 'Source Analysis',
    colSource: 'Source',
    colClaim: 'Claimed Count',
    colList: 'Published List',
    colStatus: 'Status',
    colDesc: 'Description & Credibility',
    
    statusVerified: 'Yes (Partial)',
    statusFull: 'Yes (Official)',
    statusNone: 'No List',

    sourceData: [
        { 
            id: 'ihrngo', 
            name: 'Iran Human Rights (IHRNGO)', 
            claimStr: '> 2,000', 
            claimVal: 2000, 
            listVal: 192, 
            hasList: true, 
            desc: 'List of 192 names with dates. Low count due to internet blackout and strict verification process.' 
        },
        { 
            id: 'hrana', 
            name: 'HRANA', 
            claimStr: 'Unknown', 
            claimVal: 0, 
            listVal: 116, 
            hasList: true, 
            desc: 'Confirmed 116 names by Jan 10. Emphasizes real numbers are much higher but only lists verified cases.' 
        },
        { 
            id: 'gov', 
            name: 'Government (For Comparison)', 
            claimStr: '3,117', 
            claimVal: 3117, 
            listVal: 3039, 
            hasList: true, 
            desc: 'Published in "Hamdard" system, but many families and activists claim many names are missing.' 
        },
        { 
            id: 'iranint', 
            name: 'Iran International', 
            claimStr: '36,500', 
            claimVal: 36500, 
            listVal: 0, 
            hasList: false, 
            desc: 'Based on "own sources" but no public list has been provided for these 36,000 people.' 
        },
        { 
            id: 'guardian', 
            name: 'The Guardian', 
            claimStr: '> 30,000', 
            claimVal: 30000, 
            listVal: 0, 
            hasList: false, 
            desc: 'Reported citing sources inside Iran but has no list. The number is a journalistic estimate.' 
        },
        { 
            id: 'malard', 
            name: 'Christian Malard', 
            claimStr: '84,677', 
            claimVal: 84677, 
            listVal: 0, 
            hasList: false, 
            desc: 'Very high number claimed citing "administrative sources" but no document or list has been published.' 
        },
        { 
            id: 'flynn', 
            name: 'Mike Flynn', 
            claimStr: '> 90,000', 
            claimVal: 90000, 
            listVal: 0, 
            hasList: false, 
            desc: 'This number is political in nature, not confirmed by any human rights body, and has no list.' 
        },
    ],

    navMemorial: 'Memorial',
    navStats: 'Stats',
    navContact: 'Contact',
    footer: 'In memory of all those who fell for freedom',
    stampText: 'NO HELP CAME',
    contactTitle: 'Contact Us',
    contactDesc: 'We do not claim to be an official authority. Our goal is solely to keep memories alive. If you have information, images, or feedback, you can submit them here.',
    formName: 'Name (Optional)',
    formMessage: 'Your Message',
    formFile: 'Attach File / Image',
    formSend: 'Send Message',
    formSent: 'Message received. Thank you.',
    sendEmail: 'Send Email',
    guestbook: 'Notes',
    writeMsg: 'Write a note...',
    msgPlaceholder: 'Write your tribute here...',
    sendMsg: 'Submit Note',
    msgSent: 'Message received.',
    msgApproval: 'Your message will be displayed after admin approval.',
    emptyNotes: 'No notes recorded for this name yet.',
    
    unknown: 'نامشخص',
  }
};
