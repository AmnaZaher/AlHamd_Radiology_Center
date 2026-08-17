export const CONTACT = {
  // PLACEHOLDER — replace with the real center details before publishing
  phone: "+201017648434",
  whatsapp: "201017648434",
  facebook: "https://www.facebook.com/share/1CyFCo2U4v/",
  maps: "https://maps.app.goo.gl/7K7h56DwGFq96xuV9",
  mapEmbed: "https://www.google.com/maps?q=25.689608,32.640338&z=16&output=embed",
};

export function waLink(message: string) {
  return `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(message)}`;
}

export type Lang = "ar" | "en";

export type Test = { en: string; ar: string; icon: string };
export type Category = { id: string; en: string; ar: string; icon: string; tests: Test[] };

export const CATEGORIES: Category[] = [
  {
    id: "ultrasound",
    en: "Ultrasound",
    ar: "السونار",
    icon: "waves",
    tests: [
      { en: "Abdominal & Pelvic Ultrasound", ar: "سونار على البطن والحوض", icon: "scan" },
      { en: "Thyroid Ultrasound", ar: "سونار على الغدة", icon: "circle-dot" },
      { en: "Superficial / Soft Tissue Ultrasound", ar: "سونار سطحي", icon: "layers" },
      { en: "Obstetric (Pregnancy) Ultrasound", ar: "سونار حمل", icon: "baby" },
      { en: "Transvaginal Ultrasound", ar: "سونار مهبلي", icon: "stethoscope" },
      { en: "Scrotal Ultrasound", ar: "سونار Scrotal", icon: "scan-search" },
    ],
  },
  {
    id: "doppler",
    en: "Doppler Studies",
    ar: "الدوبلر",
    icon: "activity",
    tests: [
      {
        en: "Bilateral Venous & Arterial Doppler (Both Limbs)",
        ar: "دوبلر على أوردة وشرايين الطرفين",
        icon: "git-fork",
      },
      {
        en: "Right Limb Venous Doppler",
        ar: "دوبلر على أوردة الطرف الأيمن",
        icon: "arrow-up-right",
      },
      { en: "Left Limb Venous Doppler", ar: "دوبلر على أوردة الطرف الأيسر", icon: "arrow-up-left" },
      {
        en: "Right Limb Arterial Doppler",
        ar: "دوبلر على شرايين الطرف الأيمن",
        icon: "arrow-down-right",
      },
      {
        en: "Left Limb Arterial Doppler",
        ar: "دوبلر على شرايين الطرف الأيسر",
        icon: "arrow-down-left",
      },
    ],
  },
  {
    id: "cardio",
    en: "Cardiology Tests",
    ar: "فحوصات القلب",
    icon: "heart-pulse",
    tests: [
      { en: "Echocardiography (Heart Echo)", ar: "إيكو على القلب", icon: "heart" },
      { en: "ECG (Electrocardiogram)", ar: "رسم قلب", icon: "activity" },
      { en: "Holter Monitor (24-hour ECG)", ar: "هولتر للقلب", icon: "timer" },
    ],
  },
];

export const HOURS = [
  {
    en: "Saturday – Thursday",
    ar: "السبت – الخميس",
    time: { en: "9:00 AM – 11:00 PM", ar: "٩ ص – ١١ م" },
  },
  { en: "Friday", ar: "الجمعة", time: { en: "3:00 PM – 11:00 PM", ar: "٣ م – ١١ م" } },
];

