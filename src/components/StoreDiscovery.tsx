import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import { categories } from "@/data/categories";
import type { Branch } from "@/data/branches";
import type { Destination } from "@/data/platforms";
import { BranchFinder } from "./BranchFinder";
import { CategoryStoreAction } from "./CategoryStoreAction";

const categoryPalette = ["sea", "sand", "peach", "cloud", "rose"];
const persianIndexFormatter = new Intl.NumberFormat("fa-IR", { minimumIntegerDigits: 2, useGrouping: false });

export function StoreDiscovery({
  branches,
  destinations,
}: {
  branches: Branch[];
  destinations: Destination[];
}) {
  const branchCategoryIds = new Set(branches.flatMap((branch) => branch.categoryIds));

  return (
    <>
      <section className="categories-section section-pad" id="categories" aria-labelledby="categories-title">
        <div className="page-wrap">
          <div className="section-heading">
            <div>
              <span className="section-kicker">محصولات فروشگاه‌های پویا</span>
              <h2 id="categories-title">دسته‌های <span>کالا</span></h2>
            </div>
            <p>دستهٔ موردنظرتان را انتخاب کنید؛ نشانی شعبه‌های مرتبط در پایین همین صفحه آمده است.</p>
          </div>
          <div className="category-grid">
            {categories.map((category, index) => {
              const Icon = category.icon;
              const isFeatured = index === 0 || index === 4;
              const categoryDestinations = destinations.filter(
                (destination) => destination.scope === "category" && destination.scopeId === category.id,
              );
              const hasBranch = branches.some((branch) => branch.categoryIds.includes(category.id));

              return (
                <article
                  className={`category-card ${categoryPalette[index % categoryPalette.length]}${isFeatured ? " category-featured" : ""}`}
                  id={`category-${category.id}`}
                  key={category.id}
                >
                  <div className="category-image-wrap">
                    <Image
                      src={category.image.src}
                      alt={category.image.alt}
                      fill
                      sizes={isFeatured
                        ? "(max-width: 479px) calc(100vw - 32px), (max-width: 1023px) 50vw, 600px"
                        : "(max-width: 479px) calc(100vw - 32px), (max-width: 1023px) 50vw, 300px"}
                      className="category-image"
                    />
                    <span className="category-index" aria-hidden="true">
                      {persianIndexFormatter.format(index + 1)}
                    </span>
                    <span className="category-icon"><Icon size={21} strokeWidth={1.8} aria-hidden="true" /></span>
                  </div>
                  <div className="category-card-content">
                    <div className="category-copy">
                      <h3>{category.title}</h3>
                      <p>{category.description}</p>
                    </div>
                    {(hasBranch || categoryDestinations.length > 0) && (
                      <div className="category-actions">
                        {hasBranch && (
                          <CategoryStoreAction categoryId={category.id} categoryTitle={category.title} />
                        )}
                        {categoryDestinations.map((destination) => (
                          <a className="category-destination" href={destination.url} key={destination.id}>
                            <span>{destination.action}</span>
                            <bdi>{destination.name}</bdi>
                            <ArrowLeft size={15} aria-hidden="true" />
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {branches.length > 0 && (
        <BranchFinder branches={branches} destinations={destinations} branchCategoryIds={[...branchCategoryIds]} />
      )}
    </>
  );
}
