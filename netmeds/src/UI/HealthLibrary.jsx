import { useState } from "react";
import healthLibraryData from "../Constants/health library/HealthLibrary.json";

const HealthLibrary = () => {
  const [activeTab, setActiveTab] = useState("ailments");

  const currentTab = healthLibraryData.tabs.find(
    (tab) => tab.id === activeTab
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      {/* ================= Tabs ================= */}
      <div className="border-b border-gray-200 mb-6">
        <div className="flex gap-6 overflow-x-auto no-scrollbar">
          {healthLibraryData.tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`relative pb-3 text-sm font-semibold whitespace-nowrap transition-colors
                ${
                  activeTab === tab.id
                    ? "text-blue-600"
                    : "text-gray-600 hover:text-blue-600"
                }`}
            >
              {tab.title}

              {/* Active underline */}
              {activeTab === tab.id && (
                <span className="absolute left-0 -bottom-[1px] w-full h-[2px] bg-blue-600 rounded-full"></span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* ================= Cards ================= */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {currentTab.items.slice(0, 6).map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-xl shadow hover:shadow-md transition"
          >
            <img
              src={item.image}
              alt={item.title}
              className="w-full h-44 object-cover rounded-t-xl"
            />

            <div className="p-4">
              <h3 className="font-semibold text-sm mb-2 line-clamp-2">
                {item.title}
              </h3>

              <p className="text-xs text-gray-600 line-clamp-3 mb-3">
                {item.description}
              </p>

              <a
                href={item.link}
                className="text-blue-600 text-xs font-semibold"
              >
                Read More →
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HealthLibrary;
