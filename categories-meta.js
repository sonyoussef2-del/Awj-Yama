const INITIAL_CATEGORIES_SPEC = [
  {
    "id": 1,
    "slug": "ancient-civilizations",
    "group": "general",
    "name": "الحضارات القديمة",
    "emoji": "🏛️",
    "desc": "إنجازات وعمارة وفنون الحضارات الإنسانية القديمة.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 2,
    "slug": "modern-history",
    "group": "general",
    "name": "التاريخ الحديث",
    "emoji": "📜",
    "desc": "معاهدات وتحولات واكتشافات العصر الحديث والمعاصر.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 3,
    "slug": "one-piece",
    "group": "anime",
    "name": "ون بيس",
    "emoji": "☠️",
    "desc": "أسئلة حول أحداث وشخصيات وقدرات ون بيس.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 4,
    "slug": "naruto",
    "group": "anime",
    "name": "ناروتو",
    "emoji": "🍥",
    "desc": "أسئلة حول قرى وشخصيات وتقنيات ناروتو.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 5,
    "slug": "attack-on-titan",
    "group": "anime",
    "name": "هجوم العمالقة",
    "emoji": "⚔️",
    "desc": "أسئلة حول الأسوار والفرق والعمالقة في هجوم العمالقة.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 6,
    "slug": "quran",
    "group": "religion",
    "name": "القرآن الكريم",
    "emoji": "📖",
    "desc": "أسئلة في سور وآيات وقصص القرآن الكريم.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 7,
    "slug": "football",
    "group": "sports",
    "name": "كرة القدم",
    "emoji": "⚽",
    "desc": "أسئلة حول البطولات والمنتخبات والأندية واللاعبين.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 8,
    "slug": "anime",
    "group": "anime",
    "name": "الأنمي",
    "emoji": "🎌",
    "desc": "أسئلة متنوعة حول أشهر سلاسل وشخصيات الأنمي.",
    "stats": {
      "easy": 60,
      "medium": 60,
      "hard": 60,
      "total": 180
    }
  },
  {
    "id": 9,
    "slug": "video-games",
    "group": "games",
    "name": "ألعاب الفيديو",
    "emoji": "🎮",
    "desc": "أسئلة حول أشهر الألعاب والشخصيات والاستوديوهات والعوالم.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 10,
    "slug": "dragon-ball",
    "group": "anime",
    "name": "دراغون بول",
    "emoji": "🐉",
    "desc": "أسئلة حول شخصيات وتحولات وتقنيات عالم دراغون بول.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 11,
    "slug": "black-clover",
    "group": "anime",
    "name": "بلاك كلوفر",
    "emoji": "🍀",
    "desc": "أسئلة حول فرسان السحر والغريموار وشخصيات بلاك كلوفر.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 12,
    "slug": "undertale",
    "group": "games",
    "name": "أندرتيل",
    "emoji": "💛",
    "desc": "أسئلة حول شخصيات وعوالم ومسارات لعبة Undertale.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 13,
    "slug": "real-madrid",
    "group": "sports",
    "name": "ريال مدريد",
    "emoji": "👑",
    "desc": "أسئلة حول تاريخ وبطولات ولاعبي نادي ريال مدريد.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 14,
    "slug": "detective-conan",
    "group": "anime",
    "name": "المحقق كونان",
    "emoji": "🕵️",
    "desc": "أسئلة حول شخصيات وقضايا وأسرار أنمي ومانغا Detective Conan.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 15,
    "slug": "elden-ring",
    "group": "games",
    "name": "إلدن رينغ",
    "emoji": "⚔️",
    "desc": "أسئلة حول عالم الأراضي الوسطى وزعماء وقصة لعبة Elden Ring.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 16,
    "slug": "death-note",
    "group": "anime",
    "name": "ديث نوت",
    "emoji": "📓",
    "desc": "أسئلة حول مذكرة الموت وصراع الذكاء بين لايت وإل والشينيغامي.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 17,
    "slug": "demon-slayer",
    "group": "anime",
    "name": "قاتل الشياطين",
    "emoji": "🗡️",
    "desc": "أسئلة حول فيلق قتلة الشياطين وأساليب التنفس والهاشيرا والأقمار العليا.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 18,
    "slug": "jujutsu-kaisen",
    "group": "anime",
    "name": "جوجوتسو كايسن",
    "emoji": "👁️",
    "desc": "أسئلة حول مستعملي الطاقة الملعونة وتوسيع المجال واللعنات الخاصة.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 19,
    "slug": "hunter-x-hunter",
    "group": "anime",
    "name": "هنتر × هنتر",
    "emoji": "🎯",
    "desc": "أسئلة حول اختبار الصيادين وفئات النين وعصابة العناكب ونمل الكيميرا.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 20,
    "slug": "bleach",
    "group": "anime",
    "name": "بليتش",
    "emoji": "⚔️",
    "desc": "أسئلة حول مجتمع الأرواح والغوتي 13 والزانباكتو والبانكاي والإسبادا.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 21,
    "slug": "my-hero-academia",
    "group": "anime",
    "name": "ماي هيرو أكاديميا",
    "emoji": "🦸",
    "desc": "أسئلة حول أكاديمية يو إيه والقدرات الخارقة والأبطال المحترفين.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 22,
    "slug": "fullmetal-alchemist",
    "group": "anime",
    "name": "فول ميتال ألكيميست",
    "emoji": "⚗️",
    "desc": "أسئلة حول الكيمياء والتبادل المتكافئ والأخوين إلريك والهومونكولوس.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 23,
    "slug": "tokyo-ghoul",
    "group": "anime",
    "name": "طوكيو غول",
    "emoji": "👹",
    "desc": "أسئلة حول عالم الغيلان ومنظمة CCG وشخصيات طوكيو غول.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 24,
    "slug": "sword-art-online",
    "group": "anime",
    "name": "سورد آرت أونلاين",
    "emoji": "🎮",
    "desc": "أسئلة حول آينكراد والواقع الافتراضي وكيريتو وأسونا.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 25,
    "slug": "one-punch-man",
    "group": "anime",
    "name": "ون بنش مان",
    "emoji": "👊",
    "desc": "أسئلة حول سايتاما وجمعية الأبطال وتصنيفات التهديد والوحوش.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 26,
    "slug": "spy-x-family",
    "group": "anime",
    "name": "سباي × فاميلي",
    "emoji": "🕵️",
    "desc": "أسئلة حول عائلة فورجر وعملية ستريكس وأكاديمية إيدن.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 27,
    "slug": "haikyuu",
    "group": "anime",
    "name": "هايكيو",
    "emoji": "🏐",
    "desc": "أسئلة حول فريق كاراسونو ومباريات كرة الطائرة وشخصيات هايكيو.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 28,
    "slug": "vinland-saga",
    "group": "anime",
    "name": "فينلاند ساغا",
    "emoji": "🛡️",
    "desc": "أسئلة حول رحلة ثورفين والفايكنغ والأحداث التاريخية في فينلاند ساغا.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 29,
    "slug": "jojo",
    "group": "anime",
    "name": "مغامرات جوجو العجيبة",
    "emoji": "⭐",
    "desc": "أسئلة حول عائلة جوستار والستاند والهامون وأجزاء جوجو.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 30,
    "slug": "chainsaw-man",
    "group": "anime",
    "name": "رجل المنشار",
    "emoji": "🪚",
    "desc": "أسئلة حول دينجي وبوتشيتا ومكتب الأمن العام والشياطين.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 31,
    "slug": "blue-lock",
    "group": "anime",
    "name": "بلو لوك",
    "emoji": "⚽",
    "desc": "أسئلة حول مشروع بلو لوك لصناعة أعظم مهاجم ياباني وشخصياته.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 32,
    "slug": "steins-gate",
    "group": "anime",
    "name": "شتاينز غيت",
    "emoji": "⏳",
    "desc": "أسئلة حول السفر عبر الزمن ومختبر الأدوات المستقبلية وخطوط العالم.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 33,
    "slug": "code-geass",
    "group": "anime",
    "name": "كود غياس",
    "emoji": "♟️",
    "desc": "أسئلة حول لولوش والفرسان السود وقوة الغياس وإمبراطورية بريطانيا.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 34,
    "slug": "mob-psycho-100",
    "group": "anime",
    "name": "موب سايكو 100",
    "emoji": "🔮",
    "desc": "أسئلة حول شيغيو كاغياما والقوى الذهنية ومكتب ريغين.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 35,
    "slug": "fairy-tail",
    "group": "anime",
    "name": "فيري تيل",
    "emoji": "🔥",
    "desc": "أسئلة حول نقابة فيري تيل وقاتلي التنانين وسحرة مملكة فيوري.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 36,
    "slug": "seerah",
    "group": "religion",
    "name": "السيرة النبوية",
    "emoji": "🕌",
    "desc": "أحداث ومحطات ومواقف من سيرة النبي محمد ﷺ.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 37,
    "slug": "companions",
    "group": "religion",
    "name": "الصحابة الكرام",
    "emoji": "☪️",
    "desc": "سير ومناقب وألقاب الصحابة رضي الله عنهم.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 38,
    "slug": "prophets-stories",
    "group": "religion",
    "name": "قصص الأنبياء",
    "emoji": "🌙",
    "desc": "أخبار ومعجزات الأنبياء والرسل عليهم السلام.",
    "stats": {
      "easy": 82,
      "medium": 82,
      "hard": 82,
      "total": 246
    }
  },
  {
    "id": 39,
    "slug": "islamic-history",
    "group": "religion",
    "name": "التاريخ الإسلامي",
    "emoji": "🏰",
    "desc": "الخلافة والدول والفتوحات والتحولات الكبرى في التاريخ الإسلامي.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 40,
    "slug": "islamic-battles",
    "group": "religion",
    "name": "الغزوات والمعارك الإسلامية",
    "emoji": "🛡️",
    "desc": "أبرز الغزوات والمعارك الفاصلة وقادتها وأحداثها.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 41,
    "slug": "islamic-fiqh",
    "group": "religion",
    "name": "الفقه والعبادات",
    "emoji": "📿",
    "desc": "أحكام الصلاة والزكاة والصيام والحج والمعاملات الأساسية.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 42,
    "slug": "quran-surahs",
    "group": "religion",
    "name": "سور وآيات قرآنية",
    "emoji": "✨",
    "desc": "أسباب النزول وأسماء السور وفضائل الآيات وموضوعاتها.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 43,
    "slug": "islamic-scholars",
    "group": "religion",
    "name": "علماء المسلمين",
    "emoji": "📚",
    "desc": "إسهامات علماء الحديث والفقه والطب والفلك والرياضيات.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 44,
    "slug": "islamic-landmarks",
    "group": "religion",
    "name": "المساجد والمعالم الإسلامية",
    "emoji": "🕋",
    "desc": "المساجد التاريخية والحرمين الشريفين والمعالم الإسلامية العريقة.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 45,
    "slug": "ramadan-hajj",
    "group": "religion",
    "name": "رمضان والحج والعمرة",
    "emoji": "🌙",
    "desc": "مناسك الحج والعمرة وشعائر وأحداث شهر رمضان المبارك.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 46,
    "slug": "world-cup",
    "group": "sports",
    "name": "كأس العالم",
    "emoji": "🏆",
    "desc": "تاريخ المونديال وأبطاله وهدافوه ونهائياته الخالدة.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 47,
    "slug": "champions-league",
    "group": "sports",
    "name": "دوري أبطال أوروبا",
    "emoji": "⭐",
    "desc": "بطولة الأندية الأعرق في أوروبا وأرقامها القياسية.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 48,
    "slug": "saudi-pro-league",
    "group": "sports",
    "name": "الدوري السعودي للمحترفين",
    "emoji": "🇸🇦",
    "desc": "أندية وهدافو وتاريخ دوري روشن السعودي للمحترفين.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 49,
    "slug": "barcelona",
    "group": "sports",
    "name": "نادي برشلونة",
    "emoji": "🔵",
    "desc": "تاريخ وبطولات ونجوم نادي برشلونة الإسباني.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 50,
    "slug": "premier-league",
    "group": "sports",
    "name": "الدوري الإنجليزي الممتاز",
    "emoji": "🦁",
    "desc": "أندية وألقاب وأرقام البريميرليغ الإنجليزي.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 51,
    "slug": "al-hilal",
    "group": "sports",
    "name": "نادي الهلال السعودي",
    "emoji": "💙",
    "desc": "بطولات وتاريخ وأساطير نادي الهلال زعيم آسيا.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 52,
    "slug": "al-nassr",
    "group": "sports",
    "name": "نادي النصر السعودي",
    "emoji": "💛",
    "desc": "تاريخ وإنجازات ونجوم نادي النصر العالمي.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 53,
    "slug": "football-legends",
    "group": "sports",
    "name": "أساطير كرة القدم",
    "emoji": "👟",
    "desc": "أعظم اللاعبين والمدربين الذين صنعوا تاريخ المستديرة.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 54,
    "slug": "basketball-nba",
    "group": "sports",
    "name": "كرة السلة والـ NBA",
    "emoji": "🏀",
    "desc": "قواعد كرة السلة وفرق وأساطير دوري الـ NBA.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 55,
    "slug": "olympics-sports",
    "group": "sports",
    "name": "الألعاب الأولمبية والرياضات",
    "emoji": "🏅",
    "desc": "الدورات الأولمبية والتنس والفورمولا 1 والرياضات المتنوعة.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 56,
    "slug": "minecraft",
    "group": "games",
    "name": "ماينكرافت",
    "emoji": "⛏️",
    "desc": "عوالم ووحوش وصناعة وأسرار لعبة Minecraft.",
    "stats": {
      "easy": 60,
      "medium": 60,
      "hard": 60,
      "total": 180
    }
  },
  {
    "id": 57,
    "slug": "gta-series",
    "group": "games",
    "name": "جراند ثفت أوتو (GTA)",
    "emoji": "🚗",
    "desc": "مدن وشخصيات وأحداث سلسلة Grand Theft Auto.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 58,
    "slug": "god-of-war",
    "group": "games",
    "name": "غود أوف وور",
    "emoji": "🪓",
    "desc": "رحلة كريتوس وأتريوس في الأساطير اليونانية والإسكندنافية.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 59,
    "slug": "resident-evil",
    "group": "games",
    "name": "ريزيدنت إيفل",
    "emoji": "☣️",
    "desc": "شخصيات وفيروسات ووحوش سلسلة الرعب Resident Evil.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 60,
    "slug": "dark-souls",
    "group": "games",
    "name": "العاب السولز",
    "emoji": "🔥",
    "desc": "ألعاب فروم سوفتوير الكلاسيكية: دارك سولز وبلودبورن وسيكيرو.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 61,
    "slug": "zelda-series",
    "group": "games",
    "name": "أسطورة زيلدا",
    "emoji": "🗡️",
    "desc": "مملكة هايرول ولينك والأميرة زيلدا عبر أجزاء السلسلة.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 62,
    "slug": "red-dead",
    "group": "games",
    "name": "ريد ديد ريدمبشن",
    "emoji": "🤠",
    "desc": "عصابة داتش وآرثر مورغان وجون مارستون في الغرب المتوحش.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 63,
    "slug": "fortnite-pubg",
    "group": "games",
    "name": "ألعاب الباتل رويال",
    "emoji": "🎯",
    "desc": "فورتنايت وببجي وأبيكس ليجندز وأشهر ألعاب البقاء التنافسية.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 64,
    "slug": "call-of-duty",
    "group": "games",
    "name": "كول أوف ديوتي",
    "emoji": "🎖️",
    "desc": "شخصيات وخرائط وقصص سلسلة التصويب Call of Duty.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 65,
    "slug": "hollow-knight",
    "group": "games",
    "name": " ألعاب الإندي",
    "emoji": "🦋",
    "desc": "هولو نايت وسيلست وستارديو فالي وأشهر ألعاب المطورين المستقلين.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 66,
    "slug": "saudi-history",
    "group": "general",
    "name": "تاريخ السعودية",
    "emoji": "🇸🇦",
    "desc": "الدولة السعودية الأولى والثانية وتوحيد المملكة ومشاريعها.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 67,
    "slug": "saudi-cities",
    "group": "general",
    "name": "مدن ومناطق السعودية",
    "emoji": "🏙️",
    "desc": "المناطق الثلاث عشرة وأشهر المدن والمعالم في المملكة.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 68,
    "slug": "saudi-culture",
    "group": "general",
    "name": "التراث والثقافة السعودية",
    "emoji": "☕",
    "desc": "القهوة السعودية والعرضة والفنون الشعبية والموروث الأصيل.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 69,
    "slug": "world-capitals",
    "group": "general",
    "name": "عواصم العالم",
    "emoji": "🌆",
    "desc": "عواصم الدول العربية والعالمية عبر القارات الخمس.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 70,
    "slug": "world-geography",
    "group": "general",
    "name": "الجغرافيا والمعالم الطبيعية",
    "emoji": "🌍",
    "desc": "الأنهار والجبال والمضائق والصحارى والظواهر الطبيعية.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 71,
    "slug": "world-flags",
    "group": "general",
    "name": "أعلام ودول العالم",
    "emoji": "🚩",
    "desc": "رموز وألوان ودلالات أعلام دول العالم ومعلوماتها.",
    "stats": {
      "easy": 80,
      "medium": 80,
      "hard": 80,
      "total": 240
    }
  },
  {
    "id": 72,
    "slug": "space-astronomy",
    "group": "general",
    "name": "الفضاء والفلك",
    "emoji": "🪐",
    "desc": "المجموعة الشمسية والكواكب والمجرات ورحلات الفضاء.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 73,
    "slug": "human-body",
    "group": "general",
    "name": "جسم الإنسان والطب",
    "emoji": "🫀",
    "desc": "أعضاء وأجهزة جسم الإنسان وحقائق طبية وصحية عامة.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 74,
    "slug": "animals-nature",
    "group": "general",
    "name": "عالم الحيوانات والطبيعة",
    "emoji": "🦁",
    "desc": "الحيوانات البرية والطيور والزواحف وقدراتها الفريدة.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 75,
    "slug": "marine-life",
    "group": "general",
    "name": "عالم البحار والمحيطات",
    "emoji": "🐋",
    "desc": "المحيطات والكائنات البحرية والشعاب المرجانية وأعماق البحر.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 76,
    "slug": "physics-chemistry",
    "group": "general",
    "name": "الفيزياء والكيمياء",
    "emoji": "⚛️",
    "desc": "القوانين الفيزيائية والجدول الدوري والعناصر والتفاعلات.",
    "stats": {
      "easy": 38,
      "medium": 38,
      "hard": 38,
      "total": 114
    }
  },
  {
    "id": 77,
    "slug": "inventions-discoveries",
    "group": "general",
    "name": "الاختراعات والاكتشافات",
    "emoji": "💡",
    "desc": "أبرز الاختراعات العلمية ومخترعوها وتاريخ ابتكارها.",
    "stats": {
      "easy": 38,
      "medium": 38,
      "hard": 38,
      "total": 114
    }
  },
  {
    "id": 78,
    "slug": "tech-ai",
    "group": "general",
    "name": "التقنية والذكاء الاصطناعي",
    "emoji": "🤖",
    "desc": "الحوسبة والإنترنت والبرمجة وتطبيقات الذكاء الاصطناعي.",
    "stats": {
      "easy": 38,
      "medium": 38,
      "hard": 38,
      "total": 114
    }
  },
  {
    "id": 79,
    "slug": "cars-motors",
    "group": "general",
    "name": "عالم السيارات والمحركات",
    "emoji": "🏎️",
    "desc": "شركات السيارات وشعاراتها وطرازاتها وتقنيات المحركات.",
    "stats": {
      "easy": 38,
      "medium": 38,
      "hard": 38,
      "total": 114
    }
  },
  {
    "id": 80,
    "slug": "arabic-language",
    "group": "general",
    "name": "اللغة العربية والنحو",
    "emoji": "📝",
    "desc": "قواعد النحو والصرف والبلاغة والمفردات العربية الأصيلة.",
    "stats": {
      "easy": 38,
      "medium": 38,
      "hard": 38,
      "total": 114
    }
  },
  {
    "id": 81,
    "slug": "arabic-poetry",
    "group": "general",
    "name": "الشعر والأدب العربي",
    "emoji": "✒️",
    "desc": "فحول الشعراء والمعلقات والدواوين والأدب العربي الخالد.",
    "stats": {
      "easy": 38,
      "medium": 38,
      "hard": 38,
      "total": 114
    }
  },
  {
    "id": 82,
    "slug": "movies-cinema",
    "group": "series",
    "name": "السينما والأفلام العالمية",
    "emoji": "🎬",
    "desc": "روائع الأفلام والمخرجون وجوائز الأوسكار وشخصيات السينما.",
    "stats": {
      "easy": 38,
      "medium": 38,
      "hard": 38,
      "total": 114
    }
  },
  {
    "id": 83,
    "slug": "world-food",
    "group": "general",
    "name": "الأكلات الشعبية والمطبخ العالمي",
    "emoji": "🍲",
    "desc": "أشهر الأطباق السعودية والعربية والعالمية ومكوناتها.",
    "stats": {
      "easy": 38,
      "medium": 38,
      "hard": 38,
      "total": 114
    }
  },
  {
    "id": 84,
    "slug": "brands-economy",
    "group": "general",
    "name": "الشركات والعلامات التجارية",
    "emoji": "🏢",
    "desc": "نشأة أشهر الشركات العالمية ومؤسسوها والعملات والاقتصاد.",
    "stats": {
      "easy": 38,
      "medium": 38,
      "hard": 38,
      "total": 114
    }
  },
  {
    "id": 85,
    "slug": "riddles-logic",
    "group": "general",
    "name": "الألغاز والذكاء والمنطق",
    "emoji": "🧩",
    "desc": "ألغاز ذهنية ذكية ومسائل منطقية سريعة وممتعة.",
    "stats": {
      "easy": 38,
      "medium": 38,
      "hard": 38,
      "total": 114
    }
  },
  {
    "id": 86,
    "slug": "mothers-of-believers",
    "group": "religion",
    "name": "أمهات المؤمنين",
    "emoji": "🌺",
    "desc": "سير ومناقب زوجات النبي محمد ﷺ رضي الله عنهن.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 87,
    "slug": "hadith-sunnah",
    "group": "religion",
    "name": "الحديث الشريف والسنة",
    "emoji": "📗",
    "desc": "مصنفات الحديث الشريف وأشهر الرواة ومصطلح الحديث.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 88,
    "slug": "aqeedah-tawheed",
    "group": "religion",
    "name": "العقيدة وأركان الإيمان",
    "emoji": "🕋",
    "desc": "أركان الإيمان الستة وأصول العقيدة الإسلامية وأسماء الله الحسنى.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 89,
    "slug": "tabiun-righteous",
    "group": "religion",
    "name": "التابعون والصالحون",
    "emoji": "🌿",
    "desc": "سير أعلام التابعين والفقهاء والزهاد عبر التاريخ الإسلامي.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 90,
    "slug": "islamic-andalus",
    "group": "religion",
    "name": "الأندلس وحضارتها",
    "emoji": "🏛️",
    "desc": "تاريخ الأندلس ومدنها العريقة وعلماؤها وعمرانها الفريد.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 91,
    "slug": "quran-animals",
    "group": "religion",
    "name": "حيوانات ذُكرت في القرآن",
    "emoji": "🐪",
    "desc": "الحيوانات والطيور والحشرات التي ورد ذكرها وقصصها في القرآن الكريم.",
    "stats": {
      "easy": 60,
      "medium": 60,
      "hard": 60,
      "total": 180
    }
  },
  {
    "id": 92,
    "slug": "quran-women",
    "group": "religion",
    "name": "نساء ذُكرن في القرآن",
    "emoji": "🌼",
    "desc": "الشخصيات النسائية والقصص المذكورة في القرآن الكريم.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 93,
    "slug": "islamic-ethics",
    "group": "religion",
    "name": "الأخلاق والآداب الإسلامية",
    "emoji": "🤍",
    "desc": "القيم الإسلامية والآداب النبوية في التعامل والسلوك اليومي.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 94,
    "slug": "islamic-caliphs",
    "group": "religion",
    "name": "الخلفاء الراشدون",
    "emoji": "⚖️",
    "desc": "سير وأحداث وإنجازات الخلفاء الراشدين الأربعة رضي الله عنهم.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 95,
    "slug": "islamic-months",
    "group": "religion",
    "name": "الأشهر الهجرية والمناسبات",
    "emoji": "🌙",
    "desc": "ترتيب الأشهر الهجرية والأشهر الحرم وأهم أيام التقويم الإسلامي.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 96,
    "slug": "quran-numbers",
    "group": "religion",
    "name": "أرقام وأعداد في القرآن",
    "emoji": "🔢",
    "desc": "الأرقام والأعداد المذكورة في آيات وقصص القرآن الكريم.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 97,
    "slug": "islamic-cities",
    "group": "religion",
    "name": "مدن إسلامية تاريخية",
    "emoji": "🕌",
    "desc": "حواضر الإسلام العريقة مثل القيروان وسمرقند وبخارى والفسطاط.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 98,
    "slug": "quran-parables",
    "group": "religion",
    "name": "قصص وأمثال قرآنية",
    "emoji": "💡",
    "desc": "العبر والأمثال المضروبة في القرآن الكريم وقصص الأمم السابقة.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 99,
    "slug": "duaa-adhkar",
    "group": "religion",
    "name": "الأدعية والأذكار المأثورة",
    "emoji": "🤲",
    "desc": "الأدعية القرآنية والنبوية وأذكار الصباح والمساء والمناسبات.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 100,
    "slug": "ottoman-abbasid",
    "group": "religion",
    "name": "الخلافة العباسية والعثمانية",
    "emoji": "🏰",
    "desc": "أبرز خلفاء وسلاطين وأحداث العصرين العباسي والعثماني.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 101,
    "slug": "al-ittihad",
    "group": "sports",
    "name": "نادي الاتحاد السعودي",
    "emoji": "🖤",
    "desc": "تاريخ وبطولات ونجوم نادي الاتحاد عميد الأندية السعودية.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 102,
    "slug": "al-ahli-saudi",
    "group": "sports",
    "name": "النادي الأهلي السعودي",
    "emoji": "💚",
    "desc": "تاريخ وبطولات وأساطير النادي الأهلي السعودي قلعة الكؤوس.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 103,
    "slug": "saudi-national-team",
    "group": "sports",
    "name": "المنتخب السعودي",
    "emoji": "🇸🇦",
    "desc": "تاريخ الأخضر السعودي ومشاركاته المونديالية وألقابه الآسيوية.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 104,
    "slug": "la-liga",
    "group": "sports",
    "name": "الدوري الإسباني",
    "emoji": "🇪🇸",
    "desc": "تاريخ الليغا الإسبانية وأنديتها وهدافوها وأرقامها القياسية.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 105,
    "slug": "serie-a",
    "group": "sports",
    "name": "الدوري الإيطالي",
    "emoji": "🇮🇹",
    "desc": "تاريخ الكالتشيو الإيطالي وأنديته العريقة وأبرز نجومه.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 106,
    "slug": "bundesliga",
    "group": "sports",
    "name": "الدوري الألماني",
    "emoji": "🇩🇪",
    "desc": "تاريخ البوندسليغا الألمانية وفرقها وهدافوها وأرقامها القياسية.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 107,
    "slug": "liverpool-fc",
    "group": "sports",
    "name": "نادي ليفربول",
    "emoji": "🔴",
    "desc": "تاريخ الريدز وملعب أنفيلد وبطولاته الأوروبية والمحلية.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 108,
    "slug": "manchester-united",
    "group": "sports",
    "name": "مانشستر يونايتد",
    "emoji": "👹",
    "desc": "تاريخ الشياطين الحمر ومسرح الأحلام وأساطيره الخالدة.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 109,
    "slug": "manchester-city",
    "group": "sports",
    "name": "مانشستر سيتي",
    "emoji": "🩵",
    "desc": "مسيرة السيتيزنز ونجومه وحقبته الذهبية في إنجلترا وأوروبا.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 110,
    "slug": "bayern-munich",
    "group": "sports",
    "name": "بايرن ميونخ",
    "emoji": "🏟️",
    "desc": "تاريخ العملاق البافاري وبطولاته الأوروبية وأبرز نجومه.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 111,
    "slug": "ac-milan-inter",
    "group": "sports",
    "name": "قطبا ميلانو (ميلان والإنتر)",
    "emoji": "⚫",
    "desc": "تاريخ ديربي الغضب وإنجازات إيه سي ميلان وإنتر ميلان.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 112,
    "slug": "euro-cup",
    "group": "sports",
    "name": "كأس أمم أوروبا (اليورو)",
    "emoji": "🏆",
    "desc": "تاريخ بطولة أمم أوروبا للمنتخبات وأبطالها وأبرز نجومها.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 113,
    "slug": "afc-asian-cup",
    "group": "sports",
    "name": "كأس آسيا ودوري أبطال آسيا",
    "emoji": "🌏",
    "desc": "تاريخ بطولات المنتخبات والأندية في القارة الآسيوية.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 114,
    "slug": "afcon-arab-football",
    "group": "sports",
    "name": "الكرة العربية وكأس أفريقيا",
    "emoji": "🌍",
    "desc": "تاريخ كأس الأمم الأفريقية والمنتخبات والأندية العربية العريقة.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 115,
    "slug": "world-stadiums",
    "group": "sports",
    "name": "أشهر ملاعب العالم",
    "emoji": "🏟️",
    "desc": "الملاعب الأيقونية حول العالم ومواقعها وتاريخها.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 116,
    "slug": "football-managers",
    "group": "sports",
    "name": "مدربون عظماء في كرة القدم",
    "emoji": "📋",
    "desc": "تكتيكات وإنجازات أعظم المدربين في تاريخ كرة القدم.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 117,
    "slug": "tennis-grand-slam",
    "group": "sports",
    "name": "عالم التنس والغراند سلام",
    "emoji": "🎾",
    "desc": "أساطير كرة المضرب والبطولات الأربع الكبرى وقوانين التنس.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 118,
    "slug": "formula-1",
    "group": "sports",
    "name": "فورمولا 1 ورياضة المحركات",
    "emoji": "🏎️",
    "desc": "فرق وسائقو وحلبات بطولة العالم للفورمولا 1 والرالي.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 119,
    "slug": "boxing-ufc",
    "group": "sports",
    "name": "الملاكمة وفنون القتال (UFC)",
    "emoji": "🥊",
    "desc": "أساطير الملاكمة العالمية ومنظمة UFC للفنون القتالية المختلطة.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 120,
    "slug": "chess-world",
    "group": "sports",
    "name": "عالم الشطرنج والأساتذة الكبار",
    "emoji": "♟️",
    "desc": "قواعد الشطرنج وقطعه وتاريخ أبطال العالم.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 121,
    "slug": "the-witcher",
    "group": "games",
    "name": "ذا ويتشر (The Witcher)",
    "emoji": "🐺",
    "desc": "عالم القارة والوحوش والسحرة ومغامرات جيرالت من ريفيا.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 122,
    "slug": "the-last-of-us",
    "group": "games",
    "name": "ذا لاست أوف أس",
    "emoji": "🌿",
    "desc": "رحلة جويل وإيلي في عالم ما بعد وباء الكورديسيبس.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 123,
    "slug": "assassins-creed",
    "group": "games",
    "name": "أساسنز كريد",
    "emoji": "🦅",
    "desc": "الأساسنز والتمبلرز وجهاز الأنيموس عبر العصور التاريخية.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 124,
    "slug": "fifa-ea-fc",
    "group": "games",
    "name": "فيفا وEA FC",
    "emoji": "⚽",
    "desc": "تاريخ سلسلة ألعاب كرة القدم الأشهر وأطوارها وأسرارها.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 125,
    "slug": "pokemon-games",
    "group": "games",
    "name": "ألعاب بوكيمون",
    "emoji": "⚡",
    "desc": "عالم ألعاب بوكيمون والأجيال والأنواع والأساطير.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 126,
    "slug": "super-mario",
    "group": "games",
    "name": "سوبر ماريو ونينتندو",
    "emoji": "🍄",
    "desc": "مملكة الفطر وشخصيات ماريو وأشهر ألعاب نينتندو.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 127,
    "slug": "sonic-hedgehog",
    "group": "games",
    "name": "سونيك القنفذ",
    "emoji": "💨",
    "desc": "عالم سونيك السريع وشركة سيغا وأصدقاؤه وزمردات الفوضى.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 128,
    "slug": "cyberpunk-2077",
    "group": "games",
    "name": "سايبربانك 2077",
    "emoji": "🌆",
    "desc": "مدينة نايت سيتي وشخصيات وتقنيات لعبة Cyberpunk 2077.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 129,
    "slug": "skyrim-elderscrolls",
    "group": "games",
    "name": "سكايرم وإلدر سكرولز",
    "emoji": "🐉",
    "desc": "عالم تامريل والتنانين والـ Dragonborn في سلسلة The Elder Scrolls.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 130,
    "slug": "metal-gear",
    "group": "games",
    "name": "ميتال غير سوليد",
    "emoji": "🐍",
    "desc": "عالم التجسس التكتيكي وسوليد سنيك وهيديو كوجيما.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 131,
    "slug": "final-fantasy",
    "group": "games",
    "name": "فاينل فانتسي",
    "emoji": "🗡️",
    "desc": "سلسلة تقمص الأدوار اليابانية العريقة وشخصياتها الخالدة.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 132,
    "slug": "street-fighter-tekken",
    "group": "games",
    "name": "ألعاب القتال (تيكن وستريت فايتر)",
    "emoji": "🥋",
    "desc": "بطولات القبضة الحديدية ومقاتلو الشوارع ومورتال كومبات.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 133,
    "slug": "valorant-cs",
    "group": "games",
    "name": "فالورانت وكاونتر سترايك",
    "emoji": "🎯",
    "desc": "ألعاب التصويب التكتيكية الخرائط والأسلحة والعملاء.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 134,
    "slug": "league-of-legends",
    "group": "games",
    "name": "ليغ أوف ليجندز ودوتا 2",
    "emoji": "🛡️",
    "desc": "ألعاب الـ MOBA والخرائط والأبطال والبطولات العالمية.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 135,
    "slug": "roblox-world",
    "group": "games",
    "name": "عالم روبلوكس",
    "emoji": "🧱",
    "desc": "منصة روبلوكس وعملتها وأشهر ألعابها ولغة برمجتها.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 136,
    "slug": "among-us-party",
    "group": "games",
    "name": "ألعاب الجلسات وأمونغ أس",
    "emoji": "🚀",
    "desc": "أمونغ أس وفول غايز وليثال كومباني وألعاب التجمعات الممتعة.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 137,
    "slug": "uncharted-tomb",
    "group": "games",
    "name": "أنشارتد وتومب رايدر",
    "emoji": "🧭",
    "desc": "مغامرات البحث عن الكنوز لنيثن دريك ولارا كروفت.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 138,
    "slug": "horror-games",
    "group": "games",
    "name": "ألعاب الرعب ",
    "emoji": "👻",
    "desc": "سايلنت هيل وخمس ليالٍ في فريدي وأوتلاست وعوالم الرعب.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 139,
    "slug": "racing-games",
    "group": "games",
    "name": "ألعاب السباقات ",
    "emoji": "🏁",
    "desc": "سلاسل سباقات السيارات الشهيرة من نيد فور سبيد وغران توريزمو وفورزا.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 140,
    "slug": "playstation-xbox",
    "group": "games",
    "name": "تاريخ البلايستيشن والإكس بوكس",
    "emoji": "🕹️",
    "desc": "تاريخ أجهزة الألعاب المنزلية والمحمولة من سوني ومايكروسوفت ونينتندو.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 141,
    "slug": "berserk",
    "group": "anime",
    "name": "بيرسيرك",
    "emoji": "🗡️",
    "desc": "رحلة غاتس وفرقة الصقر ومانغا الفانتازيا المظلمة الأسطورية.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 142,
    "slug": "monster-anime",
    "group": "anime",
    "name": "مونستر (Monster)",
    "emoji": "🧠",
    "desc": "الإثارة النفسية وصراع الدكتور تينما مع يوهان ليبرت.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 143,
    "slug": "gintama",
    "group": "anime",
    "name": "جينتاما",
    "emoji": "🍡",
    "desc": "كوميديا الساموراي والفضائيين ومغامرات مكتب اليوروزويا.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 144,
    "slug": "cowboy-bebop",
    "group": "anime",
    "name": "كاوبوي بيبوب",
    "emoji": "🚀",
    "desc": "صائدو الجوائز في الفضاء وموسيقى الجاز وطاقم سفينة البيبوب.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 145,
    "slug": "neon-genesis-evangelion",
    "group": "anime",
    "name": "إيفانجيليون",
    "emoji": "🤖",
    "desc": "منظمة نيرف والوحدات العملاقة والملائكة في طوكيو-3.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 146,
    "slug": "studio-ghibli",
    "group": "anime",
    "name": "أفلام استوديو غيبلي",
    "emoji": "🍃",
    "desc": "روائع هاياو ميازاكي وعوالم غيبلي الساحرة.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 147,
    "slug": "dr-stone",
    "group": "anime",
    "name": "دكتور ستون",
    "emoji": "🧪",
    "desc": "إعادة بناء الحضارة بالعلم والتجارب في عالم متحجر.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 148,
    "slug": "solo-leveling",
    "group": "anime",
    "name": "سولو ليفلينغ",
    "emoji": "🌑",
    "desc": "صيادو البوابات وجيش الظلال ورحلة سونغ جين وو.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 149,
    "slug": "frieren",
    "group": "anime",
    "name": "فريرين (Frieren)",
    "emoji": "✨",
    "desc": "رحلة الساحرة الخالدة بعد هزيمة ملك الشياطين وتأمل معنى الزمن.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 150,
    "slug": "re-zero",
    "group": "anime",
    "name": "ري: زيرو",
    "emoji": "⏳",
    "desc": "لعنة العودة بالموت وعالم لوغونيكا ومغامرات سوبارو وإيميليا.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 151,
    "slug": "slime-isekai",
    "group": "anime",
    "name": "أنميات الإيسيكاي",
    "emoji": "🌀",
    "desc": "عوالم الانتقال لعالم آخر: سلايم وموشوكو تينسي وأوفرلورد وكونوسوبا.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 152,
    "slug": "slam-dunk",
    "group": "anime",
    "name": "سلام دانك",
    "emoji": "🏀",
    "desc": "فريق شوهوكو وكرة السلة ومغامرات حسان وفادي وسعد.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 153,
    "slug": "captain-tsubasa",
    "group": "anime",
    "name": "الكابتن ماجد وأنميات الطفولة",
    "emoji": "📺",
    "desc": "ذكريات سبيستون والأنميات الكلاسيكية: الكابتن ماجد وعدنان ولينا وغريندايزر.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 154,
    "slug": "tokyo-revengers",
    "group": "anime",
    "name": "طوكيو ريفنجرز",
    "emoji": "🏍️",
    "desc": "القفز الزمني وعصابة طوكيو مانجي ورحلة تاكيميتشي ومايكي.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 155,
    "slug": "vagabond-kingdom",
    "group": "anime",
    "name": "كينغدوم والمانغا التاريخية",
    "emoji": "⚔️",
    "desc": "عصر الممالك المتحاربة في كينغدوم ومياموتو موساشي في فاغابوند.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 156,
    "slug": "gulf-countries",
    "group": "general",
    "name": "دول الخليج العربي",
    "emoji": "🌴",
    "desc": "عواصم ومعالم وتاريخ دول مجلس التعاون الخليجي الست.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 157,
    "slug": "arab-countries",
    "group": "general",
    "name": "الدول العربية وتاريخها",
    "emoji": "🗺️",
    "desc": "جغرافيا وتاريخ ومعالم دول العالم العربي من المحيط إلى الخليج.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 158,
    "slug": "world-wonders",
    "group": "general",
    "name": "عجائب الدنيا ومعالم العالم",
    "emoji": "🗿",
    "desc": "عجائب الدنيا السبع القديمة والجديدة وأشهر المعالم البشرية.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 159,
    "slug": "world-rivers-seas",
    "group": "general",
    "name": "الأنهار والبحار والمضائق",
    "emoji": "🌊",
    "desc": "أطول الأنهار والممرات المائية الاستراتيجية والبحار حول العالم.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 160,
    "slug": "dinosaurs-prehistory",
    "group": "general",
    "name": "الديناصورات وعصور ما قبل التاريخ",
    "emoji": "🦖",
    "desc": "عالم الديناصورات والمستحاثات والعصر الجليدي والانقراض.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 161,
    "slug": "plants-botany",
    "group": "general",
    "name": "عالم النباتات والأشجار",
    "emoji": "🌿",
    "desc": "أسرار النباتات والأشجار المعمرة وعملية البناء الضوئي.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 162,
    "slug": "insects-birds",
    "group": "general",
    "name": "عالم الطيور والحشرات",
    "emoji": "🦅",
    "desc": "قدرات الطيور الجارحة وهجرتها وعجائب مملكة الحشرات.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 163,
    "slug": "weather-climate",
    "group": "general",
    "name": "الطقس والمناخ والظواهر الطبيعية",
    "emoji": "⛈️",
    "desc": "الأعاصير والزلازل والبراكين والشفق القطبي وعلوم الغلاف الجوي.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 164,
    "slug": "math-numbers",
    "group": "general",
    "name": "الرياضيات والأرقام الذكية",
    "emoji": "➗",
    "desc": "الهندسة والأعداد الأولية والقوانين الرياضية والحساب السريع.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 165,
    "slug": "medicine-health",
    "group": "general",
    "name": "الصحة والتغذية والفيتامينات",
    "emoji": "🩺",
    "desc": "الفيتامينات والوقاية الصحية والتغذية السليمة والمصطلحات الطبية.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 166,
    "slug": "general-tv-series",
    "group": "series",
    "name": "مسلسلات عامة",
    "emoji": "📺",
    "desc": "أشهر المسلسلات العالمية والعربية الخالدة وشخصياتها وأحداثها.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 167,
    "slug": "amazing-digital-circus",
    "group": "series",
    "name": "السيرك الرقمي المدهش",
    "emoji": "🎪",
    "desc": "شخصيات وأحداث وأسرار مسلسل الرسوم المتحركة المستقل The Amazing Digital Circus.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 168,
    "slug": "bab-al-hara",
    "group": "series",
    "name": "باب الحارة",
    "emoji": "🏘️",
    "desc": "شخصيات وحكايات وأمثال وأحداث المسلسل الشامي الأشهر باب الحارة.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 169,
    "slug": "breaking-bad",
    "group": "series",
    "name": "بريكنغ باد",
    "emoji": "🧪",
    "desc": "عالم والتر وايت وجيسي بينكمان وأحداث وأسرار مسلسل Breaking Bad.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 170,
    "slug": "game-of-thrones",
    "group": "series",
    "name": "صراع العروش",
    "emoji": "🐉",
    "desc": "الممالك السبع والعائلات النبيلة والتنانين والمعارك الكبرى في Game of Thrones.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 171,
    "slug": "prison-break",
    "group": "series",
    "name": "بريزون بريك",
    "emoji": "🔓",
    "desc": "مخططات مايكل سكوفيلد والهروب الكبير وأسرار السجون والشركة في Prison Break.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 172,
    "slug": "la-casa-de-papel",
    "group": "series",
    "name": "لا كاسا دي بابيل",
    "emoji": "🎭",
    "desc": "خطط البروفيسور وعمليات السطو الكبرى وشخصيات المسلسل الإسباني La Casa de Papel.",
    "stats": {
      "easy": 20,
      "medium": 21,
      "hard": 20,
      "total": 61
    }
  },
  {
    "id": 173,
    "slug": "peaky-blinders",
    "group": "series",
    "name": "بيكي بلايندرز",
    "emoji": "🎩",
    "desc": "إمبراطورية عائلة شيلبي وصراعات توماس شيلبي في برمنغهام بمسلسل Peaky Blinders.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 174,
    "slug": "vikings",
    "group": "series",
    "name": "الفايكنغ",
    "emoji": "🪓",
    "desc": "ملحمة راغنار لوثبروك وأبنائه وغزوات الشمال الأسطورية في مسلسل Vikings.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 175,
    "slug": "the-walking-dead",
    "group": "series",
    "name": "الموتى السائرون",
    "emoji": "🧟",
    "desc": "معارك البقاء ومجتمعات الناجين وشخصيات مسلسل The Walking Dead.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 176,
    "slug": "world-wars",
    "group": "general",
    "name": "الحربان العالميتان",
    "emoji": "🪖",
    "desc": "أبرز المعارك والقادة والتحالفات والأحداث الفاصلة في الحربين العالميتين الأولى والثانية.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 177,
    "slug": "letters-challenge",
    "group": "general",
    "name": "تحدي الحروف",
    "emoji": "🔤",
    "desc": "أسئلة ثقافية ممتعة وسريعة تبدأ إجابة كل سؤال منها بالحرف المذكور بين القوسين.",
    "stats": {
      "easy": 80,
      "medium": 80,
      "hard": 80,
      "total": 240
    }
  },
  {
    "id": 178,
    "slug": "arab-history-legends",
    "group": "general",
    "name": "التاريخ والأساطير العربية",
    "emoji": "🏺",
    "desc": "الممالك العربية القديمة، أيام العرب، الأساطير والسير الشعبية، والتاريخ العربي خارج عهدَي الأمويين والعباسيين.",
    "stats": {
      "easy": 60,
      "medium": 60,
      "hard": 60,
      "total": 180
    }
  },
  {
    "id": 179,
    "slug": "first-to-do-it",
    "group": "general",
    "name": "أول من فعلها",
    "emoji": "🥇",
    "desc": "أول إنسان، أول دولة، أول رقم، وأول إنجاز في التاريخ والعلوم والرياضة والفضاء والتقنية.",
    "stats": {
      "easy": 60,
      "medium": 60,
      "hard": 60,
      "total": 180
    }
  },
  {
    "id": 180,
    "slug": "better-call-saul",
    "group": "series",
    "name": "بيتر كول سول",
    "emoji": "⚖️",
    "desc": "رحلة تحوّل جيمي ماكغيل إلى سول غودمان وعالم المحاماة والكارتل في Better Call Saul.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 181,
    "slug": "friends-series",
    "group": "series",
    "name": "فريندز",
    "emoji": "☕",
    "desc": "مواقف وشخصيات وحكايات الأصدقاء الستة في نيويورك بمسلسل Friends الكلاسيكي.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 182,
    "slug": "lost-series",
    "group": "series",
    "name": "لوست",
    "emoji": "🏝️",
    "desc": "أسرار الجزيرة الغامضة والأرقام الملعونة وشخصيات مسلسل Lost الشهير.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 183,
    "slug": "dark-series",
    "group": "series",
    "name": "دارك",
    "emoji": "⏳",
    "desc": "متاهة السفر عبر الزمن وتشابك العائلات الأربع والدورات الزمنية في المسلسل الألماني Dark.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 184,
    "slug": "conan-movies",
    "group": "anime",
    "name": "أفلام كونان",
    "emoji": "🎬",
    "desc": "أسئلة عن أحداث وشخصيات وألغاز أفلام المحقق كونان.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 185,
    "slug": "general-questions",
    "group": "general",
    "name": "أسئلة عامة",
    "emoji": "💡",
    "desc": "مجموعة متنوعة من الأسئلة الثقافية والمعرفية في شتى المجالات.",
    "stats": {
      "easy": 60,
      "medium": 60,
      "hard": 60,
      "total": 180
    }
  },
  {
    "id": 186,
    "slug": "electronics",
    "group": "general",
    "name": "إلكترونيات",
    "emoji": "🔌",
    "desc": "أسئلة في عالم الأجهزة الإلكترونية والقطع التقنية والمكونات الكهربائية.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 187,
    "slug": "saudi-songs",
    "group": "general",
    "name": "أغاني سعودية",
    "emoji": "🎵",
    "desc": "أكمل المقطع أو اعرف اسم الأغنية من روائع محمد عبده وخالد عبدالرحمن وعبادي الجوهر.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 188,
    "slug": "world-maps",
    "group": "general",
    "name": "خرائط دول وبلدان",
    "emoji": "🗺️",
    "desc": "تعرّف على الدول من شكل خريطتها الجغرافية.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 189,
    "slug": "little-nightmares",
    "group": "games",
    "name": "ليتل نايت مير",
    "emoji": "🕯️",
    "desc": "أسئلة عن عالم وشخصيات وأسرار سلسلة Little Nightmares.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 190,
    "slug": "dexter-series",
    "group": "series",
    "name": "ديكستر",
    "emoji": "🩸",
    "desc": "أسئلة عن أحداث وشخصيات وأسرار مسلسل Dexter.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 191,
    "slug": "the-mentalist",
    "group": "series",
    "name": "ذا مينتاليست",
    "emoji": "🧠",
    "desc": "أسئلة عن باتريك جين ومطاردة ريد جون وأحداث مسلسل The Mentalist.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 192,
    "slug": "wrestling",
    "group": "sports",
    "name": "مصارعة",
    "emoji": "🤼",
    "desc": "أسئلة عن نجوم وعروض وتاريخ عالم المصارعة الحرة.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 193,
    "slug": "football-letters",
    "group": "sports",
    "name": "حروف نسخة كروية",
    "emoji": "🔤",
    "desc": "أجب عن السؤال الكروي بكلمة أو اسم يبدأ بالحرف المطلوب.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 194,
    "slug": "anime-letters",
    "group": "anime",
    "name": "حروف أنمي",
    "emoji": "🔤",
    "desc": "أجب عن السؤال الأنمي بكلمة أو اسم يبدأ بالحرف المطلوب.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 195,
    "slug": "series-letters",
    "group": "series",
    "name": "حروف مسلسلات",
    "emoji": "🔤",
    "desc": "أجب عن سؤال المسلسلات بكلمة أو اسم يبدأ بالحرف المطلوب.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 196,
    "slug": "games-letters",
    "group": "games",
    "name": "حروف ألعاب فيديو",
    "emoji": "🔤",
    "desc": "أجب عن سؤال ألعاب الفيديو بكلمة أو اسم يبدأ بالحرف المطلوب.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 197,
    "slug": "world-currencies",
    "group": "general",
    "name": "عملات الدول",
    "emoji": "💱",
    "desc": "اختبر معرفتك بالعملات الرسمية لدول العالم.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 198,
    "slug": "which-country",
    "group": "general",
    "name": "من أي دولة؟",
    "emoji": "🗺️",
    "desc": "خمّن الدولة التي تنتمي إليها أشهر المعالم، المدن، الأكلات، الشركات العالمية، العملات، والتقاليد.",
    "stats": {
      "easy": 60,
      "medium": 60,
      "hard": 60,
      "total": 180
    }
  },
  {
    "id": 199,
    "slug": "arab-proverbs",
    "group": "general",
    "name": "أمثال شعبية وعربية",
    "emoji": "📜",
    "desc": "أكمل المثل الشعبي أو العربي الشهير بدقة.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 235,
    "slug": "saudi-dialects",
    "group": "general",
    "name": "اللهجات والمفردات السعودية",
    "emoji": "🗣️",
    "desc": "معاني الكلمات الشعبية الأصيلة في لهجات المملكة: النجدية، الحجازية، الجنوبية، الشرقية، والشمالية.",
    "stats": {
      "easy": 60,
      "medium": 60,
      "hard": 60,
      "total": 180
    }
  },
  {
    "id": 201,
    "slug": "saudi-western-region",
    "group": "general",
    "name": "المنطقة الغربية",
    "emoji": "🕋",
    "desc": "أسئلة عن مدن ومعالم وتاريخ وجغرافية المنطقة الغربية في السعودية.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 202,
    "slug": "saudi-eastern-region",
    "group": "general",
    "name": "المنطقة الشرقية",
    "emoji": "🌴",
    "desc": "أسئلة عن مدن ومعالم وتاريخ وجغرافية المنطقة الشرقية في السعودية.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 203,
    "slug": "saudi-southern-region",
    "group": "general",
    "name": "المنطقة الجنوبية",
    "emoji": "🏔️",
    "desc": "أسئلة عن مدن ومعالم وتاريخ وجغرافية المنطقة الجنوبية في السعودية.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 204,
    "slug": "saudi-northern-region",
    "group": "general",
    "name": "المنطقة الشمالية",
    "emoji": "❄️",
    "desc": "أسئلة عن مدن ومعالم وتاريخ وجغرافية المنطقة الشمالية في السعودية.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 205,
    "slug": "manhwa-world",
    "group": "anime",
    "name": "مانهوات",
    "emoji": "📱",
    "desc": "أسئلة عن أشهر المانهوات والويبتون الكورية وأبطالها وأسرارها.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 206,
    "slug": "cartoon-network",
    "group": "cartoons",
    "name": "كارتون نيتوورك",
    "emoji": "📺",
    "desc": "أسئلة عن أشهر مسلسلات وشخصيات وخبايا قناة كارتون نيتوورك.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 207,
    "slug": "nickelodeon",
    "group": "cartoons",
    "name": "نيكولودين",
    "emoji": "🧡",
    "desc": "أسئلة عن أشهر كرتونات وشخصيات وتاريخ قناة نيكولودين.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 208,
    "slug": "social-media",
    "group": "general",
    "name": "سوشال ميديا",
    "emoji": "📲",
    "desc": "أسئلة عن منصات التواصل الاجتماعي وتاريخها ومؤسسيها ومصطلحاتها.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 209,
    "slug": "saudi-companies",
    "group": "general",
    "name": "شركات سعودية",
    "emoji": "🏢",
    "desc": "أسئلة عن أبرز الشركات والعلامات التجارية والمنصات السعودية.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 210,
    "slug": "internet-trends",
    "group": "general",
    "name": "ترند",
    "emoji": "🔥",
    "desc": "أسئلة عن أشهر الترندات والتحديات والميمز التي اجتاحت الإنترنت.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 211,
    "slug": "celebrities-world",
    "group": "general",
    "name": "مشاهير",
    "emoji": "⭐",
    "desc": "أسئلة عن أشهر النجوم وصنّاع المحتوى والمشاهير العرب والعالميين.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 212,
    "slug": "gumball-world",
    "group": "cartoons",
    "name": "عالم غامبول المدهش",
    "emoji": "🐱",
    "desc": "أسئلة عن عائلة واترسون وطلاب مدرسة إلمور وأسرار المدينة.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 213,
    "slug": "adventure-time",
    "group": "cartoons",
    "name": "وقت المغامرة",
    "emoji": "⚔️",
    "desc": "أسئلة عن فين وجيك وممالك أرض أوو وأسرار حرب الفطر.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 214,
    "slug": "spongebob-squarepants",
    "group": "cartoons",
    "name": "سبونج بوب",
    "emoji": "🧽",
    "desc": "أسئلة عن قاع الهامور ومقرمش سلطع وأطرف أسرار سبونج بوب.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 215,
    "slug": "ben-10",
    "group": "cartoons",
    "name": "بن 10",
    "emoji": "⌚",
    "desc": "أسئلة عن الأومنيتريكس والفضائيين وأعداء بن تينيسون عبر جميع السلاسل.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 216,
    "slug": "regular-show",
    "group": "cartoons",
    "name": "العرض العادي",
    "emoji": "🐦",
    "desc": "أسئلة عن مغامرات مورديكاي وريغبي وعمال الحديقة الخارقة للطبيعة.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 217,
    "slug": "gravity-falls",
    "group": "cartoons",
    "name": "غرافيتي فولز",
    "emoji": "🔺",
    "desc": "أسئلة عن ألغاز كوخ الغموض واليوميات الثلاث وبيل سايفر.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 218,
    "slug": "tom-and-jerry",
    "group": "cartoons",
    "name": "توم وجيري",
    "emoji": "🐱",
    "desc": "أسئلة عن مطاردات توم وجيري وأشهر الشخصيات والحلقات الكلاسيكية.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 219,
    "slug": "avatar-the-last-airbender",
    "group": "cartoons",
    "name": "أفاتار: مسخر الهواء الأخير",
    "emoji": "🌊",
    "desc": "أسئلة عن آنغ وعناصر التسخير الأربعة وحرب المئة عام وأسرار عالم أفاتار.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 220,
    "slug": "we-bare-bears",
    "group": "cartoons",
    "name": "الدببة الثلاثة",
    "emoji": "🐻",
    "desc": "أسئلة عن شهاب وباندا وقطبي ومغامراتهم الطريفة في سان فرانسيسكو.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 221,
    "slug": "steven-universe",
    "group": "cartoons",
    "name": "ستيفن يونيفرس",
    "emoji": "⭐",
    "desc": "أسئلة عن الكريستال جيمز والاندماجات والماسات وأسرار بيتش سيتي.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 222,
    "slug": "disney-movies",
    "group": "cartoons",
    "name": "أفلام ديزني",
    "emoji": "🏰",
    "desc": "أسئلة عن أفلام استوديوهات والت ديزني الكلاسيكية والحديثة وشخصياتها.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 223,
    "slug": "pixar-movies",
    "group": "cartoons",
    "name": "أفلام بيكسار",
    "emoji": "💡",
    "desc": "أسئلة عن روائع استوديوهات بيكسار وشخصياتها وأسرارها المخفية.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 224,
    "slug": "who-am-i-general",
    "group": "general",
    "name": "من أنا؟ (عامة)",
    "emoji": "🕵️",
    "desc": "تحدّي التخمين: اقرأ التلميحات عن شخصيات تاريخية وعلمية وأدبية واكشف هويتها.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 225,
    "slug": "who-am-i-football",
    "group": "sports",
    "name": "من أنا؟ (كروية)",
    "emoji": "⚽",
    "desc": "تحدّي التخمين: اقرأ مسيرة اللاعب وأرقامه وإنجازاته واكتشف من يكون.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 226,
    "slug": "who-am-i-series",
    "group": "series",
    "name": "من أنا؟ (مسلسلات)",
    "emoji": "📺",
    "desc": "تحدّي التخمين: تعرّف على أشهر شخصيات المسلسلات العالمية والعربية من قصصها.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 227,
    "slug": "who-am-i-anime",
    "group": "anime",
    "name": "من أنا؟ (أنمي)",
    "emoji": "🌸",
    "desc": "تحدّي التخمين: اقرأ التلميحات عن أبطال وأشرار عالم الأنمي واكشف أسماءهم.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 228,
    "slug": "who-am-i-cartoons",
    "group": "cartoons",
    "name": "من أنا؟ (كرتون)",
    "emoji": "🎭",
    "desc": "تحدّي التخمين: تعرّف على أشهر شخصيات الكرتون وأبطال الطفولة من صفاتها.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 229,
    "slug": "who-am-i-games",
    "group": "games",
    "name": "من أنا؟ (ألعاب فيديو)",
    "emoji": "🎮",
    "desc": "تحدّي التخمين: اقرأ التلميحات عن أبطال وأشرار ألعاب الفيديو واكشف أسماءهم.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 230,
    "slug": "who-am-i-islamic",
    "group": "religion",
    "name": "من أنا؟ (تاريخ إسلامي)",
    "emoji": "🕌",
    "desc": "تحدّي التخمين: تعرّف على الصحابة والقادة والعلماء في التاريخ الإسلامي من سيرتهم.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 231,
    "slug": "cartoon-letters",
    "group": "cartoons",
    "name": "حروف كرتونية",
    "emoji": "🔤",
    "desc": "تحدي الحروف في عالم الكرتون وأشهر الشخصيات والأعمال.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 232,
    "slug": "religion-letters",
    "group": "religion",
    "name": "حروف دينية",
    "emoji": "🕌",
    "desc": "تحدي الحروف في القرآن والسيرة والصحابة والتاريخ الإسلامي.",
    "stats": {
      "easy": 20,
      "medium": 20,
      "hard": 20,
      "total": 60
    }
  },
  {
    "id": 237,
    "slug": "guinness-records",
    "group": "general",
    "name": "أرقام غينيس القياسية",
    "emoji": "🏆",
    "desc": "أغرب وأضخم وأسرع الأرقام القياسية المسجلة عالمياً في موسوعة غينيس.",
    "stats": {
      "easy": 60,
      "medium": 60,
      "hard": 60,
      "total": 180
    }
  },
  {
    "id": 238,
    "slug": "myth-or-fact",
    "group": "general",
    "name": "خرافة أم حقيقة؟",
    "emoji": "🧐",
    "desc": "معلومات شائعة يصدقها الناس وحقائق صادمة بين التصحيح العلمي والتاريخي.",
    "stats": {
      "easy": 60,
      "medium": 60,
      "hard": 60,
      "total": 180
    }
  },
  {
    "id": 239,
    "slug": "central-region",
    "group": "general",
    "name": "المنطقة الوسطى",
    "emoji": "🏙️",
    "desc": "أسئلة عن مدن ومعالم وتاريخ وجغرافية منطقتي الرياض والقصيم في قلب المملكة.",
    "stats": {
      "easy": 60,
      "medium": 60,
      "hard": 60,
      "total": 180
    }
  },
  {
    "id": 240,
    "slug": "historical-mysteries-crimes",
    "group": "general",
    "name": "ألغاز وجرائم تاريخية غامضة",
    "emoji": "🕵️",
    "desc": "أشهر الاختفاءات والسرقات التاريخية والشيفرات المجهولة والألغاز التي حيرت العالم عبر العصور.",
    "stats": {
      "easy": 60,
      "medium": 60,
      "hard": 60,
      "total": 180
    }
  },
  {
    "id": 241,
    "slug": "psychology-human-behavior",
    "group": "general",
    "name": "علم النفس والسلوك البشري",
    "emoji": "🧠",
    "desc": "المتلازمات النفسية، الانحيازات المعرفية، لغة الجسد، وأشهر التجارب والنظريات في السلوك الإنساني.",
    "stats": {
      "easy": 60,
      "medium": 60,
      "hard": 60,
      "total": 180
    }
  },
  {
    "id": 242,
    "slug": "architecture-engineering",
    "group": "general",
    "name": "العمارة والهندسة",
    "emoji": "🌉",
    "desc": "الجسور المعلقة، ناطحات السحاب، السدود، الأنفاق، والطرز والابتكارات المعمارية عبر التاريخ.",
    "stats": {
      "easy": 60,
      "medium": 60,
      "hard": 60,
      "total": 180
    }
  },
  {
    "id": 243,
    "slug": "english-idioms-terms",
    "group": "general",
    "name": "كلمات ومصطلحات إنجليزية",
    "emoji": "🌐",
    "desc": "أشهر التعبيرات الاصطلاحية والأمثال الإنجليزية والمصطلحات العالمية وما يقابلها بالعربية.",
    "stats": {
      "easy": 60,
      "medium": 60,
      "hard": 60,
      "total": 180
    }
  },
  {
    "id": 244,
    "slug": "common-link",
    "group": "general",
    "name": "وش القاسم المشترك؟",
    "emoji": "🔗",
    "desc": "نعرض 3 أشياء أو شخصيات متفرقة، والمطلوب اكتشاف الرابط المشترك بينها.",
    "stats": {
      "easy": 60,
      "medium": 60,
      "hard": 60,
      "total": 180
    }
  },
  {
    "id": 245,
    "slug": "odd-one-out",
    "group": "general",
    "name": "استخرج الدخيل",
    "emoji": "🕵️‍♂️",
    "desc": "4 عناصر مترابطة وواحد فقط لا ينتمي لها، والتحدي هو كشف الدخيل والسبب.",
    "stats": {
      "easy": 60,
      "medium": 60,
      "hard": 60,
      "total": 180
    }
  },
  {
    "id": 246,
    "slug": "complete-famous-quote",
    "group": "general",
    "name": "أكمل المقولة الشهيرة",
    "emoji": "💬",
    "desc": "أشهر الاقتباسات والأمثال والأبيات والمقولات التاريخية والأدبية والعلمية الموثّقة.",
    "stats": {
      "easy": 60,
      "medium": 60,
      "hard": 60,
      "total": 180
    }
  }
];
