/**
 * ────────────────────────────────────────────────────────────────
 *  Единственный файл, который нужно отредактировать под себя.
 *  The only file you need to edit.
 * ────────────────────────────────────────────────────────────────
 */

export const site = {
  brand: "R.Community",

  contacts: {
    email: "abdurashidturdiev@icloud.com",
    telegram: {
      label: "@turd13v",
      href: "https://t.me/turd13v",
    },
  },

  /** Город и часовой пояс — показываются в шапке и в контактах. */
  location: { ru: "Узбекистан · GMT+5", en: "Uzbekistan · GMT+5" },
} as const;
