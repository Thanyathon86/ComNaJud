import React from "react";
import { products } from "../data/products";
import type { Product } from "../data/products";
import { useCart } from "../context/CartContext";

interface ProductAreaProps {
  activeCategory: string;
  // Prop ที่เพิ่มเข้ามาสำหรับเปิด Modal รายละเอียด
  onDetailClick: (product: Product) => void;
  searchQuery?: string;
}

const ProductArea: React.FC<ProductAreaProps> = ({ activeCategory, onDetailClick, searchQuery }) => {
  const { addToCart } = useCart();
  const q = (searchQuery || "").trim().toLowerCase();
  // When searching, only show results within the currently active category
  const filtered = products.filter((p) => {
    const inCategory = p.category === activeCategory;
    if (!q) return inCategory;
    const hay = (p.name + " " + (p.brand || "")).toLowerCase();
    return inCategory && hay.includes(q);
  });

  return (
    <main className="flex-1 overflow-y-auto bg-gray-100 w-full">
      <div className="w-full h-full p-6">
        <h1 className="text-3xl font-bold mb-4 text-black">หมวดหมู่: {activeCategory}</h1>

        {filtered.length === 0 ? (
          <p className="text-gray-500">ไม่มีสินค้าในหมวดหมู่นี้</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filtered.map((p) => (
              <div key={p.id} className="bg-white shadow p-4 rounded-lg hover:shadow-lg transition">
                
                {/* 1. ชื่อสินค้า (ย้ายมาไว้ด้านบน) */}
                <h3 className="text-md font-bold text-gray-800 line-clamp-2 min-h-[3rem]">{p.name}</h3>

                {/* 2. รูปภาพ */}
                <img 
                  src={p.image || 'https://via.placeholder.com/150'} 
                  alt={p.name} 
                  className="w-full h-40 object-contain my-3 drop-shadow-lg transition-transform hover:scale-105" 
                />
                
                {/* 3. ราคา */}
                <p className="text-orange-600 font-extrabold text-lg">{p.price.toLocaleString()}.-</p>

                <div className="mt-3 flex gap-2">
                  {/* ปุ่มเพิ่มเข้าตะกร้า (โค้ดเดิม) */}
                  <button onClick={() => addToCart(p)} className="flex-1 bg-orange-500 text-white p-2 rounded hover:bg-orange-600">
                    เพิ่มเข้าตะกร้า
                  </button>
                  
                  {/* ปุ่มรายละเอียด (เพิ่ม onClick handler) */}
                  <button onClick={() => onDetailClick(p)} className="flex-1 bg-blue-600 text-white p-2 rounded hover:bg-blue-700">
                    รายละเอียด
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
};

export default ProductArea;