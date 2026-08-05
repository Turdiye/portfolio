/**
 * ────────────────────────────────────────────────────────────────
 *  Единственный файл, который нужно отредактировать под себя.
 *  The only file you need to edit.
 * ────────────────────────────────────────────────────────────────
 */

export const site = {
  brand: "Rashid Turdiev",

  /** Имя разбито на две части — вторая подсвечивается золотом в шапке и подвале. */
  brandParts: { first: "Rashid", last: "Turdiev" },

  contacts: {
    email: "abdurashidturdiev@icloud.com",
    telegram: {
      label: "@turd13v",
      href: "https://t.me/turd13v",
    },
    github: {
      label: "@Turdiye",
      href: "https://github.com/Turdiye",
    },
  },

  /** Город и часовой пояс — показываются в шапке и в контактах. */
  location: { ru: "Узбекистан · GMT+5", en: "Uzbekistan · GMT+5" },
} as const;
