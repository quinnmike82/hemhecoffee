export type MenuCategory = "Coffee" | "Tea" | "Soda/Mocktail" | "Snacks" | "Seasonal";

export interface MenuItem {
  id: string;
  name: string;
  price: number;
  description: string;
  category: MenuCategory;
  tags: string[];
  image?: string;
  mostLoved?: boolean;
}

export const menuCategories: MenuCategory[] = [
  "Coffee",
  "Tea",
  "Soda/Mocktail",
  "Snacks",
  "Seasonal"
];

export const menuItems: MenuItem[] = [
  {
    id: "coffee-1",
    name: "Cold Brew Cam",
    price: 58000,
    description: "Cold brew mát lạnh, hậu vị cacao nhẹ.",
    category: "Coffee",
    tags: ["cold", "signature"],
    image: "/images/drinks/drink-01.svg"
  },
  {
    id: "coffee-2",
    name: "Latte Nắng Sớm",
    price: 52000,
    description: "Espresso blend cùng sữa tươi béo nhẹ.",
    category: "Coffee",
    tags: ["milk", "classic"],
    image: "/images/drinks/drink-02.svg"
  },
  {
    id: "coffee-3",
    name: "Bạc Xỉu Vườn Hè",
    price: 49000,
    description: "Ngọt dịu, thơm cà phê, hợp buổi chiều.",
    category: "Coffee",
    tags: ["sweet", "local"],
    image: "/images/drinks/drink-03.svg"
  },
  {
    id: "tea-1",
    name: "Trà Ổi Hồng",
    price: 55000,
    description: "Trà hoa hồng, ổi hồng và topping giòn.",
    category: "Tea",
    tags: ["fruit", "fresh"],
    image: "/images/drinks/drink-04.svg",
    mostLoved: true
  },
  {
    id: "tea-2",
    name: "Trà Nhài Cam Mật Ong",
    price: 56000,
    description: "Thanh mát, thơm nhài và cam vàng.",
    category: "Tea",
    tags: ["citrus", "refreshing"],
    image: "/images/drinks/drink-05.svg"
  },
  {
    id: "mocktail-1",
    name: "Sunset Soda",
    price: 59000,
    description: "Soda chanh dây, thơm, lớp màu hoàng hôn.",
    category: "Soda/Mocktail",
    tags: ["sparkling", "colorful"],
    image: "/images/drinks/drink-06.svg"
  },
  {
    id: "mocktail-2",
    name: "Garden Mint Cooler",
    price: 62000,
    description: "Bạc hà tươi, chanh xanh, vị mát sâu.",
    category: "Soda/Mocktail",
    tags: ["mint", "cool"],
    image: "/images/drinks/drink-07.svg",
    mostLoved: true
  },
  {
    id: "snack-1",
    name: "Bánh Mì Bơ Tỏi",
    price: 35000,
    description: "Nướng giòn, thơm bơ tỏi, ăn kèm salad mini.",
    category: "Snacks",
    tags: ["savory", "crispy"],
    image: "/images/snacks/snack-01.svg"
  },
  {
    id: "snack-2",
    name: "Khoai Múi Cau Lắc Phô Mai",
    price: 45000,
    description: "Khoai nóng giòn, phô mai mặn nhẹ.",
    category: "Snacks",
    tags: ["best-seller", "share"],
    image: "/images/snacks/snack-02.svg"
  },
  {
    id: "seasonal-1",
    name: "Peach Oolong Mùa Xuân",
    price: 60000,
    description: "Oolong đào, hương hoa nhẹ, limited theo mùa.",
    category: "Seasonal",
    tags: ["limited", "fragrant"],
    image: "/images/drinks/drink-08.svg"
  }
];
