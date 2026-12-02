import {
  Baby,
  BedDouble,
  Brush,
  CookingPot,
  Gem,
  House,
  Shirt,
  Sparkles,
  ToyBrick,
  Scissors,
  PencilRuler,
  type LucideIcon,
} from "lucide-react";

export type Category = {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  image: { src: string; alt: string };
};

export const categories: Category[] = [
  {
    id: "toys",
    title: "اسباب‌بازی",
    description: "اسباب‌بازی و بازی‌های سرگرم‌کننده برای کودکان و نوجوانان",
    icon: ToyBrick,
    image: {
      src: "/images/categories/toys.webp",
      alt: "خرگوش پارچه‌ای و اسباب‌بازی‌های چوبی رنگی",
    },
  },
  {
    id: "stationery",
    title: "لوازم‌التحریر",
    description: "دفتر، مداد و نوشت‌افزار موردنیاز مدرسه و کار",
    icon: PencilRuler,
    image: {
      src: "/images/categories/stationery.webp",
      alt: "دفتر باز، مدادهای رنگی و ابزار نوشتن روی میز روشن",
    },
  },
  {
    id: "haberdashery",
    title: "خرازی و لوازم کادویی",
    description: "لوازم دوخت‌ودوز، کارهای دستی و وسایل کادویی",
    icon: Scissors,
    image: {
      src: "/images/categories/haberdashery.webp",
      alt: "قرقره‌های نخ، دکمه، پارچه و ابزار خیاطی",
    },
  },
  {
    id: "mens-fashion",
    title: "پوشاک مردانه",
    description: "پوشاک و انتخاب‌های روزمرهٔ آقایان",
    icon: Shirt,
    image: {
      src: "/images/categories/mens-fashion.webp",
      alt: "پیراهن، شلوار و بافت مردانه با رنگ‌های آرام",
    },
  },
  {
    id: "womens-fashion",
    title: "پوشاک زنانه",
    description: "لباس‌های روزمره و پوشاک زنانه",
    icon: Shirt,
    image: {
      src: "/images/categories/womens-fashion.webp",
      alt: "چیدمان پوشاک روزمرهٔ زنانه، شال و بافت",
    },
  },
  {
    id: "beauty",
    title: "لوازم آرایشی و بهداشتی",
    description: "محصولات آرایشی، مراقبت بهداشتی و وسایل شخصی بانوان",
    icon: Brush,
    image: {
      src: "/images/categories/beauty.webp",
      alt: "آینه، لوازم آرایشی و ابزار مراقبت شخصی",
    },
  },
  {
    id: "womens-essentials",
    title: "لباس زیر زنانه",
    description: "لباس زیر و اقلام ضروری بانوان",
    icon: Sparkles,
    image: {
      src: "/images/categories/womens-essentials.webp",
      alt: "لباس زیر زنانه و جوراب‌های نخی تا شده",
    },
  },
  {
    id: "kids-clothing",
    title: "پوشاک کودکانه",
    description: "لباس‌های کودکانه برای سنین مختلف",
    icon: Baby,
    image: {
      src: "/images/categories/kids-clothing.webp",
      alt: "پوشاک رنگارنگ کودک روی چوب‌رختی و میز",
    },
  },
  {
    id: "accessories",
    title: "زیورآلات و بدلیجات زنانه",
    description: "زیورآلات، بدلیجات و اکسسوری زنانه",
    icon: Gem,
    image: {
      src: "/images/categories/accessories.webp",
      alt: "ساعت، عینک، کیف پول و زیورآلات ساده",
    },
  },
  {
    id: "home-kitchen",
    title: "لوازم خانه و آشپزخانه",
    description: "لوازم مصرفی روزمرهٔ خانه و آشپزخانه",
    icon: CookingPot,
    image: {
      src: "/images/categories/home-kitchen.webp",
      alt: "ظروف سرامیکی و لوازم روزمرهٔ خانه و آشپزخانه",
    },
  },
  {
    id: "home-decor",
    title: "لوازم منزل و دکوری",
    description: "وسایل کاربردی خانه و جزئیات دکوراتیو",
    icon: House,
    image: {
      src: "/images/categories/home-decor.webp",
      alt: "گلدان، ظرف دکوری و وسایل تزئینی در خانه‌ای روشن",
    },
  },
  {
    id: "bedding",
    title: "ملحفه و لوازم خواب",
    description: "ملحفه، روتختی و وسایل موردنیاز خواب",
    icon: BedDouble,
    image: {
      src: "/images/categories/bedding.webp",
      alt: "ملحفه‌های تا‌شده، روتختی و بالش‌های روشن",
    },
  },
];
