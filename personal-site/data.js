// ============================================================
// 网站内容都在这个文件里维护。改完保存、刷新页面即可生效。
// 每个字段都有 en / zh 两个版本，对应页面右上角的语言切换。
// ============================================================

const SITE = {
  // 联系邮箱（页面底部 Contact 按钮）
  email: "xios4109@gmail.com",

  // Jaceai 频道主页链接 —— TODO: 换成真实频道地址
  channelUrl: "https://www.youtube.com/@Jaceai",
};

// ---------- 文案（按语言） ----------
const I18N = {
  en: {
    nav_about: "About",
    nav_products: "Products",
    nav_travel: "Travel",
    nav_videos: "Videos",
    nav_contact: "Contact",

    hero_kicker: "AI Builder · Researcher · Travel Curator",
    hero_title: "Hi, I'm Jace.",
    hero_sub:
      "Former university lecturer, PhD researcher at the intersection of AI and sport science. I ship AI products through vibe coding, curate bespoke high-end journeys across China, and share what I learn on the Jaceai channel.",
    hero_cta_products: "See my products",
    hero_cta_contact: "Get in touch",

    about_label: "About",
    about_title: "From the lecture hall to the build log",
    about_lead:
      "I spent years teaching at university before going all-in on building. Today my work runs on three tracks: AI products built end-to-end with vibe coding, a high-end travel service that opens China to international travelers, and a video channel documenting the journey.",

    products_label: "Vibe Coding",
    products_title: "Products I've shipped",
    products_intro:
      "Built fast, tested with real users, and iterated in public. Each of these went from idea to working product through AI-assisted development.",

    travel_label: "China Travel with Joe",
    travel_title: "Bespoke high-end journeys across China",
    travel_intro:
      "I founded a boutique travel company for non-Chinese travelers who want China at its best — deep cultural immersion with none of the friction. As a former lecturer, I curate every journey personally.",
    travel_quote:
      "“If you want some of the most distinctive experiences of your life in China, let's design your journey together.”",
    travel_cta: "Plan your journey",

    videos_label: "Jaceai Channel",
    videos_title: "Latest from the channel",
    videos_intro:
      "Videos on AI, building products, and life as a researcher-founder.",
    videos_more: "Visit the full channel →",

    contact_label: "Contact",
    contact_title: "Let's talk",
    contact_intro:
      "Whether it's a product collaboration, a bespoke China journey, or the channel — my inbox is open.",
    contact_cta: "Email me",

    footer_text: "© 2026 Jace · Built with vibe coding",
  },

  zh: {
    nav_about: "个人简介",
    nav_products: "产品",
    nav_travel: "高端旅游",
    nav_videos: "视频",
    nav_contact: "联系",

    hero_kicker: "AI 产品 · 科研 · 高端旅游策展",
    hero_title: "你好，我是 Jace。",
    hero_sub:
      "前大学老师，AI × 体育科学方向博士研究者。我用 Vibe Coding 打造 AI 产品，为海外旅行者策划高端定制中国之旅，并在 Jaceai 频道分享一路所学。",
    hero_cta_products: "看看我的产品",
    hero_cta_contact: "联系我",

    about_label: "关于我",
    about_title: "从大学讲台到产品一线",
    about_lead:
      "在大学任教多年后，我选择全力投入创造。现在我的工作有三条主线：用 Vibe Coding 端到端打造 AI 产品；创立高端旅游公司，带海外旅行者深度体验中国；以及用视频频道记录这一路的思考与实践。",

    products_label: "Vibe Coding",
    products_title: "我做过的产品",
    products_intro:
      "快速构建、真实用户验证、公开迭代。以下每一个产品，都是借助 AI 协作开发从想法走到可用产品的。",

    travel_label: "Joe 带你游中国",
    travel_title: "高端定制中国之旅",
    travel_intro:
      "我创立了一家面向非华人旅行者的精品旅游公司——深度文化沉浸，零摩擦体验。作为前大学老师，每一段行程都由我亲自策展。",
    travel_quote:
      "「如果你想在中国获得一些最有特色的人生体验，欢迎找我定制你的专属行程。」",
    travel_cta: "定制你的行程",

    videos_label: "Jaceai 频道",
    videos_title: "频道最新视频",
    videos_intro: "关于 AI、产品构建，以及研究者兼创业者生活的视频内容。",
    videos_more: "前往完整频道 →",

    contact_label: "联系方式",
    contact_title: "聊聊吧",
    contact_intro:
      "无论是产品合作、高端定制旅行，还是频道相关——欢迎随时来信。",
    contact_cta: "给我写邮件",

    footer_text: "© 2026 Jace · 由 Vibe Coding 构建",
  },
};

