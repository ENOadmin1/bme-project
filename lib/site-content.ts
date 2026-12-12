import { unstable_noStore } from "next/cache";
import { cache } from "react";
import { DEFAULT_MEMBERSHIP_PLANS } from "./pricing";
import { createSupabasePublicServerClient } from "./supabase/public-server";
import { getSupabaseConfig } from "./supabase/config";

export const SITE_PAGE_KEYS = [
  "fitness",
  "wellness",
  "membership",
  "coach",
  "education",
  "online-programmes",
  "talks",
  "media",
  "community",
  "corporate-wellness",
  "about",
  "contact",
  "shop",
] as const;

export type SitePageKey = typeof SITE_PAGE_KEYS[number];

export type SitePageCopy = {
  eyebrow: string;
  title: string;
  lead: string;
  imageUrl: string;
};

export type SiteProgram = {
  number: string;
  title: string;
  text: string;
  link: string;
  href: string;
};

export type SiteCatalogueItem = {
  title: string;
  description: string;
  status: "Available Now" | "Coming Soon" | "Enquire" | "Future Development";
};

export type SiteCoachRole = SiteCatalogueItem & {
  id: string;
  number: string;
  label: string;
  focus: string;
  message: string;
};

export type SiteCoachingPackage = {
  name: string;
  amountNgn: number;
};

export type SiteCoachingService = SiteCatalogueItem & {
  id: string;
  department: string;
  duration: string;
  deliveryModes: string[];
  packages: SiteCoachingPackage[];
};

export type SiteContent = {
  settings: {
    tagline: string;
    phone: string;
    whatsapp: string;
    email: string;
    address: string;
  };
  home: {
    hero: {
      eyebrow: string;
      title: string;
      accent: string;
      lead: string;
      supportingCopy: string[];
      imageUrl: string;
      primaryLabel: string;
      primaryHref: string;
      secondaryLabel: string;
      secondaryHref: string;
    };
    programs: {
      eyebrow: string;
      title: string;
      scheduleLabel: string;
      scheduleTime: string;
      items: SiteProgram[];
    };
    membership: {
      eyebrow: string;
      title: string;
      note: string;
    };
    coach: {
      eyebrow: string;
      title: string;
      text: string;
    };
    education: {
      eyebrow: string;
      title: string;
      text: string;
      linkLabel: string;
    };
    shop: {
      eyebrow: string;
      title: string;
      text: string;
      linkLabel: string;
    };
    members: {
      eyebrow: string;
      title: string;
      text: string;
    };
    about: {
      eyebrow: string;
      title: string;
      body: string[];
    };
    contact: {
      eyebrow: string;
      title: string;
      text: string;
    };
    ecosystem: {
      eyebrow: string;
      title: string;
      items: Array<{
        title: string;
        text: string;
        href: string;
      }>;
    };
  };
  pages: Record<SitePageKey, SitePageCopy>;
  membershipPlans: Array<{
    name: string;
    amount: number;
    description: string;
  }>;
  catalogue: {
    fitnessActivities: SiteCatalogueItem[];
    wellnessActivities: SiteCatalogueItem[];
    coachingRoles: SiteCoachRole[];
    coachingServices: SiteCoachingService[];
    educationSubjects: SiteCatalogueItem[];
    onlineProgrammes: SiteCatalogueItem[];
    communityEvents: SiteCatalogueItem[];
    corporateServices: SiteCatalogueItem[];
  };
};

