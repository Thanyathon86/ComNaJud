interface ProductAreaProps {
  activeCategory: string;
}
// src/components/Product.tsx
import React from "react";
import { products } from "../data/products";
import { useCart } from "../context/CartContext";

interface ProductAreaProps {
  activeCategory: string;
}

const ProductArea: React.FC<ProductAreaProps> = ({ activeCategory }) => {
  const { addToCart } = useCart();
  const filtered = products.filter((p) => p.category === activeCategory);

  return (
    <main className="flex-1 overflow-y-auto bg-gray-100">
      <div className="p-6">
      <h1 className="text-3xl font-bold mb-4 text-black">หมวดหมู่: {activeCategory}</h1>

      {filtered.length === 0 ? (
        <p className="text-gray-500">ไม่มีสินค้าในหมวดหมู่นี้</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filtered.map((p) => (
            <div key={p.id} className="bg-white shadow p-4 rounded-lg hover:shadow-lg transition">
              <img src={p.image} alt={p.name} className="w-full h-40 object-contain bg-gray-100 rounded" />
              <h3 className="mt-2 font-bold">{p.name}</h3>
              <p className="text-orange-600 font-bold">{p.price.toLocaleString()}.-</p>

              <div className="mt-3 flex gap-2">
                <button onClick={() => addToCart(p)} className="flex-1 bg-orange-500 text-white p-2 rounded hover:bg-orange-600">
                  เพิ่มเข้าตะกร้า
                </button>
                <button className="flex-1 bg-blue-600 text-white p-2 rounded hover:bg-blue-700">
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
