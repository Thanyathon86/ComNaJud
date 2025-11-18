interface SidebarProps {
  active: string;
  onSelect: (name: string) => void;
}
// src/components/Sidebar.tsx
import React from "react";

interface SidebarProps {
  active: string;
  onSelect: (name: string) => void;
}

const categories = [
  "CPU",
  "Mainboard",
  "VGA Card",
  "Memory",
  "Harddisk",
  "Solid State Drive",
  "M.2",
  "Case",
  "Power Supply",
  "CPU Cooler",
  "Monitor",
  "Keyboard",
  "Mouse",
];

const SidebarLeft: React.FC<SidebarProps> = ({ active, onSelect }) => {
  return (
    <aside className="w-64 bg-white border-r border-gray-200 overflow-y-auto flex-shrink-0 p-4">
      <h2 className="text-black text-lg font-bold mb-4">เลือกสเปคที่ท่านต้องการ</h2>

      <ul className="space-y-2">
        {categories.map((name) => (
          <li
            key={name}
            onClick={() => onSelect(name)}
            className={`p-3 rounded-lg cursor-pointer transition-colors duration-200
              ${active === name ? "bg-orange-500 text-white" : "bg-gray-100 hover:bg-gray-200 text-gray-700"}
            `}
          >
            {name}
          </li>
        ))}
      </ul>

      <button className="mt-4 w-full bg-orange-400 text-white p-3 rounded-lg font-bold hover:bg-orange-500">
        สร้างชุดสเปค
      </button>
    </aside>
  );
};

export default SidebarLeft;
