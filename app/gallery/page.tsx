import { Container } from "@/components/Container";
import { LightboxGallery } from "@/components/LightboxGallery";
import { SectionHeader } from "@/components/SectionHeader";
import { foodGallery, spaceGallery } from "@/data/galleries";

export const metadata = {
  title: "Gallery"
};

export default function GalleryPage() {
  return (
    <Container>
      <section className="space-y-12 py-12 md:py-16">
        <div className="animate-fade-up space-y-5">
          <SectionHeader
            eyebrow="Gallery"
            title="Không gian quán"
            description="Những góc vườn, bàn ghế và ánh sáng buổi chiều tại Hẻm Hè."
          />
          <LightboxGallery images={spaceGallery} />
        </div>

        <div className="animate-fade-up space-y-5">
          <SectionHeader
            eyebrow="Drinks & Snacks"
            title="Đồ uống và món ăn nhẹ"
            description="Menu đồ uống và snack được cập nhật theo mùa."
          />
          <LightboxGallery images={foodGallery} />
        </div>
      </section>
    </Container>
  );
}
