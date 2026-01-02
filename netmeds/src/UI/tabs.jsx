import { useState } from "react";
import 

const tabs = [
  "All",
  "Ailments",
  "Beauty & Fitness",
  "Food",
  "Wellness",
  "In The News",
  "Pet Care",
];

const TabsWithCards = () => {
  const [activeTab, setActiveTab] = useState("All");

  const filteredData =
    activeTab === "All"
      ? cardsData
      : cardsData.filter((item) => item.category === activeTab);

  return (
    <div className="max-w-7xl mx-auto px-4">
      {/* Tabs */}
      <div className="flex gap-3 bg-gray-100 p-3 rounded-full">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-5 py-2 rounded-full text-sm font-medium
              ${
                activeTab === tab
                  ? "bg-teal-500 text-white"
                  : "bg-white text-gray-700"
              }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
        {filteredData.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-xl shadow-md overflow-hidden"
          >
            <img
              src={item.image}
              alt={item.title}
              className="h-48 w-full object-cover"
            />

            <div className="p-4">
              <h3 className="font-semibold text-lg mb-2">
                {item.title}
              </h3>
              <p className="text-gray-600 text-sm mb-3">
                {item.description}
              </p>
              <span className="text-blue-600 text-sm cursor-pointer">
                Read more
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TabsWithCards;
