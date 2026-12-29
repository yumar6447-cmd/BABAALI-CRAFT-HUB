export type Locale = "en" | "ha" | "ar";

export interface Dictionary {
  dir: "ltr" | "rtl";
  langName: string;
  nav: {
    academy: string;
    market: string;
    pro: string;
    print: string;
    community: string;
    dashboard: string;
    signIn: string;
    getStarted: string;
  };
  hero: {
    badge: string;
    title: string;
    tagline: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
  };
  divisions: {
    heading: string;
    subheading: string;
    explore: string;
  };
  footer: {
    sampleNotice: string;
    rights: string;
  };
}

export const dictionaries: Record<Locale, Dictionary> = {
  en: {
    dir: "ltr",
    langName: "English",
    nav: {
      academy: "Academy",
      market: "Market",
      pro: "Pro",
      print: "Print",
      community: "Community",
      dashboard: "Dashboards",
      signIn: "Sign In",
      getStarted: "Join Free",
    },
    hero: {
      badge: "Global Creative Ecosystem · Launching in Nigeria",
      title: "BabaAli CraftHub",
      tagline: "Learn. Create. Showcase. Sell. Grow.",
      subtitle:
        "One interconnected platform uniting practical skills training, multi-vendor commerce, verified freelancers, custom print manufacturing, and a global creative community.",
      ctaPrimary: "Explore Academy",
      ctaSecondary: "Browse Market",
    },
    divisions: {
      heading: "Five Interconnected Divisions",
      subheading: "Everything a creator, student, buyer, seller, or business needs — built on one trusted account.",
      explore: "Explore division",
    },
    footer: {
      sampleNotice: "Development preview — sample catalogue records are clearly labelled. No live payments are processed yet.",
      rights: "© 2026 BabaAli CraftHub (BCH). All rights reserved.",
    },
  },
  ha: {
    dir: "ltr",
    langName: "Hausa",
    nav: {
      academy: "Makaranta",
      market: "Kasuwa",
      pro: "Kwararru",
      print: "Buga",
      community: "Al'umma",
      dashboard: "Allon Aiki",
      signIn: "Shiga",
      getStarted: "Yi Rajista",
    },
    hero: {
      badge: "Halin Kirkira na Duniya · Farawa daga Najeriya",
      title: "BabaAli CraftHub",
      tagline: "Koya. Kirkiro. Nuna. Sayar. Girma.",
      subtitle:
        "Dandali daya mai hade da koyon sana'a, kasuwar masu siyarwa da yawa, hayar kwararru, bugawa na musamman, da al'ummar masu kirkira.",
      ctaPrimary: "Binciki Makaranta",
      ctaSecondary: "Shiga Kasuwa",
    },
    divisions: {
      heading: "Sassan Kasuwanci Biyar Masu Hadewa",
      subheading: "Duk abin da dalibi, mai siyarwa, mai siya, ko kamfani ke bukata a karkashin asusu daya.",
      explore: "Bude sashe",
    },
    footer: {
      sampleNotice: "Tsarin gwaji — bayanan samfuri an yi musu alama. Ba a karbar kudi na gaske a yanzu ba.",
      rights: "© 2026 BabaAli CraftHub (BCH). An kiyaye dukkan hakkoki.",
    },
  },
  ar: {
    dir: "rtl",
    langName: "العربية",
    nav: {
      academy: "الأكاديمية",
      market: "السوق",
      pro: "المحترفون",
      print: "الطباعة",
      community: "المجتمع",
      dashboard: "لوحات التحكم",
      signIn: "تسجيل الدخول",
      getStarted: "انضم مجاناً",
    },
    hero: {
      badge: "منظومة إبداعية عالمية · الانطلاق من نيجيريا",
      title: "بابا علي كرافت هب",
      tagline: "تعلّم. ابتكر. اعرض. بِع. انمُ.",
      subtitle:
        "منصة متكاملة تجمع بين التعليم المهني، والتجارة متعددة البائعين، وتوظيف المحترفين، والطباعة المخصصة، ومجتمع المبدعين العالمي.",
      ctaPrimary: "استكشف الأكاديمية",
      ctaSecondary: "تصفّح السوق",
    },
    divisions: {
      heading: "خمسة أقسام مترابطة",
      subheading: "كل ما يحتاجه المتعلّم أو البائع أو المشتري أو صاحب المشروع ضمن حساب واحد موثوق.",
      explore: "استكشف القسم",
    },
    footer: {
      sampleNotice: "نسخة تطوير — البيانات المعروضة هي عينات تجريبية ولا توجد مدفوعات حقيقية بعد.",
      rights: "© 2026 BabaAli CraftHub (BCH). جميع الحقوق محفوظة.",
    },
  },
};
