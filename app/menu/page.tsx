import { MenuExplorer } from "@/components/MenuExplorer";
import { Container } from "@/components/Container";
import { SectionHeader } from "@/components/SectionHeader";

export const metadata = {
  title: "Menu"
};

export default function MenuPage() {
  return (
    <Container>
      <section className="animate-fade-up space-y-8 py-12 md:py-16">
        <SectionHeader
          eyebrow="Menu"
          title="Coffee, tea, mocktail và món ăn nhẹ"
          description="Lọc theo category, tìm nhanh theo tên món hoặc hương vị yêu thích."
        />
        <MenuExplorer />
      </section>
    </Container>
  );
}
