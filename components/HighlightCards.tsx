import Image from "next/image";

const cards = [
  {
    title: "Coffee",
    description: "Menu cân bằng giữa classic và signature, dễ uống mỗi ngày.",
    image: "/images/drinks/drink-02.svg"
  },
  {
    title: "Photobooth",
    description: "Một lần bấm máy, in ảnh liền tay. Frame đổi theo mùa.",
    image: "/images/photobooth/frame-01.svg"
  },
  {
    title: "Space",
    description: "Sân vườn thoáng, bàn nhóm, góc riêng để đọc sách hoặc làm việc.",
    image: "/images/space/space-01.svg"
  }
];

export function HighlightCards() {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {cards.map((card) => (
        <article key={card.title} className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-soft">
          <Image src={card.image} alt={card.title} width={500} height={300} className="h-44 w-full object-cover" />
          <div className="space-y-2 p-5">
            <h3 className="text-lg font-semibold text-stone-900">{card.title}</h3>
            <p className="text-sm leading-relaxed text-stone-600">{card.description}</p>
          </div>
        </article>
      ))}
    </div>
  );
}
