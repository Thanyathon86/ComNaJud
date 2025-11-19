import React from "react";
import type { Product } from "../data/products";
import { useCart } from "../context/CartContext";

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
}

const ProductDetailModal: React.FC<ProductDetailModalProps> = ({ product, onClose }) => {
  const { addToCart } = useCart();
  const [quantity, setQuantity] = React.useState(1);

  if (!product) return null;

  // ข้อมูลรายละเอียดตามประเภทสินค้า
  const getProductDetails = (product: Product) => {
    const details: { [key: string]: string[] } = {
      "AMD RYZEN 9800X3D": [
        "🖥️ CPU: AMD Ryzen 9 9800X3D",
        "🔧 Cores/Threads: 8C/16T",
        "⚡ Base/Boost Clock: 4.7/5.2 GHz",
        "🔥 TDP: 120W",
        "🔌 Socket: AM5",
        "💾 Cache: 96MB (96MB L3)",
        "📊 Process: 5nm"
      ],
      "INTEL CORE I5 13500": [
        "🖥️ CPU: Intel Core i5-13500",
        "🔧 Cores/Threads: 12C/16T",
        "⚡ Base/Boost Clock: 3.4/4.8 GHz",
        "🔥 TDP: 65W",
        "🔌 Socket: LGA1700",
        "💾 Cache: 20MB (8+12)",
        "📊 Process: 10nm"
      ],
      "ASUS TUF GAMING B650-PLUS": [
        "⚙️ Chipset: AMD B650",
        "🔌 Socket: AM5",
        "📦 Form Factor: ATX",
        "🧠 RAM Support: Up to 192GB DDR5",
        "💾 Storage: 2x M.2 + 4x SATA",
        "⚡ Power Delivery: 18+2 Phase",
        "🔗 PCIe: 5.0"
      ],
      "ASUS PRIME H610M-E D4CSM": [
        "⚙️ Chipset: Intel H610",
        "🔌 Socket: LGA1700",
        "📦 Form Factor: Micro-ATX",
        "🧠 RAM Support: Up to 64GB DDR4",
        "💾 Storage: 1x M.2 + 2x SATA",
        "⚡ Power Delivery: 8+1 Phase",
        "🔗 PCIe: 4.0"
      ],
      "GALAX GEFORCE RTX 5080": [
        "🎮 GPU: NVIDIA RTX 5080",
        "💾 Memory: 16GB GDDR7",
        "🔧 CUDA Cores: 10240",
        "⚡ Memory Bandwidth: 576 GB/s",
        "🔥 TDP: 360W",
        "📊 Boost Clock: 2595 MHz",
        "🔗 Interface: PCI-E 5.0"
      ],
      "KINGTON FURY BEATS": [
        "🧠 Type: DDR5",
        "💾 Capacity: 32GB",
        "⚡ Speed: 6000MHz",
        "🔧 CAS Latency: CL30",
        "🔌 Voltage: 1.40V",
        "📦 Form Factor: UDIMM",
        "✅ Warranty: Lifetime"
      ],
      "WD BLACK SN770": [
        "💿 Capacity: 1TB",
        "🔗 Interface: NVMe M.2",
        "⚡ Speed: Up to 5150 MB/s",
        "📏 Form Factor: 2280",
        "🔌 Protocol: PCIe 4.0",
        "✅ Warranty: 5 Years",
        "🖲️ Type: SSD"
      ],
      "ASUS PRIME RADEON RX 9070 OC": [
        "🎮 GPU: AMD Radeon RX 9070",
        "💾 Memory: 12GB GDDR6",
        "🔧 Stream Processors: 2048",
        "⚡ Memory Bandwidth: 432 GB/s",
        "🔥 TDP: 250W",
        "📊 Boost Clock: 2500 MHz",
        "🔗 Interface: PCI-E 4.0"
      ],
      "KINGSTON NV2": [
        "💿 Capacity: 2TB",
        "🔗 Interface: NVMe M.2",
        "⚡ Speed: Up to 3500 MB/s",
        "📏 Form Factor: 2280",
        "🔌 Protocol: PCIe 3.0",
        "✅ Warranty: 5 Years",
        "🖲️ Type: SSD"
      ],
      "WD HDD BLUE 1TB": [
        "💿 Capacity: 1TB",
        "📏 Form Factor: 3.5\"",
        "⚙️ RPM: 7200",
        "🧠 Cache: 256MB",
        "🔗 Interface: SATA III",
        "✅ Warranty: 2 Years",
        "🖲️ Type: HDD"
      ],
      "WD HDD BLUE 10TB": [
        "💿 Capacity: 10TB",
        "📏 Form Factor: 3.5\"",
        "⚙️ RPM: 5400",
        "🧠 Cache: 256MB",
        "🔗 Interface: SATA III",
        "✅ Warranty: 2 Years",
        "🖲️ Type: HDD"
      ],
      "500GB SSD WB BLUE SA510": [
        "💿 Capacity: 500GB",
        "📏 Form Factor: 2.5\"",
        "🔗 Interface: SATA III",
        "⚡ Speed: Up to 550 MB/s",
        "🔧 MTBF: 1.75 Million hours",
        "✅ Warranty: 5 Years",
        "🖲️ Type: SSD"
      ],
      "1 TB SSD WB BLUE SA510": [
        "💿 Capacity: 1TB",
        "📏 Form Factor: 2.5\"",
        "🔗 Interface: SATA III",
        "⚡ Speed: Up to 550 MB/s",
        "🔧 MTBF: 1.75 Million hours",
        "✅ Warranty: 5 Years",
        "🖲️ Type: SSD"
      ],
      "MONTECH AIR 1000 PREMIUM(WHITE) ATX CASE": [
        "📦 Form Factor: ATX",
        "🖥️ Motherboard Support: ATX, Micro-ATX, Mini-ITX",
        "🔗 Expansion Slots: 7",
        "💾 Drive Bays: 4x 3.5\" / 4x 2.5\"",
        "🎮 GPU Clearance: up to 380mm",
        "🎨 Color: White",
        "🔧 Material: Steel + Tempered Glass"
      ],
      "HYRE Y60 (BLACK-WHITE) (E-ATX)": [
        "📦 Form Factor: E-ATX",
        "🖥️ Motherboard Support: E-ATX, ATX, Micro-ATX, Mini-ITX",
        "🔗 Expansion Slots: 7",
        "💾 Drive Bays: 4x 3.5\" / 6x 2.5\"",
        "🎮 GPU Clearance: up to 360mm",
        "🎨 Color: Black/White",
        "🔧 Material: Aluminum + Tempered Glass"
      ],
      "THERMALTAKE TOUGHPOWER GF1 850W 80+ GOLD": [
        "⚡ Wattage: 850W",
        "🔌 Efficiency: 80+ Gold",
        "📦 Form Factor: ATX",
        "🔗 Connectors: 1x 24-pin + 2x 8-pin CPU + 4x 8-pin PCIe",
        "🛡️ Protection: OVP, UVP, OCP, OPP",
        "✅ Warranty: 7 Years",
        "🔧 Modular: Semi-Modular"
      ],
      "ASUS ROG THOR 1000P2 GAMING 1000W 80+ PLATINUM": [
        "⚡ Wattage: 1000W",
        "🔌 Efficiency: 80+ Platinum",
        "📦 Form Factor: ATX",
        "🔗 Connectors: 1x 24-pin + 2x 8-pin CPU + 6x 8-pin PCIe",
        "🛡️ Protection: OVP, UVP, OCP, SCP, OPP",
        "✅ Warranty: 10 Years",
        "🔧 Modular: Fully-Modular"
      ],
      "AEROCOOL CYLON 4F CPU COOLER": [
        "❄️ Type: Air Cooler",
        "🔌 Socket: LGA1200/LGA1150/AM4",
        "🔥 Max TDP: 150W",
        "🌀 Fan: 120mm",
        "🔇 Noise Level: ~20 dB",
        "🔧 Material: Aluminum + Copper",
        "✅ Warranty: 2 Years"
      ],
      "DEEPCOOL": [
        "❄️ Type: Air Cooler",
        "🔌 Socket: LGA1700/LGA1200/AM5/AM4",
        "🔥 Max TDP: 250W",
        "🌀 Fan: 2x 120mm PWM",
        "📏 Height: 159mm",
        "🔧 Material: Aluminum + Copper",
        "✅ Warranty: 5 Years"
      ],
      "SAMSUNG ODYSSEY ARK G97NC 55INCH VA UHD 165HZ": [
        "🖥️ Size: 55 inches",
        "📊 Resolution: UHD (3840 x 2160)",
        "🎨 Panel Type: VA",
        "⚡ Refresh Rate: 165Hz",
        "🚀 Response Time: 1ms",
        "🔗 Connectivity: HDMI 2.1 + DisplayPort 2.1",
        "🔄 Curved: Yes (1000R)"
      ],
      "SAMSUNG ODYSSEY OLED G9": [
        "🖥️ Size: 49 inches",
        "📊 Resolution: 5120 x 1440",
        "🎨 Panel Type: OLED",
        "⚡ Refresh Rate: 240Hz",
        "🚀 Response Time: 0.1ms",
        "🔗 Connectivity: 2x HDMI + 2x DisplayPort",
        "🔄 Curved: Yes (1800R)"
      ],
      "STEEL SERIES APEX PRO TKL WIRELESS GEN3": [
        "⌨️ Type: Mechanical",
        "🔗 Connection: Wireless + USB-C",
        "📏 Size: TKL (87 keys)",
        "🔧 Switches: OmniPoint 2.0",
        "💡 Backlight: RGB",
        "🔋 Battery: 35+ hours",
        "🔧 Material: Aluminum Frame"
      ],
      "GRAVASTAR": [
        "⌨️ Type: Mechanical",
        "🔗 Connection: Wireless + USB-C",
        "📏 Size: TKL (87 keys)",
        "🔧 Switches: Gravity Blue",
        "💡 Backlight: RGB",
        "🔋 Battery: 20+ hours",
        "🔧 Material: Polycarbonate Case"
      ],
      "ZOWIE FK2-DW SIZE M - BLACK": [
        "🖱️ Type: Gaming Mouse",
        "🔗 Connection: Wireless (2.4GHz)",
        "📏 Size: M",
        "🎯 Sensor: PixelArt Focus",
        "🔧 DPI: Adjustable up to 3200",
        "⚖️ Weight: 68g",
        "🔋 Battery: 70+ hours"
      ],
      "LOGITECH G PRO X SUPERLIGHT 2C MAGENTA": [
        "🖱️ Type: Gaming Mouse",
        "🔗 Connection: Wireless (2.4GHz)",
        "📏 Size: Small",
        "🎯 Sensor: HERO 25K",
        "🔧 DPI: Adjustable up to 25600",
        "⚖️ Weight: 63g",
        "🔋 Battery: 95+ hours"
      ],
    };

    return details[product.name] || [
      "📋 ไม่มีข้อมูลรายละเอียดเพิ่มเติม",
    ];
  };

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
    setQuantity(1);
    onClose();
  };

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black bg-opacity-50 z-40 transition-opacity"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
          {/* Header */}
          <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-blue-700 text-white p-6 flex items-center justify-between">
            <h2 className="text-2xl font-bold">รายละเอียดสินค้า</h2>
            <button
              onClick={onClose}
              className="text-white hover:bg-blue-800 p-2 rounded-lg transition text-2xl"
            >
              ✕
            </button>
          </div>

          {/* Content */}
          <div className="p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Product Image */}
              <div className="flex items-center justify-center">
                <div className="bg-gray-100 rounded-lg p-6 w-full h-80 flex items-center justify-center">
                  <img
                    src={product.image || "https://via.placeholder.com/300"}
                    alt={product.name}
                    className="h-full object-contain drop-shadow-lg"
                  />
                </div>
              </div>

              {/* Product Info */}
              <div className="flex flex-col justify-between">
                {/* Brand */}
                <div className="mb-4">
                  <span className="bg-orange-500 text-white px-4 py-2 rounded-full text-sm font-bold">
                    {product.brand}
                  </span>
                </div>

                {/* Name */}
                <div className="mb-4">
                  <h3 className="text-3xl font-bold text-gray-800 mb-2">{product.name}</h3>
                  <p className="text-gray-600 text-sm">หมวดหมู่: {product.category}</p>
                </div>

                {/* Price */}
                <div className="mb-6 p-4 bg-gradient-to-r from-orange-50 to-yellow-50 rounded-lg">
                  <p className="text-gray-600 text-sm mb-2">ราคา</p>
                  <p className="text-4xl font-extrabold text-orange-600">
                    {product.price.toLocaleString()}.-
                  </p>
                  <p className="text-gray-500 text-xs mt-2">ราคารวมทั้งหมด</p>
                </div>

                {/* Product Details */}
                <div className="mb-6 p-4 bg-blue-50 rounded-lg">
                  <h4 className="font-bold text-gray-800 mb-2">🔧 รายละเอียดสินค้า</h4>
                  <ul className="text-gray-700 text-sm space-y-1">
                    {getProductDetails(product).map((detail, idx) => (
                      <li key={idx}>{detail}</li>
                    ))}
                  </ul>
                </div>

                {/* Quantity & Add to Cart (clean) */}
                <div className="space-y-3">
                  <div className="flex items-center gap-4">
                    <label className="font-medium text-gray-800">จำนวน:</label>
                    <div className="flex items-center border border-gray-200 rounded-md overflow-hidden">
                      <button
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        className="px-4 py-2 bg-white text-gray-700 hover:bg-gray-50 transition border-r border-gray-200"
                        aria-label="ลดจำนวน"
                      >
                        −
                      </button>
                      <input
                        type="number"
                        min="1"
                        value={quantity}
                        onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                        className="w-24 text-center bg-white text-black text-3xl font-extrabold outline-none py-1"
                        aria-label="จำนวนสินค้า"
                      />
                      <button
                        onClick={() => setQuantity(quantity + 1)}
                        className="px-4 py-2 bg-white text-gray-700 hover:bg-gray-50 transition border-l border-gray-200"
                        aria-label="เพิ่มจำนวน"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3 pt-4">
                    <button
                      onClick={handleAddToCart}
                      className="flex-1 bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 rounded-lg transition"
                    >
                      🛒 เพิ่มเข้าตะกร้า
                    </button>
                    <button
                      onClick={onClose}
                      className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-800 font-semibold py-3 rounded-lg transition"
                    >
                      ปิด
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ProductDetailModal;