export const DEFAULT_SITE_CONTENT: SiteContent = {
  settings: {
    tagline: "A strong and flexible body. A clear mind. A vibrant energy.",
    phone: "",
    whatsapp: "08160708140",
    email: "",
    address: "17 Omotayo Awoyemi Crescent, Sabo Oniba, Ojo, Lagos State, Nigeria",
  },
  home: {
    hero: {
      eyebrow: "Body · Mind · Energy",
      title: "A strong and flexible body.",
      accent: "A clear mind.\nA vibrant energy.",
      lead: "Practical fitness, wellness, learning and conscious living for everyday life.",
      supportingCopy: [
        "BME explores the connection between body, mind and energy through practical movement, awareness, education and everyday wellbeing.",
        "Visit the physical fitness centre in Ojo to ask about current classes, membership, coaching and products.",
        "Explore yoga, learning, media, community and digital programmes as they become available. BME is growing beyond one gym and welcomes people wherever they are.",
        "Availability, schedules, prices and formats vary. Contact BME to confirm what is currently offered and choose a suitable next step.",
      ],
      imageUrl: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1400&q=85",
      primaryLabel: "Explore BME",
      primaryHref: "/fitness",
      secondaryLabel: "Book a coach",
      secondaryHref: "/coach",
    },
    programs: {
      eyebrow: "BME gym programmes",
      title: "Train for strength, stamina and mobility.",
      scheduleLabel: "Gym hours and group sessions",
      scheduleTime: "Morning gym 7:00 AM–12:00 PM; morning group 9:00–11:00 AM; evening gym 5:00–9:00 PM; evening group starts at 7:00 PM",
      items: [
        { number: "01", title: "Aerobics", text: "A group cardio workout with repeated movements to build stamina and get your heart moving. Choose a comfortable pace; ask BME about class format and current availability.", link: "Explore aerobics", href: "/fitness" },
        { number: "02", title: "Strength training", text: "Practise resistance exercises to build practical strength and confidence. Beginners can ask staff for help choosing a suitable starting point and checking their form.", link: "Explore strength training", href: "/fitness" },
        { number: "03", title: "Yoga and mobility", text: "Use mindful movement, balance, flexibility and breathing to support mobility and recovery. Ask BME about current group options and mat availability; view BME mat designs in Wellness.", link: "Explore yoga and mobility", href: "/wellness#yoga-mat-designs" },
        { number: "04", title: "Personal coaching", text: "Get one-to-one guidance around your fitness goals and training routine. Coaching is enquiry-based; confirm the coach, schedule, availability and price with BME.", link: "Ask about coaching", href: "/coach" },
      ],
    },
    membership: {
      eyebrow: "Membership",
      title: "Make BME part of your routine.",
      note: "Membership prices are shown in NGN. Contact BME to confirm availability and payment; no online payment is collected.",
    },
    coach: {
      eyebrow: "Personal support",
      title: "Book a coach.",
      text: "Get support with movement, strength, or wellbeing. Contact BME to discuss coaching options and availability.",
    },
    education: {
      eyebrow: "Knowledge you can use",
      title: "Good health grows with understanding.",
      text: "BME Talks and practical gym education make it easier to understand your training, care for your wellbeing, and make informed choices—one useful lesson at a time.",
      linkLabel: "Explore BME Education",
    },
    shop: {
      eyebrow: "The BME shop",
      title: "Tools for your wellbeing journey.",
      text: "Explore BME shorts, hoodies, polo shirts, and creatine. Prices are listed in the shop; delivery fees are confirmed before dispatch.",
      linkLabel: "View products and prices",
    },
    members: {
      eyebrow: "Your BME community",
      title: "Your BME account.",
      text: "Create an account to access your private member area, or log in if you’re already part of BME.",
    },
    about: {
      eyebrow: "Body · Mind · Energy",
      title: "Wellbeing is the whole picture.",
      body: [
        "Body. Build strength, improve mobility, and support your fitness through aerobics and strength training.",
        "Mind. Reduce stress, find balance through yoga, and learn practical ways to care for your wellbeing.",
        "Energy. Develop healthy habits and sustainable routines that help you feel ready for everyday life.",
      ],
    },
    contact: {
      eyebrow: "Start a conversation",
      title: "We’re here to help you find your next step.",
      text: "Whether you’re new to fitness or building on what you already know, contact BME about classes, membership, or the shop.",
    },
    ecosystem: {
      eyebrow: "More ways to experience BME",
      title: "A connected wellness ecosystem.",
      items: [
        { title: "Wellness", text: "Yoga, breath, and conscious living", href: "/wellness" },
        { title: "Education", text: "BME School of Subtle Science", href: "/education" },
        { title: "Online programmes", text: "Digital learning and training", href: "/online-programmes" },
        { title: "Media", text: "Talks, video, audio, and articles", href: "/media" },
        { title: "Community", text: "Events, challenges, and connection", href: "/community" },
        { title: "Corporate wellness", text: "Workplace and partnership enquiries", href: "/corporate-wellness" },
        { title: "About BME", text: "Our philosophy and framework", href: "/about" },
        { title: "Contact", text: "Connect with the BME team", href: "/contact" },
      ],
    },
  },
  pages: {
    fitness: {
      eyebrow: "BME fitness",
      title: "Build a stronger body.",
      lead: "From group movement and strength work to one-to-one coaching enquiries, BME Fitness is a place to build a routine at your own pace. Explore the gym access plans, tell the team what you want to work on, and confirm the current timetable and service availability before you visit.",
      imageUrl: "",
    },
    wellness: {
      eyebrow: "BME wellness",
      title: "Make room to reset.",
      lead: "BME Wellness brings mindful movement, self-awareness, rest, and everyday habits into the wider Body, Mind, Energy approach. Explore yoga and mobility, ask about guided wellbeing sessions, and find a starting point that respects your own experience.",
      imageUrl: "",
    },
    membership: {
      eyebrow: "BME membership",
      title: "Make BME part of your routine.",
      lead: "Choose from six straightforward gym access plans, from one day to three months. Compare consecutive and flexible options, create your member account, and contact BME to confirm your dates, availability, and payment steps.",
      imageUrl: "",
    },
    coach: {
      eyebrow: "Personal support",
      title: "Book a coach.",
      lead: "Whether you are starting out or refining an existing routine, tell BME what you hope to work on and what support you prefer. Ask about one-to-one fitness coaching, assessments, strength and conditioning, and wellbeing consultations; the team will confirm the services currently available.",
      imageUrl: "",
    },
    education: {
      eyebrow: "BME education",
      title: "Learn the whole picture.",
      lead: "BME Education is being shaped as a guided learning space for fitness, wellness, self-awareness, and the relationship between body, mind, and energy. Explore the proposed subjects and learning resources; course dates and enrolment will be announced when confirmed.",
      imageUrl: "",
    },
    "online-programmes": {
      eyebrow: "BME online",
      title: "BME, wherever you are.",
      lead: "BME Online Programmes is a planned way to bring movement, yoga, guided learning, and wellbeing resources beyond the gym. Browse the ideas in development and check back for confirmed formats, schedules, and enrolment details.",
      imageUrl: "",
    },
    talks: {
      eyebrow: "Knowledge you can use",
      title: "BME Talks.",
      lead: "BME Talks opens thoughtful conversations about fitness, wellness, education, self-awareness, and the ideas behind Body, Mind, Energy. Topics and future sessions will be shared as dates and formats are confirmed.",
      imageUrl: "",
    },
    media: {
      eyebrow: "BME media",
      title: "Ideas worth sharing.",
      lead: "BME Media is planned to bring together BME Talks, articles, podcasts, workout and yoga demonstrations, guided meditation, breathing exercises, interviews and reflections. Topics include the body, mind, energy, awareness, discipline, fear, freedom and human wholeness. Published items, official channels and schedules will be added as they are confirmed.",
      imageUrl: "",
    },
    community: {
      eyebrow: "BME community",
      title: "Move forward together.",
      lead: "BME Community is about making progress together through movement, shared learning, encouragement, and events. Explore the kinds of gatherings being planned, then contact BME for confirmed dates, locations, and registration details.",
      imageUrl: "",
    },
    "corporate-wellness": {
      eyebrow: "BME for organisations",
      title: "Wellbeing at work.",
      lead: "BME works with organisations to explore practical movement, workplace fitness, yoga, wellbeing education, and group challenges. Tell us about your people, setting, goals, and preferred format; BME will discuss a suitable scope before any programme is agreed.",
      imageUrl: "",
    },
    about: {
      eyebrow: "Body · Mind · Energy",
      title: "Wellbeing is the whole picture.",
      lead: "BME is a fitness, wellness, education, lifestyle, and human-development brand built around the connection between Body, Mind, and Energy. The gym is one starting point in a wider ecosystem of practical movement, learning, products, media, and community.",
      imageUrl: "",
    },
    contact: {
      eyebrow: "Start a conversation",
      title: "Contact BME.",
      lead: "Ask BME about membership, current classes, coaching, wellness, apparel, or a partnership. Share what you are interested in and your preferred timing; the team can confirm availability, answer practical questions, and explain the next step.",
      imageUrl: "",
    },
    shop: {
      eyebrow: "The BME shop",
      title: "BME essentials.",
      lead: "Browse the products currently listed, including BME apparel and supplements. The wider BME range may grow to include training wear, accessories, supplements and wellness drinks; products appear only when stock and details are confirmed. Message the team to confirm price, size, colour, stock, delivery and payment before ordering.",
      imageUrl: "",
    },
  },
  membershipPlans: DEFAULT_MEMBERSHIP_PLANS,
  catalogue: {
    fitnessActivities: [
      { title: "Personal training and goal setting", description: "Start with a conversation about your goals, experience, and preferred training approach. BME can confirm the coach, assessment format, session details, and availability before you book.", status: "Enquire" },
      { title: "Strength and conditioning", description: "Build a routine around resistance training, movement basics, and progressive practice. Exercises should be adapted to your experience and ability; ask BME about coaching and current session options.", status: "Enquire" },
      { title: "Boxing and fitness boxing", description: "Explore technique, footwork, and conditioning. Before booking, confirm the session format, equipment, contact level, safety rules, and coach availability with BME.", status: "Enquire" },
      { title: "Aerobics, HIIT, and cardio", description: "Group movement and cardio can offer a structured way to practise stamina at a pace that suits you. Check the current class timetable, format, and booking requirements with BME.", status: "Enquire" },
      { title: "Dance, circuit training, and boot camps", description: "Ask about group sessions that combine movement, strength, and conditioning. The activities, intensity, equipment, schedule, and availability should be confirmed before attending.", status: "Enquire" },
      { title: "Mobility, flexibility, and endurance", description: "Explore movement options that focus on range of motion, core conditioning, and steady progress. Contact BME to discuss suitable formats and what is currently offered.", status: "Enquire" },
      { title: "Workout plans by body area", description: "Planned programmes will cover chest, back, shoulders, arms, legs, glutes, core and full-body training. Individual routines, exercise demonstrations, sets, repetitions, rest periods, technique guidance and modifications will be published when ready.", status: "Future Development" },
      { title: "Training goals, levels, and formats", description: "Future plans may support strength, muscle building, weight management, bodyweight and home training for beginner, intermediate and advanced levels. Possible formats include functional training, circuits, calisthenics, dance fitness, endurance and recovery work.", status: "Future Development" },
      { title: "Fitness challenges and training resources", description: "Planned resources include 7-, 14-, 21- and 30-day challenges, exercise demonstrations, workout schedules, warm-ups, cool-downs, recovery guides and training tips. Dates, materials and participation details are not yet published.", status: "Future Development" },
    ],
    wellnessActivities: [
      { title: "Yoga and mobility", description: "Use mindful movement, balance, flexibility, and breathing to explore a steadier movement practice. Ask BME about class levels, current schedule, instructor, and what to bring; see BME yoga mat design concepts below.", status: "Available Now" },
      { title: "Breathwork and meditation", description: "BME’s wellness catalogue includes guided relaxation, mindfulness, and meditation as areas to explore. Contact the team to confirm whether a session is currently available and how it is delivered.", status: "Enquire" },
      { title: "Conscious living and healthy habits", description: "Ask about reflective conversations on self-awareness, personal discipline, lifestyle habits, and everyday wellbeing. Session format, availability, and price are confirmed directly with BME.", status: "Enquire" },
      { title: "Sleep, stress, and recovery education", description: "Explore general learning about rest, recovery, and stress-management habits. This is educational content, not a medical assessment or substitute for professional care.", status: "Enquire" },
      { title: "Yoga styles and themed practices", description: "Future class and learning topics may include beginner, Hatha, Power, Vinyasa and restorative yoga, plus morning, evening, flexibility, strength, stress-management and recovery practices. Confirm specific instructors and sessions with BME.", status: "Future Development" },
      { title: "Meditation and breathwork practices", description: "Planned topics include guided and silent meditation, mindfulness, breath and body awareness, diaphragmatic and relaxation breathing, and breath-led movement. Availability and guidance will be confirmed before a session is offered.", status: "Future Development" },
      { title: "Wellness programmes and daily routines", description: "Proposed programmes include a wellness reset, meditation and yoga challenges, conscious-living practices, morning routines, stress-management education and digital-detox guidance. Programme schedules are not yet available.", status: "Future Development" },
    ],
    coachingRoles: [
      { id: "boxing", number: "01", label: "BOXING", title: "Boxing coach", description: "Ask about boxing fundamentals, fitness boxing, and conditioning suited to your experience. BME will confirm whether a coach is available and explain the session format before you book.", status: "Enquire", focus: "Technique, footwork, fitness, and safe progressions.", message: "Hello BME, I’m interested in boxing coaching. Please confirm whether a coach is available, the session format, schedule, and price." },
      { id: "strength", number: "02", label: "STRENGTH", title: "Strength training coach", description: "Get guidance for building a consistent strength and conditioning routine, from beginner foundations to progressive training. Ask BME about coaching availability and a suitable starting point.", status: "Enquire", focus: "Strength training, conditioning, and movement basics.", message: "Hello BME, I’m interested in strength-training coaching. Please confirm whether a coach is available, the session format, schedule, and price." },
      { id: "yoga", number: "03", label: "YOGA", title: "Yoga and mobility coach", description: "Ask about yoga and mindful movement to explore mobility, balance, and a steady movement practice. BME can confirm the instructor, class level, format, and availability.", status: "Enquire", focus: "Yoga, mobility, balance, and breath-led movement.", message: "Hello BME, I’m interested in yoga and mobility coaching. Please confirm whether a coach is available, the session format, schedule, and price." },
      { id: "mind", number: "04", label: "MIND", title: "Mind and habits coach", description: "Explore mindfulness, conscious living, discipline, and habit development as educational coaching topics. BME will confirm the facilitator, format, availability, and scope before you book.", status: "Enquire", focus: "Mindfulness, personal development, and practical habits.", message: "Hello BME, I’m interested in mind and habits coaching. Please confirm the facilitator, session format, availability, and price." },
      { id: "lifestyle", number: "05", label: "LIFESTYLE", title: "Lifestyle and wellness coach", description: "Discuss lifestyle planning, daily routines, accountability, and general wellness guidance. BME will confirm the coach, programme details, and availability before a booking is agreed.", status: "Enquire", focus: "Lifestyle assessment, routine planning, and accountability.", message: "Hello BME, I’m interested in lifestyle coaching. Please confirm the coach, programme format, availability, and price." },
      { id: "breathwork", number: "06", label: "BREATHWORK", title: "Breathwork and meditation facilitator", description: "Ask about educational or guided breath awareness and meditation sessions. BME will confirm the facilitator, practice, suitability, format and availability before any session is agreed.", status: "Enquire", focus: "Breath awareness, meditation and relaxation practices.", message: "Hello BME, I’m interested in breathwork or meditation. Please confirm the facilitator, format, availability and price." },
      { id: "movement", number: "07", label: "MOVEMENT", title: "Movement and flexibility coach", description: "Discuss mobility, flexibility, balance and posture-focused movement. BME will confirm the coach, session scope, adaptations and availability before you book.", status: "Enquire", focus: "Mobility, flexibility, balance and movement practice.", message: "Hello BME, I’m interested in movement or flexibility coaching. Please confirm the coach, format, availability and price." },
    ],
    coachingServices: [
      {
        id: "personal-training",
        department: "BME Physical Coaching",
        title: "Personal training",
        description: "One-to-one fitness coaching tailored to your goals, current experience, and agreed training plan.",
        duration: "45–60 minutes per session",
        deliveryModes: ["Offline"],
        packages: [
          { name: "1 session", amountNgn: 10000 },
          { name: "4 sessions", amountNgn: 36000 },
          { name: "8 sessions", amountNgn: 68000 },
          { name: "12 sessions", amountNgn: 96000 },
        ],
        status: "Enquire",
      },
      {
        id: "private-yoga",
        department: "BME Yoga & Movement",
        title: "Private yoga",
        description: "A private movement session to explore yoga, flexibility, balance, and breath-led practice.",
        duration: "45–60 minutes",
        deliveryModes: ["Offline"],
        packages: [{ name: "1 session", amountNgn: 8000 }],
        status: "Enquire",
      },
      {
        id: "private-boxing",
        department: "BME Physical Coaching",
        title: "Private boxing",
        description: "Individual boxing and combat-fitness coaching, with format, equipment, and contact level confirmed before booking.",
        duration: "45–60 minutes",
        deliveryModes: ["Offline"],
        packages: [{ name: "1 session", amountNgn: 10000 }],
        status: "Enquire",
      },
      {
        id: "conscious-living",
        department: "BME Mind Coaching",
        title: "Conscious living consultation",
        description: "A guided conversation about self-awareness, personal development, and practical approaches to everyday habits.",
        duration: "45–60 minutes",
        deliveryModes: ["Offline", "Online"],
        packages: [{ name: "1 consultation", amountNgn: 20000 }],
        status: "Enquire",
      },
      {
        id: "lifestyle-coaching",
        department: "BME Lifestyle Coaching",
        title: "Lifestyle coaching",
        description: "A structured period of lifestyle planning, routine development, wellness guidance, and accountability.",
        duration: "4 weeks",
        deliveryModes: ["Offline", "Online"],
        packages: [{ name: "4-week programme", amountNgn: 50000 }],
        status: "Enquire",
      },
      {
        id: "online-personal-coaching",
        department: "BME Physical Coaching",
        title: "Online personal coaching",
        description: "Remote personal coaching with workout planning and agreed progress check-ins.",
        duration: "4 weeks",
        deliveryModes: ["Online"],
        packages: [{ name: "4-week programme", amountNgn: 35000 }],
        status: "Enquire",
      },
      {
        id: "online-yoga",
        department: "BME Yoga & Movement",
        title: "Online yoga membership",
        description: "Monthly online yoga access. BME will confirm the class format, timetable, and included sessions before enrolment.",
        duration: "Monthly",
        deliveryModes: ["Online"],
        packages: [{ name: "1 month", amountNgn: 10000 }],
        status: "Enquire",
      },
      {
        id: "online-mind-coaching",
        department: "BME Mind Coaching",
        title: "Online mind coaching",
        description: "An online educational coaching session focused on mindfulness, personal development, or habit-building goals.",
        duration: "45–60 minutes",
        deliveryModes: ["Online"],
        packages: [{ name: "1 session", amountNgn: 15000 }],
        status: "Enquire",
      },
    ],
    educationSubjects: [
      { title: "BME 101: Body, Mind, and Energy", description: "A proposed introduction to the BME framework: the human body, mind and energy; how they relate; physical and mental awareness; human experience; and living the BME philosophy. Course format and learning outcomes will be shared when confirmed.", status: "Enquire" },
      { title: "The science of human wholeness", description: "Explore how BME brings physical wellbeing, awareness, and everyday habits together. Educational discussion will distinguish established scientific findings from philosophical interpretation and traditional practice; it is not clinical advice.", status: "Enquire" },
      { title: "Self-awareness and discipline", description: "Planned learning on reflection, personal discipline, clarity, and how habits shape everyday choices. Course materials and delivery details are not yet published.", status: "Enquire" },
      { title: "Breath and the body", description: "An educational introduction to breath and movement, with practical context and appropriate guidance. Any session format and facilitator will be confirmed before enrolment.", status: "Enquire" },
      { title: "Subtle-energy concepts", description: "Topics such as prana, kundalini, bandhas, and mudras may be explored as educational and cultural concepts, not as medical treatments or established clinical guidance.", status: "Future Development" },
      { title: "Meditation and conscious living", description: "Proposed material on attention, reflection, and practical approaches to conscious living. Content, format, and availability will be announced when ready.", status: "Enquire" },
      { title: "Personal development courses", description: "Planned subjects include understanding fear, self-doubt, ego, mental clarity, the psychology of habits, self-observation, simplicity and personal freedom. Course materials and enrolment are not yet available.", status: "Future Development" },
      { title: "Digital learning resources", description: "The longer-term learning catalogue may include e-books, PDFs, audio and video lessons, quizzes, assessments and certificates where appropriate. Resources will be listed when they are ready to access.", status: "Future Development" },
    ],
    onlineProgrammes: [
      { title: "7-Day Fitness Starter", description: "A planned first-week introduction to movement and routine building. Before enrolment, BME will confirm the daily schedule, session length, equipment needs, difficulty level, and available modifications.", status: "Future Development" },
      { title: "21-Day Body Reset", description: "A proposed three-week programme for building consistent movement and learning habits. The schedule, activities, time commitment, equipment, and progress tools will be confirmed before launch; “reset” does not mean a medical detox.", status: "Future Development" },
      { title: "30-Day Fitness Challenge", description: "A planned month-long challenge. BME will publish the activity calendar, participation rules, session frequency, support options, and whether it is self-paced or instructor-led before registration opens.", status: "Future Development" },
      { title: "60-Day Body Transformation", description: "A longer-term programme concept for structured training and progress check-ins. Its schedule, measurement approach, participant commitments, and support will be confirmed before launch; individual results are not guaranteed.", status: "Future Development" },
      { title: "90-Day Strength Programme", description: "A proposed strength pathway that may use training phases, progressive practice, and exercise demonstrations. BME will confirm the level, weekly commitment, equipment, and coaching inclusions before enrolment.", status: "Future Development" },
      { title: "Home and beginner workouts", description: "Planned routines for people who want to move at home or are building confidence with exercise. Any programme will explain its level, equipment needs, modifications, and safe starting guidance.", status: "Enquire" },
      { title: "Online yoga and guided wellbeing", description: "The future digital catalogue may include recorded or live yoga, flexibility, meditation, and breathwork. Session length, instructor, access, and availability will be announced when confirmed.", status: "Future Development" },
      { title: "Guides, trackers, and workbooks", description: "Downloadable learning resources are planned to support workout planning, reflection, habit tracking, and continued learning. Titles and access details will be shared when materials are ready.", status: "Enquire" },
      { title: "14-Day Meditation Programme", description: "A proposed guided introduction to meditation and attention practices. Daily activities, audio or video format, time commitment and access details will be published before enrolment.", status: "Future Development" },
      { title: "21-Day Conscious Living Programme", description: "A planned programme for exploring self-awareness, habits, discipline and everyday routines. The curriculum, support and schedule are still to be confirmed.", status: "Future Development" },
      { title: "30-Day Yoga and Wellness Challenge", description: "A future guided challenge that may combine yoga, mobility, recovery and reflection. BME will publish the instructor, daily plan, modifications and participation details before launch.", status: "Future Development" },
    ],
    communityEvents: [
      { title: "Fitness accountability and group challenges", description: "Planned ways for people to encourage one another, share progress, and take part in group movement. Participation format, dates, eligibility, and any fees will be announced before sign-up.", status: "Enquire" },
      { title: "Running, yoga, and conscious-living groups", description: "Community groups may bring people together around movement, reflection, and shared interests. BME will confirm the group format, meeting details, and organisers before activities begin.", status: "Enquire" },
      { title: "Community walks, hikes, and outdoor yoga", description: "Ideas for shared outdoor movement and learning in a group setting. Locations, dates, accessibility, equipment, and registration details are not yet confirmed.", status: "Enquire" },
      { title: "BME Fitness Day", description: "A planned community event centred on movement and fitness. The programme, venue, date, registration, and event arrangements will be shared if and when confirmed.", status: "Future Development" },
      { title: "BME Wellness Day", description: "A proposed gathering for wellness learning, movement, and connection. BME will publish confirmed activities, venue, date, and participation details before inviting registrations.", status: "Future Development" },
      { title: "Seminars, meditation, and retreats", description: "Workshops, gatherings, and retreats are ideas in development, not scheduled events. Confirmed formats, facilitators, dates, locations, and costs will be published before booking.", status: "Future Development" },
      { title: "Online member community", description: "A future digital space for member connection and accountability is part of BME’s long-term vision. No private online community or member forum is currently open.", status: "Future Development" },
      { title: "Member milestones and testimonials", description: "Member achievements, fitness milestones and testimonials may be featured with the member’s permission. These community features are not yet available in a self-service profile.", status: "Future Development" },
      { title: "Member benefits and exclusive resources", description: "Member discounts, exclusive learning, special event access and loyalty rewards are ideas for future membership benefits; none should be assumed until BME publishes the terms.", status: "Future Development" },
      { title: "BME Annual Gathering", description: "A proposed annual community event. The date, location, programme, registration process and any costs will be announced if the event is confirmed.", status: "Future Development" },
    ],
    corporateServices: [
      { title: "Workplace fitness and yoga", description: "Discuss possible movement sessions for your workplace, including group size, format, venue, and timing. BME will confirm whether the service is available and prepare a scope before any booking.", status: "Enquire" },
      { title: "Employee wellness programmes and challenges", description: "Explore ideas for group activities that support movement and participation at work. Goals, duration, delivery format, and employee involvement are agreed with the organisation.", status: "Enquire" },
      { title: "Wellness seminars and workshops", description: "Ask about educational sessions for teams or institutions. Proposed topics, facilitator, audience, length, venue, and fee require confirmation before an engagement is agreed.", status: "Enquire" },
      { title: "Partnerships with organisations", description: "BME welcomes enquiries from schools, universities, hotels, estates, NGOs, and other organisations. Share your audience and goals to begin a conversation about a suitable proposal.", status: "Enquire" },
      { title: "One-time, weekly, monthly, and annual packages", description: "Organisations can enquire about a single event, recurring weekly sessions, monthly programmes or an annual wellness partnership. Scope, dates, staffing and quotations are confirmed directly with BME.", status: "Enquire" },
      { title: "Corporate proposal and quotation enquiries", description: "When contacting BME, include your organisation, contact person, email, phone, requested service, preferred dates and any requirements. A self-service proposal form is not currently available.", status: "Enquire" },
    ],
  },
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function matchesShape<T>(template: T, value: unknown, key = ""): value is T {
  if (typeof template === "string") {
    if (typeof value !== "string" || value.length > 2000) return false;
    if (key.toLowerCase().includes("href")) {
      if (value === "") return true;
      if (value.startsWith("/") && !value.startsWith("//") && !value.includes("\\")) return true;
      try {
        const url = new URL(value);
        return ["https:", "http:", "mailto:", "tel:"].includes(url.protocol);
      } catch {
        return false;
      }
    }
    if (key.toLowerCase().includes("imageurl")) {
      if (value === "") return true;
      if (value.startsWith("/") && !value.startsWith("//") && !value.includes("\\")) return true;
      try {
        return new URL(value).protocol === "https:";
      } catch {
        return false;
      }
    }
    return true;
  }
  if (typeof template === "number") {
    return typeof value === "number" && Number.isInteger(value) && value >= 0;
  }
  if (Array.isArray(template)) {
    if (!Array.isArray(value) || value.length > 50) return false;
    const example = template[0];
    return value.every((item) => example === undefined || matchesShape(example, item));
  }
  if (isRecord(template)) {
    if (!isRecord(value)) return false;
    return Object.entries(template).every(([childKey, childTemplate]) =>
      childKey in value && matchesShape(childTemplate, value[childKey], childKey),
    ) && Object.keys(value).every((childKey) => childKey in template);
  }
  return typeof value === typeof template;
}

export function isSiteContent(value: unknown): value is SiteContent {
  return matchesShape(DEFAULT_SITE_CONTENT, value)
    && value.membershipPlans.every((plan) => plan.amount > 0)
    && Object.values(value.catalogue).every((items) =>
      items.every((item) => ["Available Now", "Coming Soon", "Enquire", "Future Development"].includes(item.status)),
    )
    && value.catalogue.coachingServices.every((service) =>
      service.packages.length > 0 && service.packages.every((item) => item.amountNgn > 0),
    );
}

export function normalizeSiteContent(value: unknown): SiteContent | null {
  if (!isRecord(value)) return null;
  if ("catalogue" in value && !isRecord(value.catalogue)) return null;
  const savedHome = isRecord(value.home) ? value.home : {};
  const savedSettings = isRecord(value.settings) ? value.settings : {};
  const savedHero = isRecord(savedHome.hero) ? savedHome.hero : {};
  const savedPrograms = isRecord(savedHome.programs) ? savedHome.programs : {};
  const isDefaultBmePhone = savedSettings.phone === "09064322414";
  const isDefaultBmeEmail = savedSettings.email === "exceptionalnumberedoasis@gmail.com";
  const isDefaultBmeTagline = savedSettings.tagline === "Body, Mind and Energy for human wholeness.";
  const isDefaultBmeHero = savedHero.title === "A strong, flexible body."
    && savedHero.accent === "A clear mind.\nVibrant energy.";
  const isLegacyDefaultHero = savedHero.title === "Move with" && savedHero.accent === "purpose.";
  const isLegacyBmeHero = savedHero.title === "Stronger body."
    && savedHero.accent === "Stronger mind.\nBetter you.";
  const isLegacyDefaultSchedule = savedPrograms.scheduleTime === "7:00–9:00 AM";
  const hero = {
    ...DEFAULT_SITE_CONTENT.home.hero,
    ...savedHero,
    ...(isLegacyDefaultHero ? {
      eyebrow: DEFAULT_SITE_CONTENT.home.hero.eyebrow,
      title: DEFAULT_SITE_CONTENT.home.hero.title,
      accent: DEFAULT_SITE_CONTENT.home.hero.accent,
      lead: DEFAULT_SITE_CONTENT.home.hero.lead,
      supportingCopy: DEFAULT_SITE_CONTENT.home.hero.supportingCopy,
    } : {}),
    ...(isLegacyBmeHero ? { accent: DEFAULT_SITE_CONTENT.home.hero.accent } : {}),
    ...(isDefaultBmeHero ? {
      title: DEFAULT_SITE_CONTENT.home.hero.title,
      accent: DEFAULT_SITE_CONTENT.home.hero.accent,
    } : {}),
  };
  const programs = {
    ...DEFAULT_SITE_CONTENT.home.programs,
    ...savedPrograms,
    ...(isLegacyDefaultSchedule ? {
      scheduleLabel: DEFAULT_SITE_CONTENT.home.programs.scheduleLabel,
      scheduleTime: DEFAULT_SITE_CONTENT.home.programs.scheduleTime,
    } : {}),
  };
  const catalogue = isRecord(value.catalogue) ? value.catalogue : {};
  const mergedCatalogue = {
    ...DEFAULT_SITE_CONTENT.catalogue,
    ...catalogue,
  };
  const savedRoles = Array.isArray(catalogue.coachingRoles) ? catalogue.coachingRoles : [];
  const savedRoleIds = new Set(savedRoles.filter(isRecord).map((role) => role.id).filter((id): id is string => typeof id === "string"));
  const coachingRoles = [
    ...savedRoles,
    ...DEFAULT_SITE_CONTENT.catalogue.coachingRoles.filter((role) => !savedRoleIds.has(role.id)),
  ];
  const normalized = {
    ...value,
    settings: {
      ...DEFAULT_SITE_CONTENT.settings,
      ...savedSettings,
      ...(isDefaultBmePhone ? { phone: DEFAULT_SITE_CONTENT.settings.phone } : {}),
      ...(isDefaultBmeEmail ? { email: DEFAULT_SITE_CONTENT.settings.email } : {}),
      ...(savedSettings.address === "15 Omotayo Awoyemi Crescent, Sabo Oniba, Ojo, Lagos, Nigeria"
        ? { address: DEFAULT_SITE_CONTENT.settings.address }
        : {}),
      ...(isDefaultBmeTagline ? { tagline: DEFAULT_SITE_CONTENT.settings.tagline } : {}),
    },
    home: {
      ...savedHome,
      hero,
      programs,
    },
    catalogue: Object.fromEntries(
      Object.entries(mergedCatalogue).map(([key, items]) => [
        key,
        Array.isArray(key === "coachingRoles" ? coachingRoles : items)
          ? (key === "coachingRoles" ? coachingRoles : items as unknown[]).map((item) =>
              isRecord(item) && item.status === "Coming Soon" ? { ...item, status: "Enquire" } : item,
            )
          : items,
      ]),
    ),
  };
  return isSiteContent(normalized) ? normalized : null;
}

export const getPublicSiteContent = cache(async (): Promise<SiteContent> => {
  unstable_noStore();
  if (!getSupabaseConfig()) return DEFAULT_SITE_CONTENT;

  const supabase = createSupabasePublicServerClient();
  let result;
  try {
    result = await supabase
      .from("site_content")
      .select("content")
      .eq("id", "public")
      .maybeSingle();
  } catch (error) {
    if (!(error instanceof TypeError)) throw error;
    console.error("Public site content could not reach Supabase; serving bundled site content.", error);
    return DEFAULT_SITE_CONTENT;
  }
  const { data, error } = result;

  if (error) {
    if (error.code === "42P01" || error.code === "PGRST205") return DEFAULT_SITE_CONTENT;
    throw new Error(`Unable to load public site content: ${error.message}`);
  }
  if (!data) return DEFAULT_SITE_CONTENT;
  const normalizedContent = normalizeSiteContent(data.content);
  if (!normalizedContent) {
    throw new Error("Saved site content has an invalid structure. Open the admin content editor and save it again.");
  }
  return normalizedContent;
});
