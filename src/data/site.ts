// All facts come from veon/client.json (ids in comments). Nothing here is invented.

export const phone = {
  display: "+38 (067) 411-44-10",
  head: "+38 (067)",
  tail: "411-44-10",
  href: "tel:+380674114410",
  hours: "Пн–Пт 9:00–18:00, обід 13:00–14:00",
  hoursShort: "Пн–Пт 9–18",
}; // company.contacts.phones

const mailBody = [
  "Що потрібно / модель техніки: ",
  "Кількість: ",
  "Місто доставки: ",
  "Компанія і телефон: ",
].join("\n");

export const email = {
  display: "info@pack-trade.com",
  href: `mailto:info@pack-trade.com?subject=${encodeURIComponent("Запит з сайту")}&body=${encodeURIComponent(mailBody)}`,
}; // company.contacts.emails

export const places = [
  { city: "Житомир", street: "вул. Коростишівська, 45", map: "https://goo.gl/maps/9mgN3gDNDy9Qbm7t7" },
  { city: "Луцьк", street: "вул. Львівська, 155", map: "https://maps.app.goo.gl/w3s9BtuwVppHrg3y5" },
]; // company.geography[0..1], company.contacts.maps

export const channels = {
  telegram: "https://t.me/atom_group_com_ua",
  viber: "https://invite.viber.com/?g2=AQB1qeZJ%2FCcpsU5a0gE5d3PmoGXGVcT9GU7UUIOMxgTPthPE%2FkMbkrZeQaw2x5eA&lang=ru",
}; // company.contacts.messengers

export const socials = [
  { name: "Facebook", href: "https://www.facebook.com/atom.group.com.ua" },
  { name: "Instagram", href: "https://www.instagram.com/atom_group.com.ua/" },
  { name: "YouTube", href: "https://www.youtube.com/@atom_group_com_ua" },
  { name: "Telegram", href: "https://t.me/atom_group_com_ua" },
]; // socials[] with status confirmed (accounts of A.TOM group, B-F014)

export const nav = [
  { label: "Напрями", href: "#directions" },
  { label: "A.TOM", href: "#atom" },
  { label: "Послуги", href: "#services" },
  { label: "Доставка й оплата", href: "#delivery" },
  { label: "Контакти", href: "#contacts" },
];

export type Section = { name: string; anchor?: string };
export type Direction = { title: string; sections: Section[]; brands: string[]; size: string };

// Catalogue: 12 top-level sections (B-F005), grouped from the smallest goods to the largest machinery.
// Brands: B-F007, B-F008, company.business_lines.
export const directions: Direction[] = [
  {
    title: "Пакування",
    sections: [{ name: "Пакувальні матеріали та інструмент" }, { name: "Пакувальне обладнання" }],
    brands: ["Robopac", "Itatools", "Messersi", "Gruplast", "Folpak", "JUTA"],
    size: "clamp(1.375rem, 1.236rem + 0.571vw, 1.75rem)",
  },
  {
    title: "Запчастини й масла",
    sections: [{ name: "Запчастини, інструмент, склад" }],
    brands: ["JCB Interpart", "Millers Oils"],
    size: "clamp(1.5rem, 1.268rem + 0.952vw, 2.125rem)",
  },
  {
    title: "Склад",
    sections: [{ name: "Складська техніка та приміщення" }],
    brands: ["Noblelift", "Niuli", "Leistunglift"],
    size: "clamp(1.625rem, 1.3rem + 1.333vw, 2.5rem)",
  },
  {
    title: "Енергія",
    sections: [{ name: "Генератори та сонячні електростанції" }],
    brands: ["Himoinsa", "Deye"],
    size: "clamp(1.75rem, 1.332rem + 1.714vw, 2.875rem)",
  },
  {
    title: "Агро, ліс і тваринництво",
    sections: [
      { name: "Все для тваринництва" },
      { name: "Переробка та внесення гною. Шлангові системи" },
      { name: "Техніка для розлісення, дереводробарки, котли на біомасі" },
    ],
    brands: ["Heizohack", "Heizomat", "Prinoth", "SaMASZ"],
    size: "clamp(1.875rem, 1.318rem + 2.286vw, 3.375rem)",
  },
  {
    title: "Спецтехніка",
    sections: [
      { name: "Спецтехніка і агротехніка" },
      { name: "Навісне обладнання та комплектуючі", anchor: "#atom" },
      { name: "Автомобілі та причепи" },
      { name: "Оренда та сервіс техніки", anchor: "#services" },
    ],
    brands: ["MB Crusher", "SMP", "Hydramet"],
    size: "clamp(2rem, 1.257rem + 3.048vw, 4rem)",
  },
];

// company.products_services, company.business_lines
export const services = [
  { title: "Оренда техніки", text: "Спецтехніка та агротехніка для збиральних, сезонних, будівельних і ландшафтних робіт." },
  { title: "Сервіс і ТО", text: "Ремонт техніки й повне технічне обслуговування на власній сервісній базі." },
  { title: "Пусконалагодження й навчання", text: "Запуск пакувального обладнання Robopac, Itatools, Messersi, сервіс і навчання вашого персоналу." },
  { title: "Техніка з Європи під ключ", text: "Підбір, викуп і доставка спецтехніки та агротехніки з Європи." },
  { title: "Тюкування й внесення гною", text: "Послуги тюкування, переробка органічних відходів і внесення гною на поля." },
];

// Catalogue cards on the current home page, statuses as of 16.12.2026 (B-F013). No prices.
export const stock = [
  { name: "Візок гідравлічний (рокла) Niuli CBY JC-20, 2 т", brand: "Niuli", status: "На складі", img: "stock-rokla" },
  { name: "Палетообмотувач Robopac Ecoplat Plus Base", brand: "Robopac", status: "В наявності", img: "stock-robopac" },
  { name: "Штабелер гідравлічний Niuli CTY.E1.5T/1.6M", brand: "Niuli", status: "На складі", img: "stock-shtabeler" },
  { name: "Пакувальна машинка акумуляторна Itatools ITA EVO 13-16", brand: "Itatools", status: "В наявності", img: "stock-itatools" },
  { name: "Заклеювач, формувач коробів Robopac Robotape 50 CF", brand: "Robopac", status: "В наявності", img: "stock-robotape" },
];

// B-F007
export const dealers = ["Robopac", "Itatools", "Messersi", "Noblelift", "Himoinsa", "Prinoth", "MB Crusher", "SMP", "SaMASZ", "Hydramet", "Millers Oils"];
