import Image from "next/image";
import {
  ArrowLeft,
  ChevronDown,
  Instagram,
  MessageCircle,
  Phone,
  Search,
  Send,
  ShoppingBag,
  ShoppingCart,
  Store,
  type LucideIcon,
  MapPin,
} from "lucide-react";
import { previewModeEnabled, publishedBranches } from "@/data/branches";
import { destinations, type Destination } from "@/data/platforms";
import { destinationFixtures } from "@/data/preview-fixtures";
import { site } from "@/data/site";
import { isShoppingDestination, isSocialDestination } from "@/lib/destinations";
import { isApprovedExternalUrl } from "@/lib/external-links";
import { Header, type NavigationItem } from "./Header";
import { StoreDiscovery } from "./StoreDiscovery";

const activeDestinations = [
  ...destinations,
  ...(previewModeEnabled ? destinationFixtures : []),
].filter(
  (destination) =>
    destination.status === "published" &&
    isApprovedExternalUrl(destination.url, destination.platform),
);

const brandDestinations = activeDestinations.filter(
  (destination) => destination.scope === "brand",
);
const shoppingDestinations = brandDestinations.filter(isShoppingDestination);
const socialDestinations = brandDestinations.filter(isSocialDestination);
const isVerifiedChannel = (channelId: string) =>
  brandDestinations.some((destination) => destination.platform === channelId);
const shoppingPlaceholders = site.channels.shopping.filter(({ id }) => !isVerifiedChannel(id));
const socialPlaceholders = site.channels.social.filter(({ id }) => !isVerifiedChannel(id));
const hasShoppingChannels = shoppingDestinations.length + shoppingPlaceholders.length > 0;
const hasSocialChannels = socialDestinations.length + socialPlaceholders.length > 0;
const discoveryDestinations: Destination[] = activeDestinations.filter(
  (destination) => destination.scope !== "brand",
);

const navigation: NavigationItem[] = [
  { href: "#categories", label: "دسته‌بندی‌ها" },
  ...(publishedBranches.length ? [{ href: "#stores", label: "شعب پویا" }] : []),
  { href: "#delivery", label: "ارسال و تحویل" },
  ...(hasShoppingChannels ? [{ href: "#shop", label: "خرید آنلاین" }] : []),
  ...(hasSocialChannels ? [{ href: "#channels", label: "شبکه‌های اجتماعی" }] : []),
  { href: "#about", label: "دربارهٔ پویا" },
  ...(site.contact.phone || site.contact.email || site.contact.address
    ? [{ href: "#contact", label: "تماس" }]
    : []),
];

