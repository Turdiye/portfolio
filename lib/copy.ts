import type { Locale } from "./projects";

export const copy = {
  ru: {
    htmlLang: "ru",
    meta: {
      title: "Rashid Turdiev — разработка сайтов под ключ",
      description:
        "Делаю сайты: лендинги, интернет-магазины, веб-приложения и блоги. React, Next.js, Vue, Astro. Портфолио из пяти проектов.",
    },
    nav: {
      about: "Обо мне",
      work: "Работы",
      services: "Услуги",
      process: "Процесс",
      contact: "Связаться",
      switchTo: "EN",
      switchLabel: "Switch to English",
    },
    hero: {
      status: "Открыт для заказов",
      lines: ["Сайты, которые", "не стыдно", "показать"],
      lead: "Меня зовут Рашид. Делаю сайты под ключ — от первой строчки до рабочей ссылки: лендинги, интернет-магазины, дашборды и веб-приложения. Пишу код сам, поэтому макет и результат не расходятся.",
      ctaPrimary: "Обсудить проект",
      ctaSecondary: "Смотреть работы",
      photoAlt: "Портрет Рашида Турдиева, фулстак-разработчика",
    },
    ticker: [
      "разработка сайтов",
      "интернет-магазины",
      "лендинги",
      "веб-приложения",
      "адаптивная вёрстка",
      "анимации",
      "деплой и поддержка",
    ],
    stats: [
      { value: "5", label: "проектов в портфолио" },
      { value: "4", label: "разных стека" },
      { value: "3", label: "экосистемы: React, Vue, Astro" },
      { value: "100%", label: "адаптив: от телефона до 4K" },
    ],
    about: {
      label: "Обо мне",
      title: "Пишу код сам —\nи отвечаю за результат",
      photoAlt: "Рашид Турдиев за работой",
      paragraphs: [
        "Пишу код каждый день. Собрал портфолио из пяти проектов на разных стеках — от React-магазина с интеграцией в Telegram до статического блога на Astro. Учусь быстро и не боюсь новых технологий: Nebula сделана на Next.js 16 и React 19, вышедших буквально недавно.",
        "Работаю фулстаком: делаю и интерфейс, и всё, что за ним. Начинал с фронтенда — здесь результат виден сразу: интерфейс либо работает и нравится человеку, либо нет, честная обратная связь без долгих объяснений. Но одним интерфейсом дело не заканчивается: форма должна дойти до почты, заказ — до Telegram, данные — до базы. Поэтому серверная часть тоже на мне — API, интеграции, база, деплой и домен. Клиенту не нужно искать второго исполнителя, чтобы сайт заработал по-настоящему.",
      ],
      quote: "Пишу код сам, поэтому дизайн и результат не расходятся.",
      quoteCaption: "Рашид Турдиев · фулстак-разработчик",
      pointsLabel: "Чем отличаюсь",
      points: [
        {
          name: "Один человек — весь путь",
          copy: "Дизайн, вёрстка, логика, деплой и домен в одних руках. Не нужно сводить макет одного исполнителя с кодом другого.",
        },
        {
          name: "Показываю, а не рассказываю",
          copy: "Все пять проектов открываются по ссылке прямо сейчас. Скриншоты сняты с работающих сборок, а не с макетов.",
        },
        {
          name: "Свежий стек без страха",
          copy: "Next.js 16, React 19, Tailwind 4, Astro — беру актуальные версии и разбираюсь по документации, а не по устаревшим туториалам.",
        },
      ],
    },
    work: {
      label: "Работы",
      title: "Пять проектов,\nдоведённых до конца",
      lead: "Собственные проекты — от интернет-магазина с оплатой до статического блога. Каждый собирается и запускается одной командой; скриншоты сняты с работающих сборок.",
      purposeLabel: "Для чего",
      doesLabel: "Что умеет",
      stackLabel: "Стек",
      liveCta: "Открыть сайт",
      noLive: "Демо готовится",
    },
    services: {
      label: "Услуги и цены",
      title: "Что я делаю\nи сколько это стоит",
      lead: "Цена зависит от объёма: сколько экранов, нужны ли интеграции и админка. Точную сумму называю после разговора — и дальше она не меняется.",
      priceUnit: "под ключ",
      priceNote: "Цены указаны за проект под ключ: дизайн, код, деплой и домен.",
      items: [
        {
          name: "Лендинг",
          copy: "Одностраничный сайт под товар, услугу или событие. Структура, тексты в связке с вами, анимации и форма заявки, которая доходит до почты или в Telegram.",
          meta: "до 3 дней",
          price: "$170 – 200",
        },
        {
          name: "Интернет-магазин",
          copy: "Каталог, карточки товаров, корзина и оформление заказа. Оплата переводом на карту или подключение платёжной системы. Уведомления о заказах — куда удобно.",
          meta: "до 7 дней",
          price: "$350 – 700",
        },
        {
          name: "Веб-приложение",
          copy: "Интерфейсы, где есть состояние и данные: дашборды, личные кабинеты, калькуляторы, панели с графиками и подключением к API.",
          meta: "до 7 дней",
          price: "$550 – 1100",
        },
        {
          name: "Блог и контент-сайт",
          copy: "Статьи, портфолио, база знаний. Статическая сборка — сайт грузится мгновенно, дёшев в хостинге и устойчив к нагрузке.",
          meta: "до 3 дней",
          price: "$150 – 250",
        },
      ],
    },
    payments: {
      label: "Оплата",
      title: "Как принимаю оплату",
      lead: "Два способа — выбираете удобный при старте проекта. Реквизиты присылаю в переписке.",
      methods: [
        {
          name: "Payoneer",
          copy: "Международный перевод. Подходит, если вы за пределами Узбекистана и платите в долларах.",
        },
        {
          name: "P2P на карту Visa",
          copy: "Перевод с карты на карту — занимает пару минут. Удобно для клиентов из Узбекистана и СНГ.",
        },
      ],
    },
    process: {
      label: "Как работаем",
      title: "Четыре шага\nбез сюрпризов",
      steps: [
        {
          name: "Разговор",
          copy: "Выясняем, что за проект, кто клиент и что считается результатом. Фиксируем объём и сроки письменно.",
        },
        {
          name: "Прототип",
          copy: "Показываю структуру и первый экран. На этом этапе менять что угодно ещё дёшево.",
        },
        {
          name: "Разработка",
          copy: "Собираю сайт с проверкой на телефоне и ноутбуке. Промежуточную версию видно по ссылке в любой момент.",
        },
        {
          name: "Запуск",
          copy: "Деплой на домен, подключение почты и аналитики. Дальше — правки и поддержка по договорённости.",
        },
      ],
    },
    contact: {
      label: "Контакты",
      title: "Расскажите\nо задаче",
      lead: "Напишите пару абзацев: что за проект, для кого и к какому сроку. Отвечу в течение дня и скажу честно, подхожу ли я под задачу.",
      copyEmail: "Скопировать",
      copied: "Скопировано",
      availability: "Беру один-два проекта одновременно",
    },
    footer: {
      built: "Сайт собран на Next.js, React и Tailwind CSS",
      rights: "Все права защищены",
    },
  },

  en: {
    htmlLang: "en",
    meta: {
      title: "Rashid Turdiev — websites built end to end",
      description:
        "I build websites: landing pages, online stores, web apps and blogs. React, Next.js, Vue, Astro. A portfolio of five projects.",
    },
    nav: {
      about: "About",
      work: "Work",
      services: "Services",
      process: "Process",
      contact: "Contact",
      switchTo: "RU",
      switchLabel: "Переключить на русский",
    },
    hero: {
      status: "Available for work",
      lines: ["Websites", "worth", "showing off"],
      lead: "I'm Rashid. I build websites end to end — from the first line of code to a working link: landing pages, online stores, dashboards and web apps. I write the code myself, so the design and the result never drift apart.",
      ctaPrimary: "Start a project",
      ctaSecondary: "See the work",
      photoAlt: "Portrait of Rashid Turdiev, full-stack developer",
    },
    ticker: [
      "web development",
      "online stores",
      "landing pages",
      "web apps",
      "responsive layouts",
      "animation",
      "deploy & support",
    ],
    stats: [
      { value: "5", label: "projects in the portfolio" },
      { value: "4", label: "different stacks" },
      { value: "3", label: "ecosystems: React, Vue, Astro" },
      { value: "100%", label: "responsive: phone to 4K" },
    ],
    about: {
      label: "About me",
      title: "I write the code —\nand own the result",
      photoAlt: "Rashid Turdiev at work",
      paragraphs: [
        "I write code every day. My portfolio is five projects across different stacks — from a React store wired into Telegram to a static blog on Astro. I learn fast and I'm not afraid of new technology: Nebula is built on Next.js 16 and React 19, both released only recently.",
        "I work full-stack: I build the interface and everything behind it. Frontend is where I started — the result shows up immediately, an interface either works and feels right to a person or it doesn't, honest feedback with no long explanations needed. But it doesn't stop at the interface: a form has to reach your inbox, an order has to reach Telegram, data has to reach a database. So the server side is mine too — APIs, integrations, database, deployment and domain. No second contractor needed to make the site actually work.",
      ],
      quote: "I write the code myself, so the design and the result never drift apart.",
      quoteCaption: "Rashid Turdiev · full-stack developer",
      pointsLabel: "What sets me apart",
      points: [
        {
          name: "One person, start to finish",
          copy: "Design, markup, logic, deployment and domain in one pair of hands. No stitching one freelancer's mockup onto another's code.",
        },
        {
          name: "I show, I don't tell",
          copy: "All five projects open at a live link right now. Every screenshot is taken from a working build, never from a mockup.",
        },
        {
          name: "Current stack, no fear",
          copy: "Next.js 16, React 19, Tailwind 4, Astro — I take the current versions and work from the docs, not from outdated tutorials.",
        },
      ],
    },
    work: {
      label: "Work",
      title: "Five projects,\nfinished properly",
      lead: "Personal projects — from an online store with checkout to a static blog. Each one builds and runs with a single command; every screenshot is taken from a working build.",
      purposeLabel: "What it's for",
      doesLabel: "What it does",
      stackLabel: "Stack",
      liveCta: "Open the site",
      noLive: "Demo coming soon",
    },
    services: {
      label: "Services & pricing",
      title: "What I build,\nand what it costs",
      lead: "Price depends on scope: how many screens, whether you need integrations and an admin panel. I name the exact figure after we talk — and it doesn't move after that.",
      priceUnit: "all in",
      priceNote: "Prices are per finished project: design, code, deployment and domain.",
      items: [
        {
          name: "Landing page",
          copy: "A single page for a product, a service or an event. Structure, copy written together with you, motion, and a lead form that actually reaches your inbox or Telegram.",
          meta: "up to 3 days",
          price: "$170 – 200",
        },
        {
          name: "Online store",
          copy: "Catalogue, product pages, cart and checkout. Card transfer or a payment provider, plus order notifications wherever you want them.",
          meta: "up to 7 days",
          price: "$350 – 700",
        },
        {
          name: "Web app",
          copy: "Interfaces with state and data: dashboards, client portals, calculators, panels with charts and API integrations.",
          meta: "up to 7 days",
          price: "$550 – 1100",
        },
        {
          name: "Blog & content site",
          copy: "Articles, portfolios, knowledge bases. Statically built — instant to load, cheap to host and unbothered by traffic spikes.",
          meta: "up to 3 days",
          price: "$150 – 250",
        },
      ],
    },
    payments: {
      label: "Payment",
      title: "How I take payment",
      lead: "Two options — pick whichever suits you when we start. I send the details over chat.",
      methods: [
        {
          name: "Payoneer",
          copy: "International transfer. The right choice if you're outside Uzbekistan and paying in dollars.",
        },
        {
          name: "P2P to a Visa card",
          copy: "Card-to-card transfer, done in a couple of minutes. Convenient for clients in Uzbekistan and the CIS.",
        },
      ],
    },
    process: {
      label: "How it works",
      title: "Four steps,\nno surprises",
      steps: [
        {
          name: "Talk",
          copy: "We work out what the project is, who it's for and what counts as done. Scope and timeline get written down.",
        },
        {
          name: "Prototype",
          copy: "You see the structure and the first screen. Changing anything is still cheap at this point.",
        },
        {
          name: "Build",
          copy: "I build it, checking on phone and laptop as I go. A live preview link is available at any moment.",
        },
        {
          name: "Launch",
          copy: "Deploy to your domain, wire up email and analytics. After that — edits and support as agreed.",
        },
      ],
    },
    contact: {
      label: "Contact",
      title: "Tell me about\nthe project",
      lead: "Send a couple of paragraphs: what it is, who it's for and when you need it. I reply within a day and tell you honestly whether I'm the right fit.",
      copyEmail: "Copy",
      copied: "Copied",
      availability: "Taking one or two projects at a time",
    },
    footer: {
      built: "Built with Next.js, React and Tailwind CSS",
      rights: "All rights reserved",
    },
  },
} as const;

export type Copy = (typeof copy)[Locale];
