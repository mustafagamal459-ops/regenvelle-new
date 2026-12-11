export type Lang = "ar" | "en";

const img = (id: number, w = 940) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=${w}`;

export const images = {
  hero: img(8101534, 1400),
  story: img(6690234, 1200),
  portrait: img(33170460, 900),
  banner: img(6690232, 1200),
  p1: img(8101529),
  p2: img(6690236),
  p3: img(8100691),
  p4: img(6767763),
};

export interface Product {
  id: string;
  image: string;
  price: number; // EGP
  name: Record<Lang, string>;
  tag: Record<Lang, string>;
  desc: Record<Lang, string>;
  usage: Record<Lang, string>;
  size: string;
}

export const products: Product[] = [
  {
    id: "serum",
    image: images.p1,
    price: 1450,
    size: "30 ml",
    name: { ar: "سيروم التجدد العميق", en: "Deep Renewal Serum" },
    tag: { ar: "الأكثر مبيعًا", en: "Bestseller" },
    desc: {
      ar: "ببتيدات نشطة وحمض الهيالورونيك لإعادة بناء نضارة البشرة خلال الليل.",
      en: "Active peptides and hyaluronic acid that rebuild skin's radiance overnight.",
    },
    usage: {
      ar: "ضعي 3-4 قطرات على بشرة نظيفة مساءً ودلّكيها بلطف بحركات صاعدة.",
      en: "Apply 3–4 drops to clean skin in the evening and press gently upward.",
    },
  },
  {
    id: "cream",
    image: images.p2,
    price: 1750,
    size: "50 ml",
    name: { ar: "كريم الترميم الذهبي", en: "Golden Repair Cream" },
    tag: { ar: "جديد", en: "New" },
    desc: {
      ar: "قوام غني يعزز المرونة ويقوّي حاجز البشرة الطبيعي بمستخلصات نباتية نادرة.",
      en: "A rich texture that restores elasticity and reinforces the skin barrier with rare botanicals.",
    },
    usage: {
      ar: "استخدميه صباحًا ومساءً كآخر خطوة في روتينك، على الوجه والرقبة.",
      en: "Use morning and night as the last step of your routine, on face and neck.",
    },
  },
  {
    id: "essence",
    image: images.p3,
    price: 1050,
    size: "100 ml",
    name: { ar: "جوهر الندى", en: "Dew Essence" },
    tag: { ar: "خفيف", en: "Lightweight" },
    desc: {
      ar: "جوهر مائي منعش يهيّئ البشرة ويضاعف امتصاص خطوات العناية التالية.",
      en: "A weightless, hydrating essence that preps skin and amplifies every step after.",
    },
    usage: {
      ar: "اسكبي كمية صغيرة في راحة اليد وربّتي على الوجه بعد التنظيف مباشرة.",
      en: "Pour a little into your palm and pat onto the face right after cleansing.",
    },
  },
  {
    id: "oil",
    image: images.p4,
    price: 1300,
    size: "30 ml",
    name: { ar: "زيت الفجر المضيء", en: "Dawn Radiance Oil" },
    tag: { ar: "نباتي", en: "Plant-based" },
    desc: {
      ar: "مزيج من الزيوت النباتية الباردة العصر يمنح توهجًا حريريًا دون ثقل.",
      en: "A blend of cold-pressed botanical oils for a silky glow without the weight.",
    },
    usage: {
      ar: "ضعي 2-3 قطرات فوق الكريم لتوهج إضافي، أو امزجيها معه.",
      en: "Press 2–3 drops over your cream for extra glow, or blend it in.",
    },
  },
];

/** [Arabic, English] */
export const governorates: [string, string][] = [
  ["القاهرة", "Cairo"],
  ["الجيزة", "Giza"],
  ["الإسكندرية", "Alexandria"],
  ["القليوبية", "Qalyubia"],
  ["الشرقية", "Sharqia"],
  ["الدقهلية", "Dakahlia"],
  ["الغربية", "Gharbia"],
  ["المنوفية", "Monufia"],
  ["البحيرة", "Beheira"],
  ["كفر الشيخ", "Kafr El Sheikh"],
  ["دمياط", "Damietta"],
  ["بورسعيد", "Port Said"],
  ["الإسماعيلية", "Ismailia"],
  ["السويس", "Suez"],
  ["شمال سيناء", "North Sinai"],
  ["جنوب سيناء", "South Sinai"],
  ["الفيوم", "Fayoum"],
  ["بني سويف", "Beni Suef"],
  ["المنيا", "Minya"],
  ["أسيوط", "Assiut"],
  ["سوهاج", "Sohag"],
  ["قنا", "Qena"],
  ["الأقصر", "Luxor"],
  ["أسوان", "Aswan"],
  ["البحر الأحمر", "Red Sea"],
  ["الوادي الجديد", "New Valley"],
  ["مطروح", "Matrouh"],
];

export const t = {
  ar: {
    dir: "rtl" as const,
    langSwitch: "EN",
    nav: { shop: "المنتجات", story: "قصتنا", ritual: "الطقس", science: "العلم", faq: "أسئلة", reviews: "آراء" },
    announce: "شحن مجاني للطلبات فوق 2000 ج.م  ·  الدفع عند الاستلام  ·  توصيل لجميع المحافظات",
    hero: {
      eyebrow: "علم التجدد · جمال هادئ",
      title1: "بشرة",
      title2: "تولد من جديد",
      text: "REGENVELLE تجمع بين علم تجديد الخلايا ونقاء المكوّنات النباتية، لعناية مدروسة تعيد للبشرة توازنها وإشراقتها.",
      cta: "اكتشفي المجموعة",
      cta2: "طقس العناية",
      badge: "مختبَر جلديًا",
      badgeSub: "خالٍ من العطور الصناعية",
    },
    marquee: ["تجديد الخلايا", "مكوّنات نباتية", "خالٍ من القسوة", "تركيبات نقية", "ترطيب 72 ساعة", "صُنع بعناية"],
    story: {
      eyebrow: "فلسفتنا",
      title: "التجدد ليس وعدًا. إنه علم يُمارَس كل يوم.",
      text: "وُلدت REGENVELLE من إيمان بسيط: البشرة تعرف كيف تتعافى، وما تحتاجه هو الدعم الصحيح. نصيغ منتجاتنا بتركيزات فعّالة ومكوّنات مختارة بعناية، لتعمل بتناغم مع إيقاع بشرتك الطبيعي.",
      stats: [
        { n: "98%", l: "لاحظن بشرة أكثر نضارة" },
        { n: "12", l: "مكوّنًا نشطًا فقط" },
        { n: "0", l: "مواد مهيّجة" },
      ],
      note: "نتائج دراسة استخدام لمدة 8 أسابيع.",
    },
    shop: {
      eyebrow: "المجموعة",
      title: "أساسيات التجدد",
      sub: "أربعة منتجات مصممة لتعمل معًا، أو بشكل منفرد.",
      add: "أضيفي للسلة",
      added: "تمت الإضافة ✓",
      currency: "ج.م",
      details: "التفاصيل",
      usage: "طريقة الاستخدام",
      close: "إغلاق",
    },
    ritual: {
      eyebrow: "الطقس اليومي",
      title: "ثلاث خطوات. دقائق قليلة. فرق ملموس.",
      steps: [
        { t: "هيّئي", d: "ابدئي بجوهر الندى على بشرة نظيفة لترطيب فوري وتحضير مثالي." },
        { t: "جدّدي", d: "دلّكي بضع قطرات من السيروم بحركات صاعدة ليتغلغل بعمق." },
        { t: "احميه", d: "أغلقي الترطيب بكريم الترميم الذهبي ليعمل طوال الليل." },
      ],
    },
    science: {
      eyebrow: "المكوّنات",
      title: "نقاء مدعوم بالدراسات",
      items: [
        { t: "ببتيدات الكولاجين", d: "تحفّز إنتاج الكولاجين وتقلل ظهور الخطوط الدقيقة." },
        { t: "حمض الهيالورونيك", d: "ثلاثة أوزان جزيئية لترطيب في كل طبقات البشرة." },
        { t: "مستخلص الطحلب الأحمر", d: "مضاد أكسدة قوي يحمي ويعزز الإشراق الطبيعي." },
        { t: "نياسيناميد 5%", d: "يوحّد اللون ويقوّي حاجز البشرة ضد العوامل الخارجية." },
      ],
    },
    faq: {
      eyebrow: "أسئلة شائعة",
      title: "كل ما تودين معرفته",
      items: [
        { q: "كم يستغرق التوصيل؟", a: "من 2 إلى 4 أيام عمل داخل القاهرة والجيزة والإسكندرية، ومن 3 إلى 6 أيام لباقي المحافظات." },
        { q: "هل الدفع عند الاستلام متاح؟", a: "نعم، الدفع عند الاستلام متاح لجميع المحافظات، كما يمكنك الدفع عبر فودافون كاش أو إنستاباي." },
        { q: "هل المنتجات مناسبة للبشرة الحساسة؟", a: "تركيباتنا خالية من العطور الصناعية والكحول المجفف، ومختبرة جلديًا. ننصح بتجربة المنتج على منطقة صغيرة أولًا." },
        { q: "ما سياسة الاستبدال والاسترجاع؟", a: "يمكنك استبدال أو إرجاع المنتج غير المفتوح خلال 14 يومًا من الاستلام." },
      ],
    },
    reviews: {
      eyebrow: "قالوا عنا",
      list: [
        { q: "بعد ثلاثة أسابيع فقط، لاحظت أن بشرتي أصبحت أكثر امتلاءً وإشراقًا. السيروم أصبح جزءًا لا غنى عنه.", n: "منة الله حسن", c: "القاهرة" },
        { q: "أخيرًا علامة تؤمن بالبساطة والنتائج. الكريم فاخر ولا يترك أي ثقل على البشرة.", n: "سارة عبد الرحمن", c: "الإسكندرية" },
        { q: "التغليف رائع والمنتجات فعّالة. أنصح بها لكل من لديها بشرة حساسة.", n: "ياسمين فؤاد", c: "المنصورة" },
      ],
    },
    cta: {
      title: "انضمي إلى عالم REGENVELLE",
      text: "اشتركي واحصلي على خصم 15% على أول طلب، ونصائح عناية حصرية.",
      placeholder: "بريدك الإلكتروني",
      btn: "اشتراك",
      done: "شكرًا لانضمامك! تحققي من بريدك.",
    },
    cart: {
      title: "سلة التسوق",
      empty: "سلتك فارغة حاليًا.",
      subtotal: "المجموع الفرعي",
      shipping: "الشحن",
      free: "مجاني",
      total: "الإجمالي",
      checkout: "إتمام الطلب",
      remove: "إزالة",
      freeLeft: (n: number) => `أضيفي ${n} ج.م للحصول على شحن مجاني`,
      freeDone: "🎉 طلبك مؤهل للشحن المجاني",
    },
    checkout: {
      title: "بيانات الطلب",
      back: "رجوع للسلة",
      name: "الاسم بالكامل",
      phone: "رقم الموبايل (01xxxxxxxxx)",
      phoneErr: "من فضلك أدخلي رقم موبايل مصري صحيح",
      gov: "المحافظة",
      govPlaceholder: "اختاري المحافظة",
      address: "العنوان بالتفصيل (الشارع، العمارة، الشقة)",
      notes: "ملاحظات (اختياري)",
      payment: "طريقة الدفع",
      cod: "الدفع عند الاستلام",
      wallet: "فودافون كاش / إنستاباي",
      walletHint: "سنتواصل معك لإرسال تفاصيل التحويل.",
      place: "تأكيد الطلب",
      successTitle: "تم استلام طلبك",
      successText: "شكرًا لك! سيتواصل معك فريقنا على رقم الموبايل لتأكيد الطلب وموعد التوصيل.",
      orderNo: "رقم الطلب",
      whatsapp: "أرسلي الطلب عبر واتساب",
      continue: "متابعة التسوق",
    },
    footer: {
      tag: "علم التجدد. جمال هادئ.",
      cols: [
        { h: "تسوّقي", l: ["سيروم", "كريمات", "زيوت", "مجموعات الهدايا"] },
        { h: "الشركة", l: ["قصتنا", "الاستدامة", "وظائف", "اتصلي بنا"] },
        { h: "المساعدة", l: ["الشحن", "الإرجاع", "الأسئلة الشائعة", "الخصوصية"] },
      ],
      rights: "جميع الحقوق محفوظة.",
      contact: "تواصل معنا",
    },
  },
  en: {
    dir: "ltr" as const,
    langSwitch: "عربي",
    nav: { shop: "Shop", story: "Story", ritual: "Ritual", science: "Science", faq: "FAQ", reviews: "Reviews" },
    announce: "Free shipping over EGP 2,000  ·  Cash on delivery  ·  Delivery across Egypt",
    hero: {
      eyebrow: "Regenerative science · Quiet beauty",
      title1: "Skin,",
      title2: "born again",
      text: "REGENVELLE unites cellular-renewal science with pure botanical actives, for considered care that restores balance and radiance.",
      cta: "Discover the collection",
      cta2: "The ritual",
      badge: "Dermatologist tested",
      badgeSub: "Free from synthetic fragrance",
    },
    marquee: ["Cellular renewal", "Botanical actives", "Cruelty-free", "Clean formulas", "72h hydration", "Made with care"],
    story: {
      eyebrow: "Our philosophy",
      title: "Regeneration isn't a promise. It's a science, practiced daily.",
      text: "REGENVELLE was born from a simple belief: skin knows how to heal, it just needs the right support. We formulate with effective concentrations and carefully chosen ingredients that work in harmony with your skin's natural rhythm.",
      stats: [
        { n: "98%", l: "saw more radiant skin" },
        { n: "12", l: "active ingredients only" },
        { n: "0", l: "known irritants" },
      ],
      note: "Results from an 8-week consumer use study.",
    },
    shop: {
      eyebrow: "The collection",
      title: "Regeneration essentials",
      sub: "Four products designed to work together, or beautifully alone.",
      add: "Add to bag",
      added: "Added ✓",
      currency: "EGP",
      details: "Details",
      usage: "How to use",
      close: "Close",
    },
    ritual: {
      eyebrow: "Daily ritual",
      title: "Three steps. A few minutes. A visible difference.",
      steps: [
        { t: "Prep", d: "Begin with Dew Essence on clean skin for instant hydration and perfect preparation." },
        { t: "Renew", d: "Press a few drops of serum upward and outward so it can sink in deeply." },
        { t: "Protect", d: "Seal it all in with Golden Repair Cream to work through the night." },
      ],
    },
    science: {
      eyebrow: "Ingredients",
      title: "Purity, backed by research",
      items: [
        { t: "Collagen peptides", d: "Stimulate collagen production and soften the look of fine lines." },
        { t: "Hyaluronic acid", d: "Three molecular weights for hydration in every layer of skin." },
        { t: "Red algae extract", d: "A potent antioxidant that protects and boosts natural radiance." },
        { t: "5% Niacinamide", d: "Evens tone and fortifies the skin barrier against stressors." },
      ],
    },
    faq: {
      eyebrow: "FAQ",
      title: "Everything you'd like to know",
      items: [
        { q: "How long does delivery take?", a: "2–4 business days in Cairo, Giza and Alexandria, and 3–6 business days for other governorates." },
        { q: "Is cash on delivery available?", a: "Yes, cash on delivery is available in every governorate. You can also pay via Vodafone Cash or InstaPay." },
        { q: "Are the products suitable for sensitive skin?", a: "Our formulas are free from synthetic fragrance and drying alcohol, and dermatologist tested. We still recommend a small patch test first." },
        { q: "What is your return policy?", a: "Unopened products can be exchanged or returned within 14 days of delivery." },
      ],
    },
    reviews: {
      eyebrow: "In their words",
      list: [
        { q: "After just three weeks my skin looks plumper and more luminous. The serum is now non-negotiable.", n: "Menna H.", c: "Cairo" },
        { q: "Finally a brand that believes in simplicity and results. The cream feels luxurious without any heaviness.", n: "Sara A.", c: "Alexandria" },
        { q: "Gorgeous packaging and truly effective products. I recommend it to anyone with sensitive skin.", n: "Yasmin F.", c: "Mansoura" },
      ],
    },
    cta: {
      title: "Join the REGENVELLE world",
      text: "Subscribe for 15% off your first order and exclusive skincare insight.",
      placeholder: "Your email address",
      btn: "Subscribe",
      done: "Thank you for joining! Check your inbox.",
    },
    cart: {
      title: "Your bag",
      empty: "Your bag is currently empty.",
      subtotal: "Subtotal",
      shipping: "Shipping",
      free: "Free",
      total: "Total",
      checkout: "Checkout",
      remove: "Remove",
      freeLeft: (n: number) => `Add EGP ${n} more for free shipping`,
      freeDone: "🎉 Your order qualifies for free shipping",
    },
    checkout: {
      title: "Order details",
      back: "Back to bag",
      name: "Full name",
      phone: "Mobile number (01xxxxxxxxx)",
      phoneErr: "Please enter a valid Egyptian mobile number",
      gov: "Governorate",
      govPlaceholder: "Select governorate",
      address: "Full address (street, building, apartment)",
      notes: "Notes (optional)",
      payment: "Payment method",
      cod: "Cash on delivery",
      wallet: "Vodafone Cash / InstaPay",
      walletHint: "We'll contact you with the transfer details.",
      place: "Place order",
      successTitle: "Order received",
      successText: "Thank you! Our team will call your mobile number to confirm the order and delivery time.",
      orderNo: "Order number",
      whatsapp: "Send order via WhatsApp",
      continue: "Continue shopping",
    },
    footer: {
      tag: "Regenerative science. Quiet beauty.",
      cols: [
        { h: "Shop", l: ["Serums", "Creams", "Oils", "Gift sets"] },
        { h: "Company", l: ["Our story", "Sustainability", "Careers", "Contact"] },
        { h: "Help", l: ["Shipping", "Returns", "FAQ", "Privacy"] },
      ],
      rights: "All rights reserved.",
      contact: "Contact us",
    },
  },
};