export function HomePage() {
  return (
    <>
      <Header items={navigation} hasBranches={publishedBranches.length > 0} />
      <main id="main-content">
        <section className="hero-section page-wrap" id="home" aria-labelledby="hero-title">
          <div className="hero-copy">
            <span className="eyebrow">
              <span className="eyebrow-dot" aria-hidden="true" /> نزدیک به ۴۰ سال همراه خانواده‌ها
            </span>
            <h1 id="hero-title">
              از مدرسه و بازی<br />
              تا <span>خانه و خانواده</span>
            </h1>
            <p>{site.description}</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#categories">
                دیدن دسته‌های کالا <ArrowLeft size={18} aria-hidden="true" />
              </a>
              {publishedBranches.length > 0 && (
                <a className="button button-secondary" href="#stores">
                  نشانی شعب <MapPin size={17} aria-hidden="true" />
                </a>
              )}
            </div>
            <div className="hero-note">
              <span className="mini-rule" aria-hidden="true" /> ۱۱ نشانی در تهران؛ از نوشت‌افزار تا لوازم خانه
            </div>
          </div>

          <div className="hero-art">
            <div className="hero-image-frame">
              <Image
                src={site.heroImage.src}
                alt={site.heroImage.alt}
                width={site.heroImage.width}
                height={site.heroImage.height}
                preload
                sizes="(max-width: 760px) 100vw, 50vw"
              />
            </div>
            <div className="floating-label" aria-hidden="true">
              <span className="floating-label-icon"><Store size={18} /></span>
              <span>نزدیک به ۴۰ سال<br /><b>همراه خانواده‌ها</b></span>
            </div>
          </div>
          <a className="scroll-cue" href="#categories" aria-label="رفتن به دسته‌بندی‌ها">
            <ChevronDown size={20} aria-hidden="true" />
          </a>
        </section>

        <StoreDiscovery branches={publishedBranches} destinations={discoveryDestinations} />

        <section className="delivery-section section-pad" id="delivery" aria-labelledby="delivery-title">
          <div className="page-wrap">
            <div className="section-heading">
              <div>
                <span className="section-kicker">انتخاب روش دریافت کالا</span>
                <h2 id="delivery-title">ارسال و <span>تحویل سفارش</span></h2>
              </div>
              <p>هزینه و شیوهٔ ارسال به محل تحویل بستگی دارد. شرایط محدودهٔ خود را پیش از ثبت سفارش بررسی کنید.</p>
            </div>
            <div className="delivery-grid">
              {site.delivery.options.map((option) => (
                <article className={`delivery-card delivery-${option.id}`} key={option.id}>
                  <span className="delivery-badge">{option.label}</span>
                  <h3>{option.title}</h3>
                  <p>{option.description}</p>
                </article>
              ))}
            </div>
            <aside className="reservation-note">
              <span className="reservation-time" aria-hidden="true">۳ روز</span>
              <div>
                <h3>مدت نگه‌داری کالای انبار</h3>
                <p>{site.delivery.reservation}</p>
              </div>
            </aside>
          </div>
        </section>

        {hasShoppingChannels && (
          <section className="online-section section-pad" id="shop" aria-labelledby="shop-title">
            <div className="page-wrap">
              <div className="section-heading">
                <div>
                  <span className="section-kicker">خرید از پلتفرم‌های آنلاین</span>
                  <h2 id="shop-title">فروشگاه‌های <span>آنلاین پویا</span></h2>
                </div>
                <p>نام و شناسهٔ موقت پلتفرم‌ها برای پیش‌نمایش آمده است؛ لینک رسمی هر فروشگاه پس از دریافت نشانی دقیق فعال می‌شود.</p>
              </div>
              <div className="platform-grid">
                {shoppingDestinations.map((destination) => (
                  <a
                    className={`channel-card channel-card-shopping channel-brand-${destination.platform}`}
                    href={destination.url}
                    key={destination.id}
                  >
                    <span className="channel-card-top">
                      <ChannelBrandMark channelId={destination.platform} />
                      <span className="channel-card-copy">
                        <bdi className="channel-card-title">{destination.name}</bdi>
                        <span className="channel-card-description">{destination.description}</span>
                      </span>
                    </span>
                    <span className="channel-card-action">
                      {destination.action}<ArrowLeft size={17} aria-hidden="true" />
                    </span>
                  </a>
                ))}
                {shoppingPlaceholders.map((channel) => (
                  <PlaceholderChannelCard channel={channel} key={channel.id} />
                ))}
              </div>
            </div>
          </section>
        )}

        {hasSocialChannels && (
          <section className="channels-section section-pad" id="channels" aria-labelledby="channels-title">
            <div className="page-wrap">
              <div className="section-heading">
                <div>
                  <span className="section-kicker">خبرها و راه‌های ارتباطی</span>
                  <h2 id="channels-title">شبکه‌های <span>اجتماعی پویا</span></h2>
                </div>
                <p>شناسهٔ «pouya.market» فعلاً نمایشی است؛ تا دریافت پیوند رسمی، این کارت‌ها به حساب بیرونی نمی‌روند.</p>
              </div>
              <div className="social-list">
                {socialDestinations.map((destination) => (
                  <a
                    className={`channel-card channel-card-social channel-brand-${destination.platform}`}
                    href={destination.url}
                    key={destination.id}
                  >
                    <span className="channel-card-top">
                      <ChannelBrandMark channelId={destination.platform} />
                      <span className="channel-card-copy">
                        <bdi className="channel-card-title">{destination.name}</bdi>
                        <span className="channel-card-description">{destination.description}</span>
                      </span>
                    </span>
                    <span className="channel-card-action">رفتن به کانال<ArrowLeft size={16} aria-hidden="true" /></span>
                  </a>
                ))}
                {socialPlaceholders.map((channel) => (
                  <PlaceholderChannelCard channel={channel} key={channel.id} social />
                ))}
              </div>
            </div>
          </section>
        )}

        <section className="about-section section-pad" id="about" aria-labelledby="about-title">
          <div className="page-wrap about-layout">
            <div className="about-mark">
              <Image src="/brand/pouya-logo.png" alt="" width={210} height={210} sizes="210px" />
            </div>
            <div className="about-copy">
              <span className="section-kicker">قصه‌ای از روزهای مدرسه و بازی</span>
              <h2 id="about-title">از دفتر و مداد،<br /><span>تا خانه و خانواده</span></h2>
              <p>{site.about}</p>
              <span className="about-signature">{site.founder}</span>
            </div>
            <span className="about-curve" aria-hidden="true" />
          </div>
        </section>

        {(site.contact.phone || site.contact.email || site.contact.address) && (
          <section className="contact-section section-pad" id="contact" aria-labelledby="contact-title">
            <div className="page-wrap contact-panel">
              <div>
                <span className="section-kicker">در تماس باشیم</span>
                <h2 id="contact-title">برای همراهی،<br /><span>همین‌جا هستیم</span></h2>
              </div>
              <div className="contact-details">
                {site.contact.phone && (
                  <a href={`tel:${site.contact.phone}`}>
                    <Phone size={19} aria-hidden="true" />
                    <bdi>{site.contact.phone}</bdi>
                  </a>
                )}
                {site.contact.email && <a href={`mailto:${site.contact.email}`}><bdi>{site.contact.email}</bdi></a>}
                {site.contact.address && <p>{site.contact.address}</p>}
              </div>
            </div>
          </section>
        )}
      </main>

      <footer className="site-footer">
        <div className="page-wrap footer-main">
          <a className="brand-lockup footer-brand" href="#home">
            <Image src="/brand/pouya-logo.png" alt="" width={48} height={48} />
            <span className="brand-name">فروشگاه‌های پویا</span>
          </a>
          <p>{site.tagline}</p>
          <nav aria-label="ناوبری پایین صفحه">
            {navigation.map((item) => <a href={item.href} key={item.href}>{item.label}</a>)}
          </nav>
        </div>
        <div className="page-wrap footer-bottom">
          <span>© {new Date().getFullYear()} فروشگاه‌های پویا</span>
          <a href="#home">بازگشت به بالا <ArrowUpLeft size={15} aria-hidden="true" /></a>
        </div>
      </footer>
    </>
  );
}

