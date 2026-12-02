export type DestinationPlatform =
  | "digikala"
  | "snapp"
  | "tapsi"
  | "torob"
  | "instagram"
  | "telegram"
  | "bale"
  | "whatsapp"
  | "neshan"
  | "balad"
  | "google-maps";

type DestinationDetails = {
  id: string;
  platform: DestinationPlatform;
  name: string;
  description: string;
  action: string;
  url: string;
  reviewedAt?: string;
  status: "draft" | "published" | "inactive";
};

export type Destination = DestinationDetails & (
  | { scope: "brand"; scopeId?: never }
  | { scope: "branch" | "category"; scopeId: string }
);

type BranchMapLinks = {
  neshan: string;
  googleMaps: string;
};

const centralBranchLinks: BranchMapLinks = {
  neshan: "https://nshn.ir/1e_bvbHj0xR3KJ",
  googleMaps: "https://maps.app.goo.gl/v3UJAmaTvWHEyYi68",
};

const noorBranchLinks: BranchMapLinks = {
  neshan: "https://nshn.ir/2f_bvc5j5xu6hT",
  googleMaps: "https://maps.app.goo.gl/DTt7mRrGBKFFUERR6",
};

const noorBranchIds = [
  "child-toys-noor-11",
  "child-clothing-noor-5",
  "womens-clothing-noor-26",
  "womens-beauty-noor-6",
  "womens-accessories-noor-7",
  "home-haberdashery-noor-8",
  "womens-clothing-noor-27",
  "mens-clothing-noor-30",
  "bedding-noor-17",
  "home-decor-noor-20",
];

const mapLinkReviewDate = "2026-12-02";

function mapDestinationsFor(branchIds: string[], links: BranchMapLinks): Destination[] {
  return branchIds.flatMap((scopeId) => [
    {
      id: `${scopeId}-neshan-map`,
      platform: "neshan" as const,
      name: "نشان",
      description: "پیوند مستقیم موقعیت این شعبه در نقشهٔ نشان.",
      action: "نمایش موقعیت در",
      url: links.neshan,
      reviewedAt: mapLinkReviewDate,
      status: "published" as const,
      scope: "branch" as const,
      scopeId,
    },
    {
      id: `${scopeId}-google-maps`,
      platform: "google-maps" as const,
      name: "Google Maps",
      description: "پیوند مستقیم موقعیت این شعبه در Google Maps.",
      action: "نمایش موقعیت در",
      url: links.googleMaps,
      reviewedAt: mapLinkReviewDate,
      status: "published" as const,
      scope: "branch" as const,
      scopeId,
    },
  ]);
}

export const destinations: Destination[] = [
  ...mapDestinationsFor(["central-stationery-toys"], centralBranchLinks),
  ...mapDestinationsFor(noorBranchIds, noorBranchLinks),
];
