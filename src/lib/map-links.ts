import type { Branch } from "@/data/branches";
import type { DestinationPlatform } from "@/data/platforms";
import { isApprovedExternalUrl } from "@/lib/external-links";

type SearchMapPlatform = Extract<DestinationPlatform, "neshan" | "google-maps">;

export type BranchMapLink = {
  id: string;
  platform: SearchMapPlatform;
  name: string;
  action: string;
  url: string;
};

export function buildBranchMapLinks(branch: Pick<Branch, "id" | "name" | "city" | "neighborhood" | "address">): BranchMapLink[] {
  const query = [branch.name, branch.neighborhood, branch.address, branch.city, "ایران"]
    .filter(Boolean)
    .join("، ");
  const googleMapsUrl = new URL("https://www.google.com/maps/search/");
  googleMapsUrl.searchParams.set("api", "1");
  googleMapsUrl.searchParams.set("query", query);

  const links: BranchMapLink[] = [
    {
      id: `branch-search-neshan-${branch.id}`,
      platform: "neshan",
      name: "نشان",
      action: "جست‌وجوی نشانی در",
      url: `https://neshan.org/maps/search/${encodeURIComponent(query)}`,
    },
    {
      id: `branch-search-google-maps-${branch.id}`,
      platform: "google-maps",
      name: "Google Maps",
      action: "جست‌وجو در",
      url: googleMapsUrl.toString(),
    },
  ];

  return links.filter((link) => isApprovedExternalUrl(link.url, link.platform));
}
