export type Product = {
  id: number;
  slug: string;
  name: string;
  category: string;
  categoryLabel: string;
  description: string;
  price: number;
  image: string;
  badge?: string | null;
};

export type Category = {
  name: string;
  icon: string;
  href: string;
  image: string;
};

export type Principle = {
  number: string;
  icon: string;
  title: string;
  text: string;
};

export type StoryScene = {
  number: string;
  image: string;
  alt: string;
  title: [string, string];
  text: string;
};

export const featuredProducts: Product[] = [
  {
    id: 1,
    slug: "damascus-baklava",
    name: "بقلاوة دمشق الفاخرة",
    category: "arabic",
    categoryLabel: "حلويات عربية",
    description:
      "بقلاوة بطبقات رقيقة من الورق الحلو محشوة بالمكسرات السورية الأصيلة ومغلية بالعسل الطبيعي والسمسم المحمّص",
    price: 25000,
    image: "/img/u-42ed204d-800.jpg",
    badge: "مميز",
  },
  {
    id: 2,
    slug: "nablus-knafeh",
    name: "كنافة النابلس الأصلية",
    category: "arabic",
    categoryLabel: "حلويات عربية",
    description:
      "كنافة بخامة الجبن الأبيض الحلو مع عجينة القرشا الذهبية ومغلية بالقطر السكري الخاص والزبدة المصفاة",
    price: 32000,
    image: "/img/u-d828d307-800.jpg",
    badge: "مميز",
  },
  {
    id: 6,
    slug: "new-york-cheesecake",
    name: "تشيز كيك نيويورك الكلاسيكي",
    category: "western",
    categoryLabel: "حلويات غربية",
    description:
      "تشيز كيك بكريمة الجبن الأصلية على قاعدة بسكويت غراهام مع كرز طازج أو صلصة الفراولة",
    price: 45000,
    image: "/img/u-dcf3bc73-800.jpg",
    badge: "مميز",
  },
  {
    id: 11,
    slug: "damascus-chocolate-cake",
    name: "كيك الشوكولاتة الدمشقي",
    category: "cake",
    categoryLabel: "كيك وتورت",
    description:
      "كيك شوكولاتة داكنة بكريمة الغاناش الإيطالية وصلصة الترفل المنزلية",
    price: 55000,
    image: "/img/u-ed99fcfd-800.jpg",
    badge: "مميز",
  },
  {
    id: 18,
    slug: "damascus-assorted-maamoul",
    name: "المعمول الدمشقي المتنوع",
    category: "pastry",
    categoryLabel: "معجنات",
    description:
      "طقم معمّر بأصنافه: جوز، صنوبر، تمر، لوز مع تزيين بالسمسم الذهبي",
    price: 65000,
    image: "/img/u-dcf3bc73-800.jpg",
    badge: "مميز",
  },
  {
    id: 19,
    slug: "luxury-eid-box",
    name: "طقم عيد الفطر الفاخر",
    category: "offers",
    categoryLabel: "عروض",
    description:
      "طقم احتفالي يشمل بقلاوة، كنافة، معمّر، كيك، إكلير وتزيين بالزخارف الذهبية",
    price: 195000,
    image: "/img/u-42ed204d-800.jpg",
    badge: "مميز",
  },
];

/* Full catalogue — 22 products, matching the live menu. */

