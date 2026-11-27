export interface WorkExperience {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  shift?: string;
  highlights: string[];
}

export interface EducationCert {
  id: string;
  title: string;
  institution: string;
  year: string;
  grade?: string;
  description: string;
}

export interface Specialty {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  iconName: string;
  skills: string[];
}

export interface ChefProfile {
  name: string;
  titles: string[];
  tagline: string;
  bioImage?: string;
  aboutTitle?: string;
  aboutSubtitle?: string;
  editorialQuote: string;
  bioSummary: string;
  fullPhilosophy: string[];
  stats: {
    label: string;
    value: string;
    subtext: string;
  }[];
  contact: {
    email: string;
    phones: string[];
    location: string;
    home: string;
    nationality: string;
    cvUrl?: string;
    languages: { language: string; level: string }[];
  };
  experiences: WorkExperience[];
  education: EducationCert[];
  specialties: Specialty[];
  references: {
    name: string;
    title: string;
    organization: string;
    email: string;
    phone: string;
  }[];
}

export const chefData: ChefProfile = {
  name: "M.B. Tamang",
  titles: [
    "Master Sushi Chef",
    "Executive Chef",
    "Culinary Arts Instructor",
    "Nepalese Food Advocate",
    "Pan Asian Cuisine Specialist",
  ],
  tagline: "Teaching Today. Inspiring Tomorrow. Training Future Culinary Professionals.",
  bioImage: "/images/chef/mb-tamang.jpg",
  aboutSubtitle: "Master Chef • Pan Asian Specialist • Culinary Educator",
  aboutTitle: "22+ Years of International Mastery & Nepalese Culinary Advocacy",
  editorialQuote: "Being a chef is not only about cooking food. It is about passion, creativity, discipline, knowledge, leadership, and the ability to create happiness through food.",
  bioSummary: "Chef M.B. Tamang (Man Bahadur Tamang) is a Master Sushi Chef, Executive Chef, Culinary Arts Instructor, Pan Asian Cuisine Specialist, and Nepalese Food Advocate with over 22 years of international culinary leadership across Nepal, India, Thailand, Bangladesh, and China.",
  fullPhilosophy: [
    "Chef M.B. Tamang, also known as Man Bahadur Tamang, brings over 22 years of verified international expertise across fine dining kitchens, luxury resorts, culinary festivals, and hospitality academies in Nepal, India, Thailand, Bangladesh, and China. Honored with the Master Chef Award 2026 by the Chef Association of Nepal, his repertoire spans Japanese Sushi & Sashimi, Thai, Chinese & Yin-Yang cuisine, Dim Sum, Indian Tandoor, Continental & Italian gastronomy, and signature seafood artistry.",
    "Beyond the executive kitchen, Chef Tamang is deeply dedicated to culinary education and mentorship. Living by his teaching philosophy — \"Teaching Today. Inspiring Tomorrow. Training Future Culinary Professionals.\" — he currently serves as Kitchen Director and Senior Culinary Instructor at MSV Global Hospitality and Hotel Training Center, cultivating discipline, practical skill, HACCP compliance, and creative confidence in aspiring chefs.",
    "As a passionate Nepalese Food Advocate (नेपाली खाद्य अभियन्ता), he researches, preserves, and elevates Nepal’s traditional food culture, indigenous ingredients, and regional recipes—bridging authentic Himalayan heritage with modern culinary techniques on the global hospitality stage."
  ],
  stats: [
    {
      value: "22+",
      label: "Years of Culinary Mastery",
      subtext: "From Commis Chef to Kitchen Director & Master Chef"
    },
    {
      value: "5 Nations",
      label: "International Kitchens",
      subtext: "Nepal, India, Thailand, Bangladesh & China"
    },
    {
      value: "2026",
      label: "Master Chef Award",
      subtext: "Awarded by Chef Association of Nepal"
    },
    {
      value: "HACCP",
      label: "Food Safety & Pedagogy",
      subtext: "CTEVT Level 2 & Culinary Arts Leadership"
    }
  ],
  contact: {
    email: "Cheftamang44@gmail.com",
    phones: ["+977 9816941044", "+977 9765219293"],
    location: "Kathmandu, Nepal / Open to International Opportunities",
    home: "Phulasi-07, Ramechhap / Kathmandu, Nepal",
    nationality: "Nepalese",
    cvUrl: "/docs/MB_Tamang_Master_Chef_CV.pdf",
    languages: [
      { language: "Tamang", level: "Native Tongue" },
      { language: "Nepali", level: "Native / Fluent" },
      { language: "English", level: "Professional Working Proficiency" },
      { language: "Hindi", level: "Fluent Proficiency" },
    ]
  },
  experiences: [
    {
      id: "msv-global",
      company: "MSV Global Hospitality and Hotel Training Center",
      location: "Kathmandu, Nepal",
      role: "Kitchen Director & Senior Culinary Instructor",
      period: "Jul 2025 – Present",
      highlights: [
        "Directs comprehensive kitchen operations, culinary curriculum standards, and hands-on training kitchens.",
        "Mentors aspiring culinary professionals in Pan Asian gastronomy, Japanese sushi, plating artistry, and HACCP compliance.",
        "Establishes international hospitality benchmarks, food cost discipline, and brigade leadership skills for trainees."
      ]
    },
    {
      id: "radisson-consultancy",
      company: "Radisson Consultancy Hotel Training Center",
      location: "Kalimati, Kathmandu, Nepal",
      role: "Culinary Instructor (Pan Asian Cuisine Master Chef)",
      period: "Oct 2022 – Jul 2025",
      highlights: [
        "Delivered specialized Pan Asian, Japanese Sushi & Sashimi, Thai, and Yin-Yang Chinese culinary instruction.",
        "Guided students through practical line execution, mise-en-place discipline, knife mastery, and artistic plating.",
        "Prepared future chefs for global hotel placements with practical assessments and food safety training."
      ]
    },
    {
      id: "gaas-baas",
      company: "Gaas Baas Company Bed & Supper Club",
      location: "Thamel (Saatghumti), Kathmandu, Nepal",
      role: "Sous Chef",
      period: "Dec 2021 – Oct 2022",
      highlights: [
        "Co-led culinary operations, high-volume evening service, and signature supper club menu execution.",
        "Elevated Pan Asian and fusion dishes while maintaining strict quality control and kitchen consistency.",
        "Coordinated brigade workflows, prep schedules, and ingredient sourcing in central Kathmandu."
      ]
    },
    {
      id: "novu-asian",
      company: "NOVU Asian Cuisine, Cafe Fika & Hyderabad House",
      location: "Jhamsikhel, Lalitpur, Nepal",
      role: "Senior Chef de Cuisine",
      period: "Jul 2019 – Oct 2021",
      highlights: [
        "Spearheaded multi-concept kitchen leadership across Pan Asian fine dining, artisanal cafe, and Indian culinary outlets.",
        "Designed bespoke menus featuring sushi, dim sum, Oriental specialties, and regional heritage plates.",
        "Managed food costing, inventory governance, and kitchen team development across multiple dining concepts."
      ]
    },
    {
      id: "mlc-banani",
      company: "MLC Banani Group",
      location: "Kolkata, India",
      role: "Kitchen In-Charge",
      period: "Feb 2019 – Jun 2019",
      highlights: [
        "Directed daily kitchen administration, brigade scheduling, and quality assurance across commercial operations.",
        "Standardized recipes, portion control, and kitchen hygiene protocols to meet hospitality benchmarks."
      ]
    },
    {
      id: "kunming-xinghua",
      company: "Hotel Xinghua International Resort",
      location: "Kunming City, China",
      role: "Guest Chef — Thai Food Festival",
      period: "Dec 2018",
      highlights: [
        "Headlined the prestigious Thai Food Festival in Kunming, China, earning the Thai Food Festival Award 2018.",
        "Curated authentic royal Thai menus, live showcase presentations, and signature seafood creations for international guests."
      ]
    },
    {
      id: "greenwood-resort",
      company: "Greenwood Resort",
      location: "Guwahati, Assam, India",
      role: "Sous Chef (Oriental Cuisine)",
      period: "Nov 2017 – Oct 2018",
      highlights: [
        "Led the Oriental culinary division for luxury resort dining, banquets, and bespoke guest experiences.",
        "Maintained high standards in Thai, Chinese, and Pan Asian specialties with consistent visual presentation."
      ]
    },
    {
      id: "fiesta-fine-dine",
      company: "Fiesta Fine Dine",
      location: "South Kolkata, India",
      role: "Sous Chef (Oriental Cuisine)",
      period: "Sep 2015 – Oct 2017",
      highlights: [
        "Co-authored specialized Thai and Chinese fine dining menus alongside senior management.",
        "Prepared signature seafood dishes featuring lobster, prawns, crab, pomfret, octopus, and squid in Singapore, Snow, Guillian, Yin-Yang, and smoked styles.",
        "Trained line cooks and ensured rapid, consistent, fine-dining plate execution during peak service."
      ]
    },
    {
      id: "ashtray-international",
      company: "Ashtray International Hotel",
      location: "Bangalore, India",
      role: "Senior Chef de Partie (Thai & Chinese Cuisine)",
      period: "Nov 2013 – Sep 2015",
      highlights: [
        "Oversaw Thai and Chinese kitchen stations while enforcing strict Occupational Health & Safety (OH&S) and sanitation standards.",
        "Managed perishable stock rotation, expiry audits, vegetable fabrication, garnishes, and signature seafood dishes."
      ]
    },
    {
      id: "cocoon-hotel",
      company: "Cocoon Hotel",
      location: "Dhanbad, Jharkhand, India",
      role: "Senior Chef de Partie",
      period: "Dec 2012 – Nov 2013",
      highlights: [
        "Prepared hot entrées, appetizers, signature sauces, and desserts while coordinating across all kitchen stations.",
        "Partnered with the Head Chef on inventory stock levels, daily specials, and service briefings."
      ]
    },
    {
      id: "camellian-group",
      company: "Camellian Group Hotel and Resort",
      location: "Kolkata, India",
      role: "Chef de Partie (Yin Yang Chinese & Thai Cuisine)",
      period: "Aug 2011 – Dec 2012",
      highlights: [
        "Directed Thai menu planning and Yin-Yang Chinese culinary execution for resort guests.",
        "Crafted signature Oriental desserts including deep-fried fresh milk, grilled banana with chocolate sauce, double-fried ice cream, and orange dessert rice sticks."
      ]
    },
    {
      id: "vip-o2-hotel",
      company: "VIP O2 Hotel",
      location: "Kaikhali Airport, Kolkata, India",
      role: "Chef de Partie (Chinese & Thai Cuisine)",
      period: "Apr 2010 – Jul 2011",
      highlights: [
        "Managed Chinese and Thai kitchen station operations for high-turnover airport hospitality dining.",
        "Maintained precision seasoning, wok mastery, and timely ticket turnaround."
      ]
    },
    {
      id: "devs-hotels",
      company: "Dev's Hotels & Restaurant Pvt. Ltd.",
      location: "Basanti Highway, Kolkata, India",
      role: "Demi Chef de Partie (Thai & Chinese Cuisine)",
      period: "Apr 2009 – Mar 2010",
      highlights: [
        "Executed daily Thai and Chinese preparation, sauce fabrication, and high-volume à la carte line cooking."
      ]
    },
    {
      id: "vedic-village",
      company: "Best Western Premier Yagna (The Vedic Village Spa Resort)",
      location: "Rajarhat, Kolkata, India",
      role: "Commis Chef",
      period: "Jan 2007 – Jun 2007 & May 2008 – Mar 2009",
      highlights: [
        "Prepared diverse Thai, Chinese, Yin-Yang, and luxury seafood dishes at a premier spa resort.",
        "Executed party and à la carte mise-en-place and handled daily kitchen ingredient requisitions."
      ]
    },
    {
      id: "red-chilli",
      company: "Red Chilli Multi Restaurant",
      location: "Kolkata, West Bengal, India",
      role: "Commis Chef",
      period: "Dec 2005 – Dec 2006",
      highlights: [
        "Built foundational culinary discipline across multi-cuisine prep, knife skills, and commercial kitchen station support."
      ]
    }
  ],
  education: [
    {
      id: "ctevt-level-2",
      title: "CTEVT Level 2 Vocational Certification",
      institution: "Council for Technical Education and Vocational Training (CTEVT)",
      year: "2020",
      description: "Nationally recognized technical and vocational culinary certification verifying professional kitchen competency, hygiene, and instructional readiness."
    },
    {
      id: "diploma-hotel-mgmt",
      title: "3-Year Diploma in Hotel Management",
      institution: "Penguin School of Hotel Management (P.S.H.M), Bharat University",
      year: "Diploma",
      description: "Comprehensive three-year collegiate diploma covering international food production, hospitality management, kitchen operations, and culinary sciences."
    },
    {
      id: "universal-hbs",
      title: "Restaurant Business Solution & Hotel Management Production (1 Year)",
      institution: "Universal Hospitality Production",
      year: "1-Year Program",
      description: "Specialized one-year production training in restaurant operations, menu planning, kitchen workflow management, and food cost control."
    },
    {
      id: "fire-safety",
      title: "Fire Safety & Kitchen Hazard Training Certificate",
      institution: "GNCF and ICHM College",
      year: "Certified",
      description: "Certified commercial kitchen fire prevention, live-flame safety, and emergency response training."
    },
    {
      id: "higher-secondary",
      title: "Higher Secondary Education (Grade XI & XII)",
      institution: "V.S. Niketan Higher Secondary School, Minbhawan / Aloknagar, Kathmandu",
      year: "2061 – 2062 BS",
      description: "Higher secondary academic studies completed in Kathmandu, Nepal."
    },
    {
      id: "slc",
      title: "School Leaving Certificate (SLC)",
      institution: "Ganesh Himal Secondary School",
      year: "2004",
      grade: "1st Division",
      description: "Secondary academic education completed with First Division honors."
    }
  ],
  specialties: [
    {
      id: "sushi-sashimi",
      title: "Master Sushi & Japanese Cuisine",
      subtitle: "Omakase, Nigiri & Sashimi Precision",
      description: "Precision knife artistry, seasoned shari rice craftsmanship, and authentic sashimi presentation rooted in Japanese culinary discipline and contemporary plating.",
      iconName: "Palette",
      skills: ["Master Sushi & Sashimi", "Omakase Craft", "Knife Precision", "Artisanal Plating"]
    },
    {
      id: "pan-asian-yinyang",
      title: "Pan Asian, Thai & Yin-Yang Cuisine",
      subtitle: "Chinese, Dim Sum & Mongolian Theatre",
      description: "Over two decades mastering Thai royal gastronomy, Chinese Yin-Yang harmony, delicate steamed dim sum, and high-flame Mongolian live-cooking theatre.",
      iconName: "UtensilsCrossed",
      skills: ["Thai & Chinese Cuisine", "Yin-Yang Gastronomy", "Dim Sum Mastery", "Mongolian Live Counter"]
    },
    {
      id: "signature-seafood",
      title: "Signature Seafood Artistry",
      subtitle: "Singapore, Snow, Guillian & Smoked Styles",
      description: "Acclaimed preparation of lobster, jumbo prawns, crab, pomfret, octopus, and squid using signature Asian sauces, live fire, and aromatic infusions.",
      iconName: "Sparkles",
      skills: ["Lobster & Jumbo Prawns", "Crab, Squid & Octopus", "Singapore & Snow Style", "Smoked Seafood"]
    },
    {
      id: "nepalese-advocacy",
      title: "Nepalese Food Advocacy & Research",
      subtitle: "नेपाली खाद्य अभियन्ता • Culinary Heritage",
      description: "Exploring, preserving, and elevating Nepal's indigenous ingredients, traditional recipes, and regional gastronomy onto the international culinary stage.",
      iconName: "BookOpen",
      skills: ["Indigenous Ingredients", "Heritage Preservation", "Modern Himalayan Fusion", "Cultural Advocacy"]
    },
    {
      id: "tandoor-continental",
      title: "Indian Tandoor, Continental & Pastry",
      subtitle: "Multi-Cuisine & Vegetable Carving",
      description: "Versatile executive command spanning Indian tandoor craft, Continental & Italian classics, bakery & pastry desserts, and intricate vegetable carving.",
      iconName: "ShieldCheck",
      skills: ["Indian Tandoor", "Continental & Italian", "Bakery & Pastry", "Vegetable Carving"]
    },
    {
      id: "culinary-education",
      title: "Culinary Education, HACCP & Leadership",
      subtitle: "Kitchen Operations & Food Cost Control",
      description: "Dedicated mentorship training next-generation chefs while enforcing HACCP quality control, menu engineering, and sustainable kitchen cost management.",
      iconName: "GraduationCap",
      skills: ["Culinary Instruction", "HACCP & Quality Control", "Menu & Cost Control", "Brigade Leadership"]
    }
  ],
  references: [
    {
      name: "MSV Global Hospitality & Hotel Training Center",
      title: "Current Executive Appointment",
      organization: "Kitchen Director & Senior Instructor • Kathmandu, Nepal",
      email: "Cheftamang44@gmail.com",
      phone: "+977 9816941044 (Verification upon request)"
    },
    {
      name: "Chef Association of Nepal",
      title: "Master Chef Award 2026",
      organization: "Recognized Master Chef & Nepalese Food Advocate",
      email: "Cheftamang86@gmail.com",
      phone: "+977 9765219293 (Credentials upon request)"
    },
    {
      name: "Radisson Consultancy Hotel Training Center",
      title: "Former Pan Asian Master Chef Instructor",
      organization: "Kalimati, Kathmandu, Nepal (2022 – 2025)",
      email: "Cheftamang44@gmail.com",
      phone: "Official references available upon formal request"
    }
  ]
};
