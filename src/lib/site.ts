/**
 * Контакты и адреса сайта. Телефон, WhatsApp, Telegram и почта — реальные, от Владислава.
 * `url` — адрес, на котором конструктор опубликован сейчас (github.io). Свой домен
 * ещё не куплен: подставлять его сюда нельзя, иначе логотип, «В каталог» и «поделиться»
 * ведут в никуда. При покупке домена менять здесь и в `SITE_URL` файла
 * astro.config.mjs основного сайта.
 */
export const SITE = {
  name: 'Василиса',
  tagline: 'Мебель для дома в Санкт-Петербурге',
  phoneDisplay: '+7 (968) 112-23-04',
  phoneHref: '+79681122304',
  whatsapp: 'https://wa.me/79681122304',
  telegram: 'https://t.me/vasilisa_mebel',
  telegramShare: 'https://t.me/share/url',
  email: 'info.vasilisa.mebel@gmail.com',
  url: 'https://vladsaf01.github.io',
  geo: 'Санкт-Петербург и Ленинградская область',
  priceNote: 'Цена ориентировочная: точная — после замера и согласования фурнитуры.',
} as const;

/** Сколько знаков после запятой в ценах — нет, всё в целых рублях. */
export const PRICE_DISCLAIMER = SITE.priceNote;