export const products: Product[] = [
  {
    id: 1,
    slug: "damascus-baklava",
    name: "بقلاوة دمشق الفاخرة",
    category: "arabic",
    categoryLabel: "الحلويات الشرقية",
    description:
      "بقلاوة بطبقات رقيقة من الورق الحلو محشوة بالمكسرات السورية الأصيلة ومغلية بالعسل الطبيعي والسمسم المحمّص",
    price: 25000,
    image: "/img/u-42ed204d-800.jpg",
    badge: "مميز",
  },
  {
    id: 2,
    slug: "nablus-knafeh",
    name: "كنافة النابلس الأصلية",
    category: "arabic",
    categoryLabel: "الحلويات الشرقية",
    description:
      "كنافة بخامة الجبن الأبيض الحلو مع عجينة القرشا الذهبية ومغلية بالقطر السكري الخاص والزبدة المصفاة",
    price: 32000,
    image: "/img/u-d828d307-800.jpg",
    badge: "مميز",
  },
  {
    id: 3,
    slug: "aleppo-maamoul",
    name: "معمول حمص بالصنوبر",
    category: "arabic",
    categoryLabel: "الحلويات الشرقية",
    description:
      "معمر حبشة محشو بالصنوبر والهريسة الدقيقة بتقليد دمشقي أصيل، مزخرف بنقوش يدوية",
    price: 15000,
    image: "/img/u-8b1d9587-800.jpg",
    badge: null,
  },
  {
    id: 4,
    slug: "damascus-zalabia",
    name: "زلابية دمشق الشهيرة",
    category: "arabic",
    categoryLabel: "الحلويات الشرقية",
    description:
      "زلابية هوائية مقرمشة مغلية بالشراب الذهبي، حلوى شامية أصيلة بتقليد أكثر من 200 عام",
    price: 12000,
    image: "/img/u-a0291777-800.jpg",
    badge: null,
  },
  {
    id: 5,
    slug: "qatayef-jam",
    name: "قمر الدين بالمربى",
    category: "arabic",
    categoryLabel: "الحلويات الشرقية",
    description:
      "قطايف بمربى الرمان والتوت البري مع صلصة كريمية بالجوز، حلوى رمضانية أصيلة",
    price: 18000,
    image: "/img/u-ed99fcfd-800.jpg",
    badge: null,
  },
  {
    id: 6,
    slug: "new-york-cheesecake",
    name: "تشيز كيك نيويورك الكلاسيكي",
    category: "western",
    categoryLabel: "الحلويات الغربية",
    description:
      "تشيز كيك بكريمة الجبن الأصلية على قاعدة بسكويت غراهام مع كرز طازج أو صلصة الفراولة",
    price: 45000,
    image: "/img/u-dcf3bc73-800.jpg",
    badge: "مميز",
  },
  {
    id: 7,
    slug: "chocolate-eclair",
    name: "إكلير الشوكولاتة الفاخرة",
    category: "western",
    categoryLabel: "الحلويات الغربية",
    description:
      "إكلير بخامة الكرمل الشوكولاتة الداكنة البلجيكية مع كريمة الفانيليا الفرنسية الأصيلة",
    price: 28000,
    image: "/img/u-42ed204d-800.jpg",
    badge: null,
  },
  {
    id: 8,
    slug: "lemon-tart",
    name: "تارت الليمون الحلو",
    category: "western",
    categoryLabel: "الحلويات الغربية",
    description:
      "تارت بسكوتة الليمون الطازجة مع كريمة مونتي كارلو وقشرة الليمون المعطّرة",
    price: 22000,
    image: "/img/u-d828d307-800.jpg",
    badge: null,
  },
  {
    id: 9,
    slug: "strawberry-millefeuille",
    name: "ماكينة الفراولة الكريمية",
    category: "western",
    categoryLabel: "الحلويات الغربية",
    description:
      "طبقات رقيقة من الفوازج مع كريمة الفانيليا والفراولة الطازجة الموسمية",
    price: 38000,
    image: "/img/u-8b1d9587-800.jpg",
    badge: null,
  },
  {
    id: 10,
    slug: "french-croissant",
    name: "كرواسون الزبدة الفرنسي",
    category: "western",
    categoryLabel: "الحلويات الغربية",
    description:
      "كرواسون بطبقات الزبدة الفرنسية الأصلية مقرمش وذهبي مع مربى البرتقال الدمشقي",
    price: 15000,
    image: "/img/u-a0291777-800.jpg",
    badge: null,
  },
  {
    id: 11,
    slug: "damascus-chocolate-cake",
    name: "كيك الشوكولاتة الدمشقي",
    category: "cake",
    categoryLabel: "كيك",
    description:
      "كيك شوكولاتة داكنة بكريمة الغاناش الإيطالية وصلصة الترفل المنزلية",
    price: 55000,
    image: "/img/u-ed99fcfd-800.jpg",
    badge: "مميز",
  },
  {
    id: 12,
    slug: "creamy-strawberry-cake",
    name: "كيك الفراولة الكريمي",
    category: "cake",
    categoryLabel: "كيك",
    description:
      "كيك إسفنجي بالفراولة الطازجة مع كريمة الزبدة الطبيعية والتزيين بالتفاح المجفف",
    price: 48000,
    image: "/img/u-dcf3bc73-800.jpg",
    badge: null,
  },
  {
    id: 13,
    slug: "french-vanilla-cheesecake",
    name: "كيش الفانيليا الفرنسية",
    category: "cake",
    categoryLabel: "كيك",
    description:
      "كيش بنكهة الفانيليا البوربون مع قاعدة البسكويت المغلف بالشوكولاتة البيضاء",
    price: 42000,
    image: "/img/u-42ed204d-800.jpg",
    badge: null,
  },
  {
    id: 14,
    slug: "royal-mille-feuille",
    name: "بتيفور الأميرات الملكي",
    category: "pastry",
    categoryLabel: "بتيفور وإكلير",
    description:
      "بتيفور بطبقات الفوازج المقرمشة مع كريمة الفانيليا والكراميل المالحة والتزيين الذهبي",
    price: 35000,
    image: "/img/u-d828d307-800.jpg",
    badge: null,
  },
  {
    id: 15,
    slug: "nutella-caramel-eclair",
    name: "إكلير الكراميل بالنوتيلا",
    category: "pastry",
    categoryLabel: "بتيفور وإكلير",
    description:
      "إكلير ضخم بحشوة النوتيلا والكراميل الشوكولاتة مع كريمة البيونس الفرنسية",
    price: 30000,
    image: "/img/u-8b1d9587-800.jpg",
    badge: null,
  },
  {
    id: 16,
    slug: "damascus-whole-grain-bread",
    name: "خبز الحبوب الدمشقي",
    category: "bread",
    categoryLabel: "خبز ومعجنات",
    description:
      "خبز طبيعي بالحبوب الكاملة والسمسم والزبيب مع عجينة الأم الهال التقليدية",
    price: 8000,
    image: "/img/u-a0291777-800.jpg",
    badge: null,
  },
  {
    id: 17,
    slug: "zaatar-cheese-manakish",
    name: "فطير الجبنة بالزعتر",
    category: "bread",
    categoryLabel: "خبز ومعجنات",
    description:
      "فطير بالعجينة السورية المقرمشة مع جبنة بيضاء طازجة وملح البحر والزعتر الأورغانو الطازج",
    price: 6500,
    image: "/img/u-ed99fcfd-800.jpg",
    badge: null,
  },
  {
    id: 18,
    slug: "damascus-assorted-maamoul",
    name: "المعمول الدمشقي المتنوع",
    category: "bread",
    categoryLabel: "خبز ومعجنات",
    description:
      "طقم معمر بأصنافه: جوز، صنوبر، تمر، لوز مع تزيين بالسمسم الذهبي",
    price: 65000,
    image: "/img/u-dcf3bc73-800.jpg",
    badge: "مميز",
  },
  {
    id: 19,
    slug: "luxury-eid-box",
    name: "طقم عيد الفطر الفاخر",
    category: "offers",
    categoryLabel: "عروض المناسبات",
    description:
      "طقم احتفالي يشمل بقلاوة، كنافة، معمر، كيك، إكلير وتزيين بالزخارف الذهبية",
    price: 195000,
    image: "/img/u-42ed204d-800.jpg",
    badge: "مميز",
  },
  {
    id: 20,
    slug: "engagement-luxury-box",
    name: "طقم خطوبة – فاخر",
    category: "offers",
    categoryLabel: "عروض المناسبات",
    description:
      "طقم خطوبة راقٍ من أجود الحلويات الشرقية والغربية مع تغليف فاخر وتزيين بالذهبي",
    price: 250000,
    image: "/img/u-d828d307-800.jpg",
    badge: null,
  },
  {
    id: 21,
    slug: "ramadan-iftar-box",
    name: "طقم عشاء الرمضان",
    category: "offers",
    categoryLabel: "عروض المناسبات",
    description:
      "طقم رمضاني متكامل: قمر الدين، زلابية، معمر، كيك، عصافير وقمر الدين بالمربى",
    price: 165000,
    image: "/img/u-8b1d9587-800.jpg",
    badge: null,
  },
  {
    id: 22,
    slug: "مرة",
    name: "بقلاوة مرة",
    category: "offers",
    categoryLabel: "عروض المناسبات",
    description: "ليس للاكل",
    price: 500,
    image: "/img/u-8b1d9587-800.jpg",
    badge: null,
  },
];