export const t = {
  brand: { en: "Al-Hamd Radiology Center", ar: "مركز الحمد للأشعة" },
  nav: {
    home: { en: "Home", ar: "الرئيسية" },
    services: { en: "Services", ar: "الخدمات" },
    why: { en: "Why Us", ar: "لماذا نحن" },
    about: { en: "About", ar: "من نحن" },
    faq: { en: "FAQ", ar: "أسئلة شائعة" },
    contact: { en: "Contact", ar: "تواصل معنا" },
  },
  cta: {
    book: { en: "Book via WhatsApp", ar: "احجز عبر واتساب" },
    call: { en: "Call Now", ar: "اتصل الآن" },
    directions: { en: "Get Directions", ar: "الاتجاهات" },
    bookTest: { en: "Book this test", ar: "احجز هذا الفحص" },
  },
  hero: {
    badge: { en: "Trusted diagnostic imaging", ar: "تشخيص دقيق تثقون به" },
    tagline: { en: "Accurate Imaging, Caring Hands", ar: "دقة في التشخيص، ورعاية تطمئنكم" },
    sub: {
      en: "Ultrasound, Doppler and cardiac studies performed by experienced radiologists on modern equipment — with same-day reports.",
      ar: "سونار ودوبلر وفحوصات قلب على أحدث الأجهزة، بإشراف أطباء أشعة ذوي خبرة، وتقارير في نفس اليوم.",
    },
  },
  badges: [
    { en: "Certified Radiologists", ar: "أطباء أشعة معتمدون", icon: "badge-check" },
    { en: "Same-Day Results", ar: "نتائج في نفس اليوم", icon: "clock" },
    { en: "Modern Equipment", ar: "أجهزة حديثة", icon: "monitor-smartphone" },
    { en: "Clean & Safe", ar: "نظافة وأمان", icon: "shield-check" },
  ],
  services: {
    title: { en: "Services & Tests", ar: "الخدمات والفحوصات" },
    sub: {
      en: "A complete range of imaging and cardiac diagnostics under one roof.",
      ar: "مجموعة متكاملة من فحوصات الأشعة والقلب في مكان واحد.",
    },
  },
  why: {
    title: { en: "Why Choose Us", ar: "لماذا تختار مركز الحمد؟" },
    items: [
      {
        icon: "user-round-check",
        en: "Experienced Radiologists",
        ar: "أطباء أشعة بخبرة طويلة",
        enD: "Reports reviewed by senior consultants you can rely on.",
        arD: "تقارير يراجعها استشاريون أكفاء يمكنكم الاطمئنان إليهم.",
      },
      {
        icon: "cpu",
        en: "Modern Equipment",
        ar: "أجهزة حديثة",
        enD: "High-resolution ultrasound and Doppler systems.",
        arD: "أجهزة سونار ودوبلر عالية الدقة.",
      },
      {
        icon: "zap",
        en: "Fast Results",
        ar: "نتائج سريعة",
        enD: "Most reports are ready the same day.",
        arD: "معظم التقارير جاهزة في نفس اليوم.",
      },
      {
        icon: "armchair",
        en: "Comfortable Waiting Area",
        ar: "مكان انتظار مريح",
        enD: "A calm, family-friendly space with short waiting times.",
        arD: "مكان هادئ ومناسب للعائلات مع وقت انتظار قصير.",
      },
      {
        icon: "wallet",
        en: "Affordable Pricing",
        ar: "أسعار في المتناول",
        enD: "Clear prices with no hidden fees.",
        arD: "أسعار واضحة بدون رسوم مخفية.",
      },
      {
        icon: "sparkles",
        en: "Hygiene & Safety",
        ar: "نظافة ومعايير أمان",
        enD: "Strict sterilization and infection-control standards.",
        arD: "التزام صارم بمعايير التعقيم ومكافحة العدوى.",
      },
    ],
  },
  hours: {
    title: { en: "Working Hours", ar: "مواعيد العمل" },
    note: {
      en: "Walk-ins welcome — booking ahead means less waiting.",
      ar: "نستقبل الحالات بدون حجز، والحجز المسبق يوفّر عليكم وقت الانتظار.",
    },
  },
  about: {
    title: { en: "About Us", ar: "من نحن" },
    body: {
      en: "Al-Hamd Radiology Center was founded with one goal: to make accurate diagnostic imaging accessible, comfortable and affordable for every family in our community. Our team combines years of clinical experience with modern imaging technology to deliver reports doctors trust and patients understand. From the moment you walk in, our staff is here to explain each step, respect your privacy and get you on your way quickly.",
      ar: "تأسس مركز الحمد للأشعة بهدف واحد: أن يكون التشخيص الدقيق متاحاً ومريحاً وبسعر مناسب لكل أسرة. يجمع فريقنا بين سنوات من الخبرة الطبية وأحدث أجهزة التصوير، لنقدّم تقارير يثق بها الأطباء ويفهمها المرضى. ومن أول لحظة تدخلون فيها المركز، يشرح لكم فريقنا كل خطوة ويحافظ على خصوصيتكم وينهي إجراءاتكم بسرعة.",
    },
  },
  team: {
    title: { en: "Our Doctors", ar: "فريق الأطباء" },
    sub: {
      en: "A dedicated team of senior consultants and medical imaging specialists.",
      ar: "نخبة متميزة من كبار الاستشاريين والأخصائيين لتقديم أعلى مستويات الدقة والرعاية.",
    },
    members: [
      {
        en: "Dr. Zaher Hamdan",
        ar: "د. زاهر حمدان",
        specEn: "Senior Consultant - Diagnostic Radiology",
        specAr: "استشاري أول أشعة تشخيصية",
      },
      {
        en: "Dr. Evelin Saber",
        ar: "د. أيفيلين صابر",
        specEn: "Radiology Specialist",
        specAr: "أخصائية أشعة",
      },
      {
        en: "Dr. Mohamed Abdullah",
        ar: "د. محمد عبدالله",
        specEn: "Radiology Specialist",
        specAr: "أخصائي أشعة",
      },
      {
        en: "Dr. Ahmed Talaat",
        ar: "د. أحمد طلعت",
        specEn: "Cardiology Consultant",
        specAr: "استشاري قلب",
      },
    ],
  },
  testimonials: {
    title: { en: "What Patients Say", ar: "آراء المرضى" },
    items: [
      {
        en: "Very organized and the doctor explained everything calmly. I received my report the same day.",
        ar: "مكان منظم جداً والدكتور شرح لي كل حاجة بهدوء، واستلمت التقرير في نفس اليوم.",
      },
      {
        en: "Clean place, short waiting time and reasonable prices. Highly recommended.",
        ar: "المكان نظيف والانتظار قليل والأسعار مناسبة. أنصح به بشدة.",
      },
      {
        en: "They were kind to my mother and helped her through every step of the scan.",
        ar: "تعاملوا مع والدتي بلطف وساعدوها في كل خطوة أثناء الفحص.",
      },
    ],
  },
  faq: {
    title: { en: "Frequently Asked Questions", ar: "الأسئلة الشائعة" },
    items: [
      {
        q: { en: "Do I need an appointment?", ar: "هل أحتاج إلى حجز موعد؟" },
        a: {
          en: "Walk-ins are welcome, but booking on WhatsApp is recommended to reduce your waiting time.",
          ar: "نستقبل الحالات بدون موعد، لكن ننصح بالحجز عبر واتساب لتقليل وقت الانتظار.",
        },
      },
      {
        q: {
          en: "Do I need to fast before an abdominal ultrasound?",
          ar: "هل أصوم قبل سونار البطن؟",
        },
        a: {
          en: "Yes — please avoid food for 6–8 hours before the scan. Water is allowed.",
          ar: "نعم، يُفضّل الامتناع عن الطعام من ٦ إلى ٨ ساعات قبل الفحص، مع السماح بشرب الماء.",
        },
      },
      {
        q: { en: "How long do results take?", ar: "كم يستغرق ظهور النتيجة؟" },
        a: {
          en: "Most reports are ready within the same day; some studies are handed over immediately after the scan.",
          ar: "معظم التقارير جاهزة في نفس اليوم، وبعض الفحوصات تُسلّم فور الانتهاء منها.",
        },
      },
      {
        q: { en: "Do you accept insurance?", ar: "هل تتعاملون مع شركات التأمين؟" },
        a: {
          en: "We work with several insurance providers. Please contact us on WhatsApp to confirm your plan.",
          ar: "نتعامل مع عدد من شركات التأمين، برجاء التواصل معنا عبر واتساب للتأكد من تغطية تأمينكم.",
        },
      },
      {
        q: { en: "Can a family member come with me?", ar: "هل يمكن لأحد أفراد أسرتي مرافقتي؟" },
        a: {
          en: "Yes, one companion may accompany you during the examination.",
          ar: "نعم، يُسمح بمرافق واحد أثناء الفحص.",
        },
      },
      {
        q: { en: "What should I bring?", ar: "ماذا أحضر معي؟" },
        a: {
          en: "Bring your ID, your doctor's request and any previous scans or reports.",
          ar: "أحضر معك بطاقة الهوية وطلب الطبيب وأي فحوصات أو تقارير سابقة.",
        },
      },
    ],
  },
  booking: {
    title: { en: "Book an Appointment", ar: "احجز موعدك" },
    sub: {
      en: "Fill in your details and we'll open WhatsApp with your request ready to send.",
      ar: "املأ بياناتك وسنفتح لك واتساب برسالة الحجز جاهزة للإرسال.",
    },
    name: { en: "Full name", ar: "الاسم بالكامل" },
    phone: { en: "Phone number", ar: "رقم الهاتف" },
    test: { en: "Preferred test", ar: "الفحص المطلوب" },
    date: { en: "Preferred date & time", ar: "التاريخ والوقت المفضل" },
    notes: { en: "Notes (optional)", ar: "ملاحظات (اختياري)" },
    submit: { en: "Send via WhatsApp", ar: "أرسل عبر واتساب" },
  },
  contact: {
    title: { en: "Location & Contact", ar: "العنوان والتواصل" },
    address: {
      en: "Luxor: Television St., entrance of El-Marwa Hotel St., next to Jasmine Stores",
      ar: "الأقصر: شارع التليفزيون، أول شارع فندق المروة، بجوار محلات جاسمين",
    },
    phoneLabel: { en: "Phone / WhatsApp", ar: "الهاتف / واتساب" },
  },
  footer: {
    desc: {
      en: "A modern radiology center for ultrasound, Doppler and cardiac diagnostics.",
      ar: "مركز أشعة حديث للسونار والدوبلر وفحوصات القلب.",
    },
    links: { en: "Quick links", ar: "روابط سريعة" },
    rights: { en: "All rights reserved.", ar: "جميع الحقوق محفوظة." },
  },
};
