/* ============================================================
   Контент лендинга «Чип-НСК» (компактная версия)
   ============================================================ */

/** Фирменный красный из логотипа chip-nsk.ru (#E01F3D) */
export const BRAND_RED = "#E01F3D";

export type Social = {
  id: "whatsapp" | "vk" | "telegram";
  label: string;
  short: string;
  href: string;
  /** Фирменный цвет соцсети */
  color: string;
};

export const SOCIALS: Social[] = [
  {
    id: "whatsapp",
    label: "WhatsApp",
    short: "WA",
    href: "https://wa.me/79137687806",
    color: "#25D366",
  },
  {
    id: "vk",
    label: "ВКонтакте",
    short: "VK",
    href: "https://vk.com/chipnsk",
    color: "#0077FF",
  },
  {
    id: "telegram",
    label: "Telegram",
    short: "TG",
    href: "https://t.me/+Abvf1whegJhYzBi",
    color: "#229ED9",
  },
];

export const CONTACTS = {
  brand: "Чип-НСК",
  brandFull: "Чип-НСК — чип-тюнинг в Новосибирске",
  phoneDisplay: "+7 (913) 768-78-06",
  phoneHref: "tel:+79137687806",
  phoneRaw: "79137687806",
  whatsappHref: "https://wa.me/79137687806?text=" + encodeURIComponent("Здравствуйте! Нужна консультация по чип-тюнингу."),
  email: "barsslux@yandex.ru",
  emailHref: "mailto:barsslux@yandex.ru",
  address: "Новосибирск, ул. Тайгинская, 13/5 к1",
  addressShort: "ул. Тайгинская, 13/5 к1",
  mapsYandex:
    "https://yandex.ru/maps/?text=" +
    encodeURIComponent("Новосибирск, улица Тайгинская, 13/5 к1 (Чип-НСК)"),
  mapsRoute: "https://yandex.ru/maps/?rtext=~55.1139232%2C82.9763090&rtt=auto",
  osmEmbed:
    "https://www.openstreetmap.org/export/embed.html?bbox=82.970309%2C55.110923%2C82.982309%2C55.116923&layer=mapnik&marker=55.1139232%2C82.9763090",
  osmLink: "https://www.openstreetmap.org/?mlat=55.1139232&mlon=82.9763090#map=17/55.1139232/82.9763090",
  coords: { lat: 55.1139232, lon: 82.976309 },
  schedule: [
    { days: "Пн – Пт", hours: "10:00 – 20:00", note: "" },
    { days: "Суббота", hours: "10:00 – 16:00", note: "" },
    { days: "Воскресенье", hours: "выходной", note: "по договорённости" },
  ],
  requisites: "ИП Ярков Е.А.",
};

export type NavLink = { id: string; label: string };

export const NAV_LINKS: NavLink[] = [
  { id: "about", label: "О компании" },
  { id: "services", label: "Услуги" },
  { id: "tuning", label: "Что отключаем" },
  { id: "why", label: "Преимущества" },
  { id: "process", label: "Этапы" },
  { id: "reviews", label: "Отзывы" },
  { id: "contacts", label: "Контакты" },
];

/* ---------------- Hero metrics ---------------- */
export const HERO_STATS = [
  { value: 10, suffix: "+", label: "лет опыта в программировании ЭБУ" },
  { value: 14, suffix: "+", label: "направлений доработки" },
  { value: 2, suffix: " нед.", label: "тест-драйв после работ" },
  { value: 100, suffix: "%", label: "гарантия на прошивки" },
];

/* ---------------- О компании ---------------- */
export const ABOUT_POINTS = [
  "Легковой, коммерческий, спец- и сельхозтранспорт любых производителей",
  "Прошивки калибруем сами — решения под конкретный мотор и топливо",
  "Дилерское оборудование и лицензированные программные комплексы",
  "Берёмся за задачи любой сложности — от Stage 1 до полного отключения экологии",
];

export const BRAND_MARQUEE = [
  "Toyota", "BMW", "Mercedes-Benz", "Audi", "Volkswagen", "KIA", "Hyundai",
  "Peugeot", "Citroën", "Renault", "Ford", "Chevrolet", "Skoda", "Nissan",
  "Mitsubishi", "Volvo", "Land Rover", "ГАЗ", "УАЗ", "КАМАЗ", "Scania", "Volvo Trucks",
];

export const TERM_MARQUEE = [
  "STAGE 1", "STAGE 2", "EGR OFF", "DPF OFF", "ADBLUE / SCR OFF",
  "КАТАЛИЗАТОР OFF", "SPEED LIMIT OFF", "IMMO OFF", "EOLYS OFF",
  "EVAP OFF", "SAP OFF", "RPM MOD",
];

