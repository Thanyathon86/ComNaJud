interface CartPanelProps {
  open: boolean;
  onClose: () => void;
}
// src/components/CartPanel.tsx
import React from "react";
import { useCart } from "../context/CartContext";

interface CartPanelProps {
  open: boolean;
  onClose: () => void;
}

const CartPanel: React.FC<CartPanelProps> = ({ open, onClose }) => {
  const { cart, increaseQty, decreaseQty, removeFromCart, clearCart } = useCart();

  const total = cart.reduce((sum, it) => sum + it.qty * it.product.price, 0);

  return (
    <div
      className={`fixed top-0 right-0 w-80 h-full bg-white shadow-2xl p-5 transition-transform duration-300 z-50 ${
        open ? "translate-x-0" : "translate-x-full"
      }`}
    >
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold">ตะกร้าสินค้า</h2>
        <button onClick={onClose} className="text-gray-600">ปิด</button>
      </div>

      <div className="overflow-y-auto h-[60vh] space-y-4">
        {cart.length === 0 ? (
          <p className="text-gray-500">ยังไม่มีสินค้าในตะกร้า</p>
        ) : (
          cart.map((item) => (
            <div key={item.product.id} className="border rounded p-3">
              <div className="flex items-start gap-3">
                <img src={item.product.image} alt={item.product.name} className="w-16 h-16 object-contain bg-gray-100 rounded" />
                <div className="flex-1">
                  <p className="font-bold text-sm">{item.product.name}</p>
                  <p className="text-orange-600 text-sm">{item.product.price.toLocaleString()}.-</p>

                  <div className="mt-2 flex items-center gap-2">
                    <button onClick={() => decreaseQty(item.product.id)} className="px-2 bg-gray-200 rounded">-</button>
                    <span>{item.qty}</span>
                    <button onClick={() => increaseQty(item.product.id)} className="px-2 bg-gray-200 rounded">+</button>

                    <button onClick={() => removeFromCart(item.product.id)} className="ml-auto text-red-600">ลบ</button>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="absolute bottom-0 left-0 w-full p-5 border-t bg-white">
        <div className="flex justify-between font-bold text-black mb-3">
          <span>รวมทั้งหมด</span>
          <span>{total.toLocaleString()} บาท</span>
        </div>

        <div className="flex gap-2">
          <button onClick={() => { alert("ไปยังหน้าชำระเงิน (mock)"); clearCart(); onClose(); }} className="flex-1 bg-green-600 text-white p-3 rounded">
            ชำระเงิน
          </button>
          <button onClick={onClose} className="flex-1 bg-gray-200 p-3 rounded">
            ปิด
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartPanel;
