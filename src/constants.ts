
export type Language = 'ku' | 'ar' | 'en';

export const TRANSLATIONS = {
  en: {
    brand: "Burger King",
    location: "Mass Avenue, Erbil",
    tagline: "The King of Mass Avenue – Erbil's Favorite Flame-Grilled Taste.",
    subHeadline: "Open until 1 AM. Fresh, fast, and 4.6-star rated.",
    orderWhatsApp: "Order on WhatsApp",
    viewMenu: "View Menu",
    featuredDeals: "Featured Deals",
    categories: {
      beef: "Flame-Grilled Beef",
      chicken: "Crispy Chicken",
      savers: "King Savers"
    },
    deals: {
      kingBox: "King Box Deal",
      kingBoxDesc: "Big King + Chicken Deluxe + Sides. The ultimate Erbil feast.",
      bigKing: "Big King Beef Meal",
      bigKingDesc: "Double the beef, double the taste. Starting at 6,000 IQD."
    },
    socialProofTitle: "Why Erbil Loves Us",
    reviews: [
      { name: "Ahmed K.", text: "The best late-night spot in Mass Avenue!" },
      { name: "Saran M.", text: "The crunchiest King Box in town. Always fresh." },
      { name: "Yousif R.", text: "Fastest delivery to Mass Village." }
    ],
    lateNightTitle: "Late Night Cravings?",
    countdownSuffix: "until kitchen closes",
    openNow: "Open Now",
    closed: "Closed",
    address: "Mass Avenue, Erbil, Iraq"
  },
  ku: {
    brand: "بەرگر کینگ",
    location: "شەقامی ماس، هەولێر",
    tagline: "پاشای شەقامی ماس - تامی برژاوی دڵخوازی هەولێر.",
    subHeadline: "کراوەیە تا ١ی شەو. تازە، خێرا، و خاوەن ٤.٦ ئەستێرە.",
    orderWhatsApp: "داواکردن لە واتسئەپ",
    viewMenu: "بینینی مێنۆ",
    featuredDeals: "ئۆفەرە تایبەتەکان",
    categories: {
      beef: "گۆشتی برژاو",
      chicken: "مریشکی کریسپی",
      savers: "کینگ سەیڤەرز"
    },
    deals: {
      kingBox: "ئۆفەری کینگ بۆکس",
      kingBoxDesc: "بیگ کینگ + چیکن دیلۆکس + لایەنەکان. گەورەترین جەژنی هەولێر.",
      bigKing: "بیگ کینگ بیف میل",
      bigKingDesc: "دوو هێندە گۆشت، دوو هێندە تام. دەستپێدەکات لە ٦،٠٠٠ دینار."
    },
    socialProofTitle: "بۆچی هەولێر ئێمەی خۆش دەوێت",
    reviews: [
      { name: "ئەحمەد ک.", text: "باشترین شوێنی شەوانە لە شەقامی ماس!" },
      { name: "ساران م.", text: "خۆشترین کینگ بۆکس لە شاردا. هەمیشە تازەیە." },
      { name: "یووسف ر.", text: "خێراترین گەیاندن بۆ گوندی ماس." }
    ],
    lateNightTitle: "ئارەزووی خواردنی درەنگانی شەو؟",
    countdownSuffix: "تا داخستنی چێشتخانە",
    openNow: "ئێستا کراوەیە",
    closed: "داخراوە",
    address: "شەقامی ماس، هەولێر، عێراق"
  },
  ar: {
    brand: "برجر كينج",
    location: "شارع ماس، أربيل",
    tagline: "ملك شارع ماس - طعم الشواء على اللهب المفضل في أربيل.",
    subHeadline: "مفتوح حتى 1 صباحاً. طازج، سريع، ومقيم بـ 4.6 نجوم.",
    orderWhatsApp: "اطلب عبر واتساب",
    viewMenu: "عرض القائمة",
    featuredDeals: "العروض المميزة",
    categories: {
      beef: "لحم مشوي على اللهب",
      chicken: "دجاج مقرمش",
      savers: "كينج سيفرز"
    },
    deals: {
      kingBox: "عرض كينج بوكس",
      kingBoxDesc: "بيج كينج + تشيكن ديلوكس + جوانب. المائدة الأروع في أربيل.",
      bigKing: "وجبة بيج كينج بيف",
      bigKingDesc: "ضعف اللحم، ضعف الطعم. تبدأ من 6,000 دينار عراقي."
    },
    socialProofTitle: "لماذا تحبنا أربيل",
    reviews: [
      { name: "أحمد ك.", text: "أفضل مكان في وقت متأخر من الليل في شارع ماس!" },
      { name: "ساران م.", text: "أقرمش كينج بوكس في المدينة. دائماً طازج." },
      { name: "يوسف ر.", text: "أسرع توصيل إلى قرية ماس." }
    ],
    lateNightTitle: "جائع في وقت متأخر؟",
    countdownSuffix: "حتى إغلاق المطبخ",
    openNow: "مفتوح الآن",
    closed: "مغلق",
    address: "شارع ماس، أربيل، العراق"
  }
};

export const MENU_ITEMS = [
  {
    id: 1,
    name: "King Box",
    price: "13,000 IQD",
    category: "savers",
    image: "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&q=80&w=600",
    featured: true
  },
  {
    id: 2,
    name: "Big King Beef",
    price: "6,000 IQD",
    category: "beef",
    image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&q=80&w=600",
    featured: true
  },
  {
    id: 3,
    name: "Whopper XL",
    price: "11,500 IQD",
    category: "beef",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: 4,
    name: "Chicken Deluxe",
    price: "8,500 IQD",
    category: "chicken",
    image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&q=80&w=600"
  }
];
