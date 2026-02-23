import { CTAButton } from "@/components/CTAButton";
import { Container } from "@/components/Container";
import { SectionHeader } from "@/components/SectionHeader";
import { siteConfig } from "@/site.config";

export const metadata = {
  title: "Liên hệ"
};

const contactItems = [
  { label: "Facebook", href: siteConfig.socialLinks.facebook, display: "facebook.com/yourpage" },
  { label: "Instagram", href: siteConfig.socialLinks.instagram, display: "instagram.com/yourpage" },
  { label: "Google Maps", href: siteConfig.socialLinks.maps, display: "Xem chỉ đường" },
  { label: "Hotline", href: `tel:${siteConfig.phone.replace(/\s/g, "")}`, display: siteConfig.phone }
];

export default function ContactPage() {
  return (
    <Container>
      <section className="space-y-10 py-12 md:py-16">
        <div className="animate-fade-up">
          <SectionHeader
            eyebrow="Contact"
            title="Ghé quán Hẻm Hè"
            description="Nhắn tin trước nếu bạn muốn đặt chỗ nhóm hoặc book khung giờ photobooth."
          />
          <div className="grid gap-4 sm:grid-cols-2">
            {contactItems.map((item) => (
              <article key={item.label} className="rounded-2xl border border-stone-200 bg-white p-5 shadow-soft">
                <p className="text-sm font-semibold uppercase tracking-wide text-stone-500">{item.label}</p>
                <a
                  href={item.href}
                  className="mt-2 block text-base font-semibold text-stone-900 hover:text-moss-600"
                  target={item.href.startsWith("tel:") ? undefined : "_blank"}
                  rel={item.href.startsWith("tel:") ? undefined : "noreferrer"}
                >
                  {item.display}
                </a>
              </article>
            ))}
          </div>
        </div>

        <div className="animate-fade-up grid gap-6 lg:grid-cols-[1fr_1.2fr]">
          <article className="rounded-2xl border border-stone-200 bg-white p-6 shadow-soft">
            <h2 className="text-xl font-semibold text-stone-900">Thông tin quán</h2>
            <dl className="mt-4 space-y-3 text-sm text-stone-700">
              <div>
                <dt className="font-semibold text-stone-900">Địa chỉ</dt>
                <dd>{siteConfig.address}</dd>
              </div>
              <div>
                <dt className="font-semibold text-stone-900">Giờ mở cửa</dt>
                <dd>{siteConfig.openingHours}</dd>
              </div>
              <div>
                <dt className="font-semibold text-stone-900">Booking PTB</dt>
                <dd>
                  <CTAButton href={siteConfig.bookingLink} newTab>
                    Đặt lịch chụp PTB
                  </CTAButton>
                </dd>
              </div>
            </dl>
          </article>
          <article className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-soft">
            <iframe
              title="Bản đồ đến Hẻm Hè"
              src={siteConfig.mapEmbedUrl}
              className="h-72 w-full md:h-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="border-t border-stone-200 p-4">
              <CTAButton href={siteConfig.socialLinks.maps} variant="ghost" newTab>
                Mở Google Maps
              </CTAButton>
            </div>
          </article>
        </div>
      </section>
    </Container>
  );
}
