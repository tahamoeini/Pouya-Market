import { branchFixtures } from "./preview-fixtures";

export type Branch = {
  id: string;
  name: string;
  city: string;
  neighborhood?: string;
  address: string;
  phone?: string;
  hours?: string;
  image?: string;
  categoryIds: string[];
  status: "draft" | "published" | "inactive";
};

export const branches: Branch[] = [
  {
    id: "central-stationery-toys",
    name: "شعبهٔ مرکزی کودک و نوجوان",
    city: "تهران",
    address: "بلوار نبرد جنوبی، بهشت آیین، علامه امینی، پلاک ۲۴",
    categoryIds: ["stationery", "toys"],
    status: "published",
  },
  {
    id: "child-toys-noor-11",
    name: "شعبهٔ کودک",
    city: "تهران",
    neighborhood: "پاساژ نور",
    address: "خیابان آیت‌الله سعیدی، پلاک ۱۱",
    categoryIds: ["toys"],
    status: "published",
  },
  {
    id: "child-clothing-noor-5",
    name: "شعبهٔ کودک",
    city: "تهران",
    neighborhood: "پاساژ نور",
    address: "خیابان آیت‌الله سعیدی، پلاک ۵",
    categoryIds: ["kids-clothing"],
    status: "published",
  },
  {
    id: "womens-clothing-noor-26",
    name: "شعبهٔ زنانه",
    city: "تهران",
    neighborhood: "پاساژ نور",
    address: "خیابان آیت‌الله سعیدی، پلاک ۲۶",
    categoryIds: ["womens-fashion"],
    status: "published",
  },
  {
    id: "womens-beauty-noor-6",
    name: "شعبهٔ زنانه",
    city: "تهران",
    neighborhood: "پاساژ نور",
    address: "خیابان آیت‌الله سعیدی، پلاک ۶",
    categoryIds: ["beauty", "womens-essentials"],
    status: "published",
  },
  {
    id: "womens-accessories-noor-7",
    name: "شعبهٔ زنانه",
    city: "تهران",
    neighborhood: "پاساژ نور",
    address: "خیابان آیت‌الله سعیدی، پلاک ۷",
    categoryIds: ["accessories"],
    status: "published",
  },
  {
    id: "home-haberdashery-noor-8",
    name: "شعبهٔ لوازم منزل",
    city: "تهران",
    neighborhood: "پاساژ نور",
    address: "خیابان آیت‌الله سعیدی، پلاک ۸",
    categoryIds: ["haberdashery"],
    status: "published",
  },
  {
    id: "womens-clothing-noor-27",
    name: "شعبهٔ زنانه",
    city: "تهران",
    neighborhood: "پاساژ نور",
    address: "خیابان آیت‌الله سعیدی، پلاک ۲۷",
    categoryIds: ["womens-fashion"],
    status: "published",
  },
  {
    id: "mens-clothing-noor-30",
    name: "شعبهٔ مردانه",
    city: "تهران",
    neighborhood: "پاساژ نور",
    address: "خیابان آیت‌الله سعیدی، پلاک ۳۰",
    categoryIds: ["mens-fashion"],
    status: "published",
  },
  {
    id: "bedding-noor-17",
    name: "شعبهٔ ملحفه و لوازم خواب",
    city: "تهران",
    neighborhood: "پاساژ نور",
    address: "خیابان آیت‌الله سعیدی، پلاک ۱۷",
    categoryIds: ["bedding"],
    status: "published",
  },
  {
    id: "home-decor-noor-20",
    name: "شعبهٔ لوازم منزل",
    city: "تهران",
    neighborhood: "پاساژ نور",
    address: "خیابان آیت‌الله سعیدی، پلاک ۲۰",
    categoryIds: ["home-decor"],
    status: "published",
  },
];

export const previewModeEnabled =
  process.env.NODE_ENV === "development" && process.env.POUYA_PREVIEW_FIXTURES === "1";

export const previewBranches = previewModeEnabled ? branchFixtures : [];

const publishedRecords = branches.filter((branch) => branch.status === "published");

export const publishedBranches = previewModeEnabled
  ? [...publishedRecords, ...previewBranches.filter((branch) => branch.status === "published")]
  : publishedRecords;
