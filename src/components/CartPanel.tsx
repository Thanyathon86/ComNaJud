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
    <>
      {open && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-30 z-40 transition-opacity"
          onClick={onClose}
        />
      )}

      <div
        className={`fixed top-0 right-0 w-96 h-full bg-gradient-to-b from-blue-50 to-white shadow-2xl transition-transform duration-300 z-50 flex flex-col ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-6 flex items-center justify-between flex-shrink-0">
          <div>
            <h2 className="text-2xl font-bold">🛒 ตะกร้าสินค้า</h2>
            <p className="text-blue-100 text-sm">สินค้า: {cart.length} รายการ</p>
          </div>
          <button 
            onClick={onClose} 
            className="text-white hover:bg-blue-800 p-2 rounded-lg transition"
          >
            ✕
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-gray-500">
              <p className="text-lg">📦 ไม่มีสินค้าในตะกร้า</p>
            </div>
          ) : (
            cart.map((item) => (
              <div key={item.product.id} className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition">
                <p className="font-bold text-gray-800 text-sm mb-2 line-clamp-2">{item.product.name}</p>
                
                <div className="flex gap-3">
                  <img 
                    src={item.product.image} 
                    alt={item.product.name} 
                    className="w-20 h-20 object-contain bg-gray-100 rounded-lg flex-shrink-0" 
                  />
                  
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-orange-600 font-bold text-sm">{item.product.price.toLocaleString()}.– บาท</p>
                      <p className="text-gray-600 text-xs mt-1">รวม: {(item.qty * item.product.price).toLocaleString()}- บาท</p>
                    </div>

                    <div className="flex items-center justify-between gap-2 mt-2">
                      <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-1 text-black">
                        <button 
                          onClick={() => decreaseQty(item.product.id)} 
                          className="w-6 h-6 bg-orange-500 text-white rounded hover:bg-orange-600 transition text-sm font-bold"
                        >
                          −
                        </button>
                        <span className="w-6 text-center text-sm font-semibold">{item.qty}</span>
                        <button 
                          onClick={() => increaseQty(item.product.id)} 
                          className="w-6 h-6 bg-orange-500 text-white rounded hover:bg-orange-600 transition text-sm font-bold"
                        >
                          +
                        </button>
                      </div>

                      {/* Updated ลบ button background to white */}
                      <button 
                        onClick={() => removeFromCart(item.product.id)} 
                        className="text-red-600 hover:text-red-800 font-semibold text-sm bg-white hover:bg-red-50 px-2 py-1 rounded transition border border-red-200"
                      >
                        ลบ
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="border-t bg-gradient-to-r from-gray-50 to-white p-4 flex-shrink-0 space-y-3">
          <div className="bg-blue-600 text-white rounded-lg p-4 text-center">
            <p className="text-sm text-blue-100 mb-1">รวมทั้งหมด</p>
            <p className="text-3xl font-bold">{total.toLocaleString()} บาท</p>
          </div>

          <div className="flex gap-2">
            <button 
              onClick={() => { alert("ไปยังหน้าชำระเงิน (mock)"); clearCart(); onClose(); }} 
              className="flex-1 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-bold p-3 rounded-lg transition shadow-md"
            >
              ✓ ชำระเงิน
            </button>
            <button 
              onClick={onClose} 
              className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold p-3 rounded-lg transition"
            >
              ปิด
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default CartPanel;