// ---------- 个人简介要点 ----------
const ABOUT_FACTS = [
  {
    en: "Former university lecturer — culture and knowledge run through everything I build.",
    zh: "前大学老师——文化与知识深度是我所有作品的底色。",
  },
  {
    en: "PhD researcher working at the crossover of AI and sport science.",
    zh: "AI × 体育科学交叉方向的博士研究者。",
  },
  {
    en: "Founder of a high-end inbound travel company for international visitors to China.",
    zh: "高端入境旅游公司创始人，服务来华的海外旅行者。",
  },
  {
    en: "Creator of the Jaceai channel — documenting AI products and the builder's journey.",
    zh: "Jaceai 频道创作者——记录 AI 产品与创造者之路。",
  },
];

// ---------- Vibe Coding 产品 ----------
// status 可选: "live" | "beta" | "building"
// link 没有就填 null（卡片不会显示链接按钮）
const PRODUCTS = [
  {
    name: "WETI",
    status: "live",
    link: null, // TODO: 填产品网址
    tagline: {
      en: "AI-powered deep personal & relationship insight reports",
      zh: "AI 驱动的个人与双人关系深度报告",
    },
    description: {
      en: "Bilingual (EN/中文) AI reports with a full online payment flow. From personal deep-dive profiles to two-person compatibility readings, generated end-to-end by AI.",
      zh: "中英双语 AI 报告，完整在线支付流程。从个人深度档案到双人合盘解读，全流程 AI 生成。",
    },
  },
  {
    name: "今日份 Daily",
    status: "building",
    link: null,
    tagline: {
      en: "A daily planning app that turns intention into execution",
      zh: "把「想做」变成「做完」的每日计划工具",
    },
    description: {
      en: "A lightweight daily-mode planner: one day, one focus, physical triggers over willpower.",
      zh: "轻量级每日模式计划软件：一天一个主攻方向，用物理触发替代意志力。",
    },
  },
  {
    name: "Auto-Publish Pipeline",
    status: "building",
    link: null,
    tagline: {
      en: "Fully automated content publishing across platforms",
      zh: "跨平台全自动内容发布系统",
    },
    description: {
      en: "An ADB-driven automation pipeline that takes finished content and distributes it across platforms without manual posting.",
      zh: "基于 ADB 的自动化流水线，内容做完后自动分发到各平台，无需手动发布。",
    },
  },
];

// ---------- 高端旅游卖点 ----------
const TRAVEL_POINTS = [
  {
    title: { en: "Cultural curation", zh: "文化策展" },
    text: {
      en: "Journeys designed by a former lecturer: hidden gems, master artisans, and stories you won't find in any guidebook.",
      zh: "由前大学老师亲自设计的行程：隐藏的瑰宝、手工艺大师、旅行手册上找不到的故事。",
    },
  },
  {
    title: { en: "Zero friction", zh: "零摩擦体验" },
    text: {
      en: "Payments, internet access, language, logistics — every common pain point for foreign visitors, handled before you land.",
      zh: "支付、网络、语言、交通——海外游客在中国的每个常见痛点，落地前已全部安排妥当。",
    },
  },
  {
    title: { en: "Truly bespoke", zh: "真正的定制" },
    text: {
      en: "From a helicopter over the Great Wall to a private tea-horse-road retreat in Yunnan — every itinerary is built around you.",
      zh: "从直升机俯瞰长城，到云南茶马古道的私享之旅——每一份行程都围绕你来设计。",
    },
  },
];

// ---------- Jaceai 频道视频 ----------
// TODO: 把 id 换成真实的 YouTube 视频 ID（链接 watch?v= 后面那串）
// 也可以增删条目，页面会自动排版。
const VIDEOS = [
  {
    id: "VIDEO_ID_1",
    title: {
      en: "Video title goes here",
      zh: "这里填视频标题",
    },
  },
  {
    id: "VIDEO_ID_2",
    title: {
      en: "Video title goes here",
      zh: "这里填视频标题",
    },
  },
  {
    id: "VIDEO_ID_3",
    title: {
      en: "Video title goes here",
      zh: "这里填视频标题",
    },
  },
];
