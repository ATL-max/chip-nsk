import batman from "./assets/img/batman.webp";
import byk from "./assets/img/byk.webp";
import blacktie from "./assets/img/blacktie.webp";
import bluecheese from "./assets/img/bluecheese.webp";
import blackbbq from "./assets/img/blackbbq.webp";
import cheesebro from "./assets/img/cheesebro.webp";

export const contacts = {
  city: "Новосибирск",
  street: "ул.\u00A0Гоголя, 33/1",
  address: "Новосибирск, ул.\u00A0Гоголя, 33/1",
  phone: "+7\u00A0(923)\u00A0259-79-89",
  phoneHref: "tel:+79232597989",
  hours: "Ежедневно с\u00A010:00 до\u00A022:00",
  hoursShort: "10:00–22:00",
  vk: "https://vk.com/fabrika_burgerov",
  map: `https://2gis.ru/novosibirsk/search/${encodeURIComponent("Фабрика бургеров, Гоголя 33/1")}`,
};

export const nav = [
  { href: "#about", label: "О нас" },
  { href: "#menu", label: "Меню" },
  { href: "#why", label: "Почему мы" },
  { href: "#reviews", label: "Отзывы" },
  { href: "#order", label: "Контакты" },
];

export type Burger = {
  name: string;
  description: string;
  price: number;
  image: string;
  alt: string;
  tag?: string;
};

export const burgers: Burger[] = [
  {
    name: "Бэтмен",
    description: "Чёрная булочка, две котлеты с\u00A0углей, чеддер, хрустящий бекон и\u00A0фирменный соус.",
    price: 565,
    image: batman,
    alt: "Бургер «Бэтмен» с чёрной булочкой, двумя котлетами, чеддером и беконом",
    tag: "Хит №1",
  },
  {
    name: "Брянский Бык XL",
    description: "Две толстые котлеты из\u00A0говядины, двойной чеддер, томат, красный лук и\u00A0маринованные огурцы.",
    price: 645,
    image: byk,
    alt: "Большой бургер «Брянский Бык XL» с двумя котлетами и чеддером",
    tag: "Для голодных",
  },
  {
    name: "Блэк Тай",
    description: "Чёрная булочка, котлета с\u00A0углей, карамелизированный лук, руккола и\u00A0сливочный соус.",
    price: 535,
    image: blacktie,
    alt: "Бургер «Блэк Тай» с чёрной булочкой, карамелизированным луком и рукколой",
  },
  {
    name: "Блю Чиз",
    description: "Бриошь, сочная говядина, голубой сыр, луковый джем и\u00A0свежая руккола.",
    price: 545,
    image: bluecheese,
    alt: "Бургер «Блю Чиз» с голубым сыром и рукколой",
  },
  {
    name: "Чёрный BBQ",
    description: "Чёрная булочка, котлета в\u00A0соусе барбекю, бекон, чеддер и\u00A0хрустящие луковые кольца.",
    price: 575,
    image: blackbbq,
    alt: "Бургер «Чёрный BBQ» с луковыми кольцами, беконом и соусом барбекю",
    tag: "С дымком",
  },
  {
    name: "Сырный BRO",
    description: "Котлета с\u00A0углей, море расплавленного сыра и\u00A0маринованные огурцы. Для\u00A0тех, кто за\u00A0сыр.",
    price: 495,
    image: cheesebro,
    alt: "Бургер «Сырный BRO» с расплавленным сыром",
  },
];

export const benefits = [
  {
    title: "Готовим на\u00A0угольном гриле",
    text: "Живой огонь, корочка и\u00A0лёгкий дымок. Так, как и\u00A0должен готовиться настоящий бургер.",
  },
  {
    title: "Свежие ингредиенты каждый день",
    text: "Мясо, овощи и\u00A0булочки\u00A0— только свежие. Вкус начинается с\u00A0продуктов, а\u00A0не\u00A0с\u00A0соуса.",
  },
  {
    title: "Честные порции",
    text: "Толстая котлета и\u00A0щедрая начинка. Одного бургера хватает, чтобы наесться.",
  },
  {
    title: "Атмосфера, в\u00A0которую хочется возвращаться",
    text: "Лофт, открытая кухня и\u00A0хорошая музыка. Место, где приятно зависнуть с\u00A0друзьями.",
  },
];

export const reviews = [
  {
    text: "«Бэтмен»\u00A0— любовь с\u00A0первого укуса. Чёрная булка, дымок от\u00A0углей и\u00A0столько сыра, что я\u00A0молчал до\u00A0последнего кусочка.",
    name: "Максим",
    meta: "24 года",
  },
  {
    text: "Наконец-то бургерная, где котлета на\u00A0вкус как мясо, а\u00A0не\u00A0как фастфуд. Ходим с\u00A0друзьями почти каждую неделю.",
    name: "Алина",
    meta: "21 год",
  },
  {
    text: "Порции честные, музыка кайфовая, ребята на\u00A0кухне знают своё дело. «Брянского Быка XL» я\u00A0так и\u00A0не\u00A0победил.",
    name: "Даня",
    meta: "19 лет",
  },
];