/* ---------------- Услуги ---------------- */
export type Service = {
  id: string;
  icon: "cpu" | "electric" | "diagnostic";
  index: string;
  title: string;
  description: string;
  bullets: string[];
  cta: string;
  preselect?: string;
};

export const SERVICES: Service[] = [
  {
    id: "chip-tuning",
    icon: "cpu",
    index: "01",
    title: "Чип-тюнинг автомобилей",
    description:
      "Перепрошивка ЭБУ для мощности, отклика педали, эластичности и экономичности.",
    bullets: ["Stage 1 / Stage 2 для ДВС и АКПП", "Легковые, грузовые, коммерческие", "С сохранением ресурса мотора"],
    cta: "Рассчитать чип-тюнинг",
    preselect: "Чип-тюнинг Stage 1 / Stage 2",
  },
  {
    id: "electric-repair",
    icon: "electric",
    index: "02",
    title: "Ремонт автоэлектрики и электроники",
    description:
      "Восстановление электронных блоков управления, проводки, датчиков и бортовых систем.",
    bullets: ["Ремонт и восстановление ЭБУ", "Сложные неисправности электрики", "Удаление ошибок и краш-данных"],
    cta: "Записаться на ремонт",
    preselect: "Ремонт автоэлектрики / ЭБУ",
  },
  {
    id: "diagnostics",
    icon: "diagnostic",
    index: "03",
    title: "Компьютерная диагностика",
    description:
      "Диагностика систем управления двигателем: живые параметры и причина ошибки, а не сброс.",
    bullets: ["Дилерские сканеры и эндоскопия", "Проверка перед покупкой", "Дизель, экология, АКПП"],
    cta: "Записаться на диагностику",
    preselect: "Компьютерная диагностика",
  },
];

/* ---------------- Что отключаем / настраиваем ---------------- */
export type TuneCategory = "power" | "eco" | "other";

export type TuneItem = {
  code: string;
  title: string;
  description: string;
  category: TuneCategory;
  popular?: boolean;
};

export const TUNE_CATEGORIES: { id: TuneCategory | "all"; label: string }[] = [
  { id: "all", label: "Все работы" },
  { id: "power", label: "Мощность" },
  { id: "eco", label: "Экология" },
  { id: "other", label: "Прочее" },
];

export const TUNE_ITEMS: TuneItem[] = [
  { code: "STG-1", title: "Stage 1", description: "Прирост мощности и момента без железных доработок. Лучший отклик и эластичность, часто ниже расход.", category: "power", popular: true },
  { code: "STG-2", title: "Stage 2", description: "Максимум отдачи с доработками впуска, выпуска и интеркулера. Калибровка ДВС и АКПП.", category: "power", popular: true },
  { code: "EGR", title: "EGR OFF", description: "Отключение рециркуляции ОГ: уходят ошибки, закоксовка впуска и провалы тяги.", category: "eco", popular: true },
  { code: "DPF", title: "DPF OFF", description: "Отключение сажевого фильтра и регенерации (NoX), при желании — физическое удаление.", category: "eco", popular: true },
  { code: "SCR", title: "AdBlue / SCR OFF", description: "Отключение впрыска мочевины и селективной нейтрализации для легковых, грузовиков и спецтехники.", category: "eco", popular: true },
  { code: "CAT-E2", title: "Катализатор OFF", description: "Отключение контроля катализатора и переход на Евро-2. Убираем P0420/P0430 после удаления.", category: "eco", popular: true },
  { code: "SPD-LIM", title: "Speed Limit OFF", description: "Установка или снятие заводского ограничителя скорости для коммерческого транспорта.", category: "other" },
  { code: "IMMO", title: "IMMO OFF", description: "Отключение штатного иммобилайзера при утере ключей, отказе блока или рассинхроне.", category: "other", popular: true },
  { code: "EOLYS", title: "Eolys OFF", description: "Отключение системы подачи присадки Eolys на дизелях Peugeot, Citroën, Ford, Volvo с DPF.", category: "eco" },
  { code: "SAP", title: "SAP OFF", description: "Отключение продувки катализатора (Secondary Air Pump) и связанных ошибок.", category: "eco" },
  { code: "EVAP", title: "EVAP OFF", description: "Отключение системы улавливания паров топлива и контроля герметичности бака.", category: "eco" },
  { code: "WIF", title: "Water in Fuel OFF", description: "Отключение датчика воды в топливе и предупреждений на дизельных двигателях.", category: "other" },
  { code: "RPM", title: "RPM Mod", description: "Правка холостого хода (например 650 → 700+ об/мин) под навесное оборудование.", category: "power" },
  { code: "TWIN", title: "Twinport OFF", description: "Отключение впускного тракта с изменяемой геометрией (Twinport / VIS) при неисправности заслонок.", category: "other" },
];

/* ---------------- Преимущества ---------------- */
export type Advantage = {
  icon: "award" | "sliders" | "shield" | "target";
  index: string;
  title: string;
  description: string;
};

