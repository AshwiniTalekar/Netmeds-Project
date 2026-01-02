import { memo } from "react";
import videos from "../Constants/health library/Health&Wellness Video.json";

// Swiper imports
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const HealthWellnessVideos = () => {
  return (
    <div className="max-w-6xl mx-auto px-4">
      <h2 className="text-xl font-semibold mb-6">
        Health & Wellness Videos
      </h2>
      

      <Swiper
        modules={[Navigation, Pagination]}
        spaceBetween={20}
        navigation
        pagination={{ clickable: true }}
        breakpoints={{
          320: { slidesPerView: 1 },
          640: { slidesPerView: 2 },
          1024: { slidesPerView: 3 }
        }}
      >
        {videos.map((video) => (
          <SwiperSlide key={video.id}>
            <div className="bg-white rounded-lg shadow-md overflow-hidden cursor-pointer">
              {/* Video */}
              <div className="relative pt-[56.25%]">
                <iframe
                  src={video.url}
                  title={video.title}
                  className="absolute top-0 left-0 w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>

              {/* Content */}
              <div className="p-4">
                <p className="text-gray-700 text-sm mb-3 line-clamp-2">
                  {video.title}
                </p>

                <button className="text-blue-600 font-medium hover:underline">
                  Read More
                </button>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default memo(HealthWellnessVideos);