export const menuCategories = [
  { key: "all", label: "الكل", href: "/menu" },
  { key: "arabic", label: "الحلويات الشرقية", href: "/menu/arabic" },
  { key: "western", label: "الحلويات الغربية", href: "/menu/western" },
  { key: "cake", label: "كيك", href: "/menu/cake" },
  { key: "pastry", label: "بتيفور وإكلير", href: "/menu/pastry" },
  { key: "bread", label: "خبز ومعجنات", href: "/menu/bread" },
  { key: "offers", label: "عروض المناسبات", href: "/menu/offers" },
];

export function getProductBySlug(slug: string) {
  return products.find(
    (product) => product.slug === slug || String(product.id) === slug,
  );
}

export const categories: Category[] = [
  {
    name: "حلويات شرقية",
    icon: "✦",
    href: "/menu/arabic",
    image: "/img/u-ed99fcfd-600.jpg",
  },
  {
    name: "حلويات غربية",
    icon: "◇",
    href: "/menu/western",
    image: "/img/u-d828d307-600.jpg",
  },
  {
    name: "كيك",
    icon: "◆",
    href: "/menu/cake",
    image: "/img/u-8b1d9587-600.jpg",
  },
  {
    name: "معجنات",
    icon: "○",
    href: "/menu/pastry",
    image: "/img/u-088772ff-600.jpg",
  },
  {
    name: "مخبوزات",
    icon: "⌁",
    href: "/menu/bread",
    image: "/img/u-dcf3bc73-600.jpg",
  },
  {
    name: "العروض",
    icon: "✧",
    href: "/menu/offers",
    image: "/img/u-dcf3bc73-800.jpg",
  },
];