function PlaceholderChannelCard({
  channel,
  social = false,
}: {
  channel: { id: string; name: string; identifier: string };
  social?: boolean;
}) {
  return (
    <article className={`channel-card channel-card-${social ? "social" : "shopping"} channel-card-placeholder channel-brand-${channel.id}`}>
      <span className="channel-card-top">
        <ChannelBrandMark channelId={channel.id} />
        <span className="channel-card-copy">
          <bdi className="channel-card-title">{channel.name}</bdi>
          <span className="channel-card-description">
            {social ? "راه ارتباطی فروشگاه‌های پویا" : "فروش آنلاین کالاهای فروشگاه‌های پویا"}
          </span>
        </span>
      </span>
      <span className="channel-card-placeholder-meta">
        <span className="channel-card-identifier">شناسهٔ نمایشی: <bdi>{channel.identifier}</bdi></span>
        <span className="channel-card-status"><span aria-hidden="true" />پیوند رسمی هنوز ثبت نشده</span>
      </span>
    </article>
  );
}

const channelIcons: Record<string, LucideIcon> = {
  snapp: ShoppingBag,
  digikala: ShoppingCart,
  tapsi: Store,
  torob: Search,
  instagram: Instagram,
  bale: MessageCircle,
  telegram: Send,
  whatsapp: Phone,
};

function ChannelBrandMark({ channelId }: { channelId: string }) {
  const Icon = channelIcons[channelId] ?? Store;

  return (
    <span className="channel-brand-mark" aria-hidden="true">
      <Icon size={22} strokeWidth={2.2} />
    </span>
  );
}
