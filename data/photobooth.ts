import type { GalleryImage } from "./galleries";

export interface PtbPackage {
  name: string;
  price: string;
  details: string;
}

export const ptbFlow = [
  "Chọn frame theo mood: cute, film, hoặc seasonal",
  "Vào booth, canh pose với countdown",
  "In ảnh liền tay, cầm về như một postcard kỷ niệm"
];

export const ptbPackages: PtbPackage[] = [
  {
    name: "PTB Basic",
    price: "79.000đ",
    details: "2 lượt chụp, 1 strip in tại chỗ, file ảnh mềm."
  },
  {
    name: "PTB Duo",
    price: "129.000đ",
    details: "4 lượt chụp, 2 strip in, ưu tiên frame seasonal."
  },
  {
    name: "PTB Group",
    price: "189.000đ",
    details: "6 lượt chụp, 4 strip in, tặng postcard Hẻm Hè."
  }
];

export const frameGallery: GalleryImage[] = [
  { src: "/images/photobooth/frame-01.svg", alt: "Photobooth frame phong cách film cổ điển" },
  { src: "/images/photobooth/frame-02.svg", alt: "Photobooth frame tông pastel dễ thương" },
  { src: "/images/photobooth/frame-03.svg", alt: "Photobooth frame seasonal chủ đề lễ tết" },
  { src: "/images/photobooth/frame-04.svg", alt: "Photobooth frame hoa lá phong cách garden" }
];
