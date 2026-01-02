
import { useState } from "react";

export default function Tabs() {
  const tabs = [
    "All",
    "Ailments",
    "Beauty & Fitness",
    "Food",
    "Wellness",
    "In The News",
    "Pet Care",
  ];

  const [activeTab, setActiveTab] = useState("Food");

  return (
    <div className="w-full px-4 py-4">
      <div className="flex flex-wrap gap-4 bg-gray-100 rounded-full px-4 py-3">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-6 py-2 rounded-full text-sm font-medium transition-all 
              ${
                activeTab === tab
                  ? "bg-teal-500 text-white shadow-md"
                  : "text-gray-600 hover:text-black"
              }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Content Area */}
      <div className="mt-6 text-gray-700 text-lg font-semibold">
        {activeTab} Content Goes Here...
      </div>
    </div>
  );
}