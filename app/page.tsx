import Link from "next/link";
import { CTAButton } from "@/components/CTAButton";
import { Container } from "@/components/Container";
import { HighlightCards } from "@/components/HighlightCards";
import { SectionHeader } from "@/components/SectionHeader";
import { SocialProofStrip } from "@/components/SocialProofStrip";
import { siteConfig } from "@/site.config";

export default function HomePage() {
  return (
    <div className="space-y-16 pb-8 pt-10 md:space-y-24 md:pt-16">
      <section className="animate-fade-up">
        <Container>
          <div className="grid gap-8 rounded-3xl border border-sand-100 bg-white p-8 shadow-soft md:grid-cols-[1.1fr_0.9fr] md:p-12">
            <div className="space-y-6">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-moss-600">Coffee + Photobooth</p>
              <h1 className="text-4xl font-bold leading-tight text-stone-900 md:text-6xl">{siteConfig.brandName}</h1>
              <p className="max-w-xl text-base leading-relaxed text-stone-600 md:text-lg">{siteConfig.tagline}</p>
              <div className="flex flex-wrap gap-3">
                <CTAButton href="/menu">Xem Menu</CTAButton>
                <CTAButton href="/photobooth" variant="secondary">
                  Xem Photobooth
                </CTAButton>
                <CTAButton href={siteConfig.socialLinks.maps} variant="ghost" newTab>
                  Chỉ đường (Google Maps)
                </CTAButton>
                <CTAButton href="/contact" variant="ghost">
                  Ghé quán
                </CTAButton>
              </div>
            </div>
            <div className="rounded-2xl border border-stone-200 bg-sand-50 p-6">
              <p className="text-sm font-medium text-stone-700">
                Ghé uống cà phê, chụp tấm hình mang về. Ở Hẻm Hè, mỗi buổi chiều là một nhịp chậm vừa đủ để bạn nghỉ một chút.
              </p>
              <p className="mt-4 text-sm font-medium text-stone-700">
                From coffee break to photobooth keepsake, we keep the vibe soft, green, and a little nostalgic.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section className="animate-fade-up">
        <Container>
          <SocialProofStrip />
        </Container>
      </section>

      <section className="animate-fade-up">
        <Container>
          <SectionHeader
            eyebrow="Highlights"
            title="Một điểm dừng nhỏ cho ngày dài"
            description="Cà phê chất lượng, photobooth vui, và không gian vườn đủ yên để bạn ngồi lâu hơn một chút."
          />
          <HighlightCards />
        </Container>
      </section>

      <section className="animate-fade-up">
        <Container>
          <div className="rounded-3xl border border-stone-200 bg-white p-8 shadow-soft md:p-10">
            <SectionHeader
              eyebrow="Quick Actions"
              title="Bạn muốn bắt đầu từ đâu?"
              description="Từ menu đến booking photobooth, mọi thứ đều sẵn sàng."
            />
            <div className="flex flex-wrap gap-3">
              <CTAButton href="/menu">Xem menu</CTAButton>
              <CTAButton href={siteConfig.bookingLink} variant="secondary" newTab>
                Đặt lịch chụp PTB
              </CTAButton>
              <CTAButton href="/contact" variant="ghost">
                Liên hệ
              </CTAButton>
            </div>
            <p className="mt-5 text-sm text-stone-600">
              Hoặc xem ngay{" "}
              <Link href="/gallery" className="font-semibold text-moss-600 hover:text-moss-500">
                gallery không gian và món
              </Link>
              .
            </p>
          </div>
        </Container>
      </section>
    </div>
  );
}
