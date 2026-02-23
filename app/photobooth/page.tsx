import Link from "next/link";
import { CTAButton } from "@/components/CTAButton";
import { Container } from "@/components/Container";
import { LightboxGallery } from "@/components/LightboxGallery";
import { SectionHeader } from "@/components/SectionHeader";
import { frameGallery, ptbFlow, ptbPackages } from "@/data/photobooth";
import { siteConfig } from "@/site.config";

export const metadata = {
  title: "Photobooth"
};

export default function PhotoboothPage() {
  return (
    <Container>
      <section className="space-y-10 py-12 md:py-16">
        <div className="animate-fade-up rounded-3xl border border-stone-200 bg-white p-8 shadow-soft md:p-10">
          <SectionHeader
            eyebrow="Photobooth"
            title="Chụp nhanh, in liền, mang kỷ niệm về"
            description="Booth nhỏ xinh ngay trong quán, phù hợp đi đôi, đi nhóm, hoặc tự chill một mình."
          />
          <ol className="grid gap-4 md:grid-cols-3">
            {ptbFlow.map((step, index) => (
              <li key={step} className="rounded-2xl border border-sand-200 bg-sand-50 p-4 text-sm text-stone-700">
                <span className="mb-2 inline-block rounded-full bg-moss-500 px-3 py-1 text-xs font-semibold text-white">
                  Bước {index + 1}
                </span>
                <p>{step}</p>
              </li>
            ))}
          </ol>
        </div>

        <div className="animate-fade-up rounded-3xl border border-stone-200 bg-white p-8 shadow-soft md:p-10">
          <SectionHeader eyebrow="Packages" title="Gói chụp PTB" description="Giá tĩnh để bạn dễ tham khảo, có thể chỉnh trong data file." />
          <div className="grid gap-5 md:grid-cols-3">
            {ptbPackages.map((pkg) => (
              <article key={pkg.name} className="rounded-2xl border border-stone-200 p-5">
                <h3 className="text-lg font-semibold text-stone-900">{pkg.name}</h3>
                <p className="mt-2 text-xl font-bold text-moss-600">{pkg.price}</p>
                <p className="mt-3 text-sm leading-relaxed text-stone-600">{pkg.details}</p>
              </article>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <CTAButton href={siteConfig.bookingLink} newTab>
              Đặt lịch chụp
            </CTAButton>
            <Link href="/contact" className="inline-flex items-center text-sm font-semibold text-moss-600 hover:text-moss-500">
              Cần hỗ trợ? Liên hệ quán
            </Link>
          </div>
        </div>

        <div className="animate-fade-up space-y-6">
          <SectionHeader
            eyebrow="Frame Gallery"
            title="Mẫu frame photobooth"
            description="Khung ảnh được đổi theo mùa, lễ tết hoặc collab mini."
          />
          <LightboxGallery images={frameGallery} />
        </div>
      </section>
    </Container>
  );
}