export const ADVANTAGES: Advantage[] = [
  { icon: "award", index: "01", title: "Опыт с любыми марками", description: "Более 10 лет диагностируем и программируем легковой, грузовой транспорт, спец- и сельхозтехнику." },
  { icon: "sliders", index: "02", title: "Собственные калибровки", description: "Прошивки калибруем сами, а не заливаем чужие решения — под мотор, топливо и задачу клиента." },
  { icon: "shield", index: "03", title: "Гарантия и тест-драйв", description: "100% гарантия на прошивку и две недели тест-драйва. Не понравится — исправим бесплатно." },
  { icon: "target", index: "04", title: "Работаем до результата", description: "Доводим каждую машину до нужного результата и бесплатно консультируем после выдачи." },
];

/* ---------------- Этапы ---------------- */
export type Step = {
  icon: "phone" | "wrench" | "flag";
  index: string;
  title: string;
  description: string;
  meta: string;
};

export const STEPS: Step[] = [
  { icon: "phone", index: "Шаг 01", title: "Звонок и консультация", description: "Расскажите о задаче и симптомах — сориентируем по стоимости, срокам и решению.", meta: "Бесплатно · 10 минут" },
  { icon: "wrench", index: "Шаг 02", title: "Диагностика и работы", description: "Компьютерная диагностика, замеры, калибровка или отключение систем на профессиональном оборудовании.", meta: "От 1 часа · по записи" },
  { icon: "flag", index: "Шаг 03", title: "Тест-драйв 2 недели", description: "Тестируете авто две недели. При необходимости корректируем прошивку под ваши ощущения — бесплатно.", meta: "Гарантия результата" },
];

/* ---------------- Отзывы (компактные) ---------------- */
export type Review = {
  name: string;
  car: string;
  date: string;
  rating: number;
  text: string;
  service: string;
};

export const REVIEWS: Review[] = [
  {
    name: "Сергей М.",
    car: "Peugeot Expert 2.0 HDi, 2020",
    date: "март 2025",
    rating: 5,
    service: "DPF + EGR + катализатор OFF, Stage 1",
    text: "Замучали ошибки и дорогие датчики: то присадка, то чек. Егор сказал — удалим сажевый и катализатор, прошьём. Так и вышло: машина поехала как новая, никаких затупов и чеков. Огромное спасибо, рекомендую.",
  },
  {
    name: "Дмитрий К.",
    car: "Toyota Land Cruiser Prado 150, 2.8D",
    date: "февраль 2025",
    rating: 5,
    service: "DPF + EGR OFF, Stage 1",
    text: "Устали прожоги сажевика и ошибки EGR. Показали состояние фильтра на эндоскопе, согласовали работы. После прошивки регенераций нет, мотор работает ровнее, на обгоне машина заметно живее. Расход по трассе упал примерно на литр.",
  },
  {
    name: "Анна В.",
    car: "KIA Rio 1.6 AT",
    date: "январь 2025",
    rating: 5,
    service: "Stage 1",
    text: "Делала Stage 1 на Рио. Всё деликатно: в городе и на обгонах машина стала живее, автомат перестал тупить при резком ускорении. Ответили на все вопросы и дали рекомендации. Спустя месяц — только положительные эмоции.",
  },
  {
    name: "Игорь П.",
    car: "ГАЗель Next, парк из 3 машин",
    date: "декабрь 2024",
    rating: 5,
    service: "AdBlue / SCR OFF, Speed Limit OFF, договор",
    text: "Обслуживаем три рабочих ГАЗели. Отключили мочевину и SCR, сняли ограничитель скорости для трассы, заключили договор. Простои из-за электроники прекратились, заправляться AdBlue больше не нужно. Отдельное спасибо за оперативность.",
  },
  {
    name: "Марат Ш.",
    car: "BMW X5 (E70) 3.0d",
    date: "ноябрь 2024",
    rating: 5,
    service: "Stage 2, DPF + EGR OFF",
    text: "Сначала полная диагностика и замеры, потом согласовали конфигурацию. Удалил сажевый, заглушил EGR, сделали Stage 2 с правкой коробки. Внизу — паровозный момент, переключения быстрые и без пинков. Плюс две недели на тест и корректировки.",
  },
];

/* ---------------- Варианты услуг для формы ---------------- */
export const SERVICE_OPTIONS = [
  "Чип-тюнинг Stage 1 / Stage 2",
  "Отключение EGR",
  "Отключение DPF (сажевый фильтр)",
  "Отключение AdBlue / SCR",
  "Отключение катализатора / Евро-2",
  "Speed Limit OFF",
  "IMMO OFF",
  "Ремонт автоэлектрики / ЭБУ",
  "Компьютерная диагностика",
  "Обслуживание автопарка / договор",
  "Другая задача",
];
