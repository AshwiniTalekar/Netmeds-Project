import HealthNewsData from "../Constants/health library/Health News.json";

const HealthNews = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      {/* Title */}
      <h2 className="text-xl font-semibold mb-6">
      Health News
      </h2>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {HealthNewsData.healthNews.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-xl shadow hover:shadow-lg transition"
          >
            {/* Image */}
            <div className="p-2 rounded-t-xl">
            <img 
              src={item.image}
              alt={item.title}
              className="w-full object-cover rounded-lg"
            /></div>

            {/* Content */}
            <div className="p-4">
              <h3 className="text-sm font-semibold text-gray-900 mb-2 line-clamp-2">
                {item.title}
              </h3>

              <p className="text-xs text-gray-600 mb-3 line-clamp-3">
                {item.description}
              </p>

              <a
                href={item.link}
                className="text-sm text-teal-600 font-medium hover:underline"
              >
                {item.readMore}
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HealthNews;
