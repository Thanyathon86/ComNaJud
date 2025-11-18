// src/data/products.ts
export interface Product {
  id: number;
  name: string;
  price: number;
  image?: string; // optional image URL
  category: string;
  brand?: string;
  description?: string;
}

export const products: Product[] = [
  {
    id: 1,
    name: "AMD RYZEN 5 5600",
    price: 4690,
    image: "https://www.jib.co.th/img_master/product/original/20211209152615_1.png",
    category: "CPU",
    brand: "AMD",
  },
  {
    id: 2,
    name: "Intel CORE i5-12400",
    price: 5890,
    image: "https://www.jib.co.th/img_master/product/original/20220112152115_1.png",
    category: "CPU",
    brand: "Intel",
  },
  {
    id: 3,
    name: "ASUS PRIME B550M-A",
    price: 2990,
    image: "https://www.jib.co.th/img_master/product/original/20200616104049_1.png",
    category: "Mainboard",
    brand: "ASUS",
  },
  {
    id: 4,
    name: "GIGABYTE B760 DS3H",
    price: 3990,
    image: "https://www.jib.co.th/img_master/product/original/20230109103044_1.png",
    category: "Mainboard",
    brand: "GIGABYTE",
  },
  {
    id: 5,
    name: "RTX 4060 8GB",
    price: 12990,
    image: "https://www.jib.co.th/img_master/product/original/20230608161437_1.png",
    category: "VGA Card",
    brand: "NVIDIA",
  },
  {
    id: 6,
    name: "RTX 4070 SUPER",
    price: 22990,
    image: "https://www.jib.co.th/img_master/product/original/20240109161014_1.png",
    category: "VGA Card",
    brand: "NVIDIA",
  },
];