export const principles: Principle[] = [
  {
    number: "01",
    icon: "✦",
    title: "مكونات مختارة",
    text: "نختار المواد بعناية حتى نحافظ على الطعم والقوام في كل مرة.",
  },
  {
    number: "02",
    icon: "◈",
    title: "صناعة يومية",
    text: "نؤمن أن الطزاجة جزء أساسي من التجربة، لذلك نهتم بوقت التحضير قبل أي شيء.",
  },
  {
    number: "03",
    icon: "♢",
    title: "وصفات متوازنة",
    text: "لا نبحث عن الحلاوة فقط، بل عن توازن النكهة الذي يجعل القطعة تستحق لقمة ثانية.",
  },
  {
    number: "04",
    icon: "∞",
    title: "اهتمام بالتفاصيل",
    text: "من شكل القطعة إلى طريقة تغليفها، كل تفصيل جزء من هوية مؤنس.",
  },
];

export const storyScenes: StoryScene[] = [
  {
    number: "01 / 03",
    image: "/img/u-d828d307-800.jpg",
    alt: "حلويات شرقية",
    title: ["تبدأ الحكاية", "من المكونات"],
    text: "لا توجد وصفة عظيمة بدون مكونات عظيمة. لذلك تبدأ رحلتنا من اختيار المواد الأولية بعناية، قبل أن تصل أي قطعة إلى الفرن أو إلى صندوقك.",
  },
  {
    number: "02 / 03",
    image: "/img/u-42ed204d-800.jpg",
    alt: "صناعة الحلويات",
    title: ["الحرفة", "في كل تفصيل"],
    text: "من العجين إلى الحشوة، ومن التزيين إلى اللحظة الأخيرة قبل التقديم، كل خطوة لها وقتها واهتمامها.",
  },
  {
    number: "03 / 03",
    image: "/img/u-a0291777-800.jpg",
    alt: "تجربة حلويات مؤنس",
    title: ["وفي النهاية", "تبقى اللحظة"],
    text: "لأننا لا نبيع قطعة حلوى فقط. نحن نصنع لحظة تستحق أن تتذكرها، سواء كانت مناسبة كبيرة أو مجرد كوب قهوة في نهاية يوم طويل.",
  },
];

export const workingHours = [
  { day: "السبت", hours: "06:00 - 23:00" },
  { day: "الأحد", hours: "06:00 - 23:00" },
  { day: "الاثنين", hours: "06:00 - 23:00" },
  { day: "الثلاثاء", hours: "06:00 - 23:00" },
  { day: "الأربعاء", hours: "06:00 - 23:00" },
  { day: "الخميس", hours: "06:00 - 00:00" },
  { day: "الجمعة", hours: "06:00 - 23:30" },
];

export const navLinks = [
  { label: "الرئيسية", href: "/", active: true },
  { label: "المنيو", href: "/menu" },
  { label: "من نحن", href: "/about" },
  { label: "اتصل بنا", href: "/contact" },
];

export function formatPrice(value: number) {
  return new Intl.NumberFormat("en-US").format(value);
}
