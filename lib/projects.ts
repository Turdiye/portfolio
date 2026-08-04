export type Locale = "ru" | "en";

export interface ProjectCopy {
  /** Что это за сайт и для кого. */
  purpose: string;
  /** Что он умеет — 3 пункта. */
  does: string[];
  kind: string;
}

export interface Project {
  slug: string;
  name: string;
  year: string;
  image: string;
  /** Два цвета, из которых строится подложка карточки. */
  accent: [string, string];
  stack: string[];
  /**
   * Ссылка на живое демо. Если null — вместо кнопки «Открыть сайт»
   * на карточке показывается пометка «демо недоступно».
   */
  live: string | null;
  ru: ProjectCopy;
  en: ProjectCopy;
}

export const projects: Project[] = [
  {
    slug: "kiyim",
    name: "KIYIM.UZ",
    year: "2026",
    image: "/work/kiyim.webp",
    accent: ["#c9a227", "#8a5a2b"],
    stack: ["React 18", "Vite", "Telegram Bot API", "lucide-react"],
    live: "https://kiyim-shop.vercel.app",
    ru: {
      kind: "Интернет-магазин",
      purpose:
        "Магазин одежды для ташкентского рынка. Сделан под реальный сценарий локальной торговли: покупатель оформляет заказ и платит прямым переводом на карту, без эквайринга и комиссий банка.",
      does: [
        "Каталог с категориями, карточками товаров, выбором размера и корзиной",
        "Оформление заказа в три шага: контакты → P2P-оплата на Uzcard/Humo → подтверждение",
        "Каждый заказ автоматически падает владельцу в Telegram: состав, сумма, имя, телефон, адрес",
      ],
    },
    en: {
      kind: "E-commerce",
      purpose:
        "A clothing store built for the Tashkent market. It follows how local retail actually works: the customer places an order and pays by direct card transfer — no payment gateway, no bank fees.",
      does: [
        "Catalogue with categories, product cards, size picker and cart",
        "Three-step checkout: contacts → P2P transfer to an Uzcard/Humo card → confirmation",
        "Every order lands in the owner's Telegram automatically: items, total, name, phone, address",
      ],
    },
  },
  {
    slug: "obzhig",
    name: "ОБЖИГ",
    year: "2026",
    image: "/work/obzhig.webp",
    accent: ["#e0a63c", "#7a4a22"],
    stack: ["React 18", "Vite", "Formspree"],
    live: "https://obzhig-landing.vercel.app",
    ru: {
      kind: "Лендинг",
      purpose:
        "Лендинг кофейни с собственной обжарочной. Задача — рассказать историю заведения, показать, что варят на этой неделе, и собирать брони столиков без своего сервера и админки.",
      does: [
        "Секции: история обжарщиков, меню недели, этикетка обжарки, «как найти»",
        "Форма бронирования на Formspree — заявки приходят прямо на почту владельца",
        "Появление блоков при прокрутке на собственном хуке useReveal",
      ],
    },
    en: {
      kind: "Landing page",
      purpose:
        "A landing page for a coffee shop with its own roastery. The goal: tell the story, show what is being brewed this week, and collect table bookings without a server or an admin panel.",
      does: [
        "Sections: the roasters' story, weekly menu, roast label, how to find us",
        "Booking form powered by Formspree — requests go straight to the owner's inbox",
        "Scroll-triggered section reveals built on a custom useReveal hook",
      ],
    },
  },
  {
    slug: "nebula",
    name: "Nebula",
    year: "2026",
    image: "/work/nebula.webp",
    accent: ["#7c5cff", "#37e2d5"],
    stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4"],
    live: "https://nebula-puce-five.vercel.app",
    ru: {
      kind: "Продающий лендинг",
      purpose:
        "Лендинг технологического стартапа: одна страница, которая должна довести посетителя до заявки. Пример того, как я делаю продающие страницы под продукт или услугу.",
      does: [
        "Hero со сменяющимися формулировками и счётчиками метрик, которые считают при прокрутке",
        "Блок преимуществ: карточки с 3D-наклоном за курсором и подсветкой",
        "Отзывы клиентов каруселью и форма подписки с валидацией и состояниями отправки",
      ],
    },
    en: {
      kind: "Marketing landing",
      purpose:
        "A landing page for a tech startup: one page whose only job is turning a visitor into a lead. An example of how I build sales pages for a product or a service.",
      does: [
        "Hero with rotating headlines and metric counters that animate on scroll",
        "Feature cards that tilt in 3D toward the cursor with a following spotlight",
        "Testimonial carousel and a subscribe form with validation and submit states",
      ],
    },
  },
  {
    slug: "sloi",
    name: "Слои",
    year: "2026",
    image: "/work/sloi.webp",
    accent: ["#b8ff3d", "#2fd6c0"],
    stack: ["Astro 7", "Markdown", "Tailwind CSS 4"],
    live: "https://sloi-two.vercel.app",
    ru: {
      kind: "Блог / контент-сайт",
      purpose:
        "Журнал о вебе. Статьи пишутся в обычных текстовых файлах Markdown, а сайт собирается в чистый HTML — грузится мгновенно и почти ничего не стоит в хостинге.",
      does: [
        "Архив по годам, страницы тегов и RSS-лента",
        "Анимированный переход из карточки статьи в саму статью — без перезагрузки страницы",
        "Оглавление статьи с подсветкой раздела, который сейчас на экране",
      ],
    },
    en: {
      kind: "Blog / content site",
      purpose:
        "A magazine about the web. Articles are plain Markdown files and the site compiles to static HTML — it loads instantly and costs almost nothing to host.",
      does: [
        "Archive grouped by year, tag pages and an RSS feed",
        "Animated morph from the article card into the article itself, with no page reload",
        "Table of contents that highlights the section currently on screen",
      ],
    },
  },
  {
    slug: "portfolio-nuxt",
    name: "Верещагин",
    year: "2026",
    image: "/work/portfolio-nuxt.webp",
    accent: ["#ff4a1c", "#f2ede3"],
    stack: ["Nuxt 3", "Vue 3", "TypeScript", "Tailwind CSS 4"],
    live: "https://folio-puce-ten.vercel.app",
    ru: {
      kind: "Многостраничный сайт",
      purpose:
        "Портфолио дизайнера из трёх страниц. Показывает, как я собираю многостраничные сайты: навигация, каталог работ и страница связи в едином оформлении.",
      does: [
        "Три страницы с плавными переходами: главная, проекты, контакты",
        "Фильтр работ по тегам — сетка перестраивается анимацией, а не перескоком",
        "Форма связи с валидацией, подписями внутри полей и экраном успеха",
      ],
    },
    en: {
      kind: "Multi-page site",
      purpose:
        "A three-page designer portfolio. It shows how I build multi-page sites: navigation, a filterable work catalogue and a contact page under one visual system.",
      does: [
        "Three pages with animated transitions: home, projects, contacts",
        "Tag filter where the grid re-flows with motion instead of jumping",
        "Contact form with validation, floating labels and a success state",
      ],
    },
  },
];
