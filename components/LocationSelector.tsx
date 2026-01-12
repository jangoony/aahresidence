"use client";

import { useState } from "react";
import GalleryModal from "./GalleryModal";

interface LocationImages {
  [key: string]: string[];
}

const locationImages: LocationImages = {
  A지점: [
    "/images/lillihouse/room-type-a-1.jpg", // Room Type A - 침대와 통합 시설 (세탁기, 냉장고, 주방)
    "/images/lillihouse/room-type-a-2.jpg", // Room Type A - 세탁기/냉장고 스택, 책상, TV
    "/images/lillihouse/room-type-a-3.jpg", // Room Type A - 침대와 창문이 보이는 내부
  ],
  B지점: [
    "/images/lillihouse/room-type-b/room-type-b-1.jpg", // Room Type B 이미지 1
    "/images/lillihouse/room-type-b/room-type-b-2.jpg", // Room Type B 이미지 2
    "/images/lillihouse/room-type-b/room-type-b-3.jpg", // Room Type B 이미지 3
  ],
};

export default function LocationSelector() {
  const [selectedLocation, setSelectedLocation] = useState<string | null>(null);

  const handleLocationClick = (location: string) => {
    setSelectedLocation(location);
  };

  const handleCloseModal = () => {
    setSelectedLocation(null);
  };

  return (
    <section id="location-selector" className="py-32 px-4 bg-warm-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-1 bg-sky-100 rounded-full mb-4">
            <span className="text-sm font-semibold text-sky-600">지점 안내</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-800 tracking-tight">
            지점 선택
          </h2>
          <p className="text-lg text-gray-600">
            편리한 위치의 두 지점 중 선택하세요
          </p>
        </div>
        <div className="flex flex-col md:flex-row gap-12 justify-center items-stretch">
          {/* A지점 카드 */}
          <button
            onClick={() => handleLocationClick("A지점")}
            className="group relative w-full md:w-96 bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border-2 border-transparent hover:border-sky-300 animate-fade-in"
          >
            <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-sky-300 to-sky-400 rounded-bl-full opacity-90"></div>
            <div className="relative z-10 p-8 h-full flex flex-col">
              <div className="mb-6">
                <div className="inline-block px-4 py-2 bg-sky-100 rounded-full mb-4">
                  <span className="text-sm font-bold text-sky-600">A지점</span>
                </div>
                <h3 className="text-3xl font-bold mb-2 text-gray-800 tracking-tight">Room Type A</h3>
                <p className="text-gray-600">4py · 깔끔한 원룸</p>
              </div>
              <div className="mt-auto pt-6 border-t border-gray-100">
                <div className="flex items-center justify-between">
                  <span className="text-gray-700 font-medium">갤러리 보기</span>
                  <div className="w-10 h-10 rounded-full bg-sky-300 flex items-center justify-center group-hover:bg-sky-400 transition-colors">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </button>

          {/* B지점 카드 */}
          <button
            onClick={() => handleLocationClick("B지점")}
            className="group relative w-full md:w-96 bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border-2 border-transparent hover:border-yellow-300 animate-fade-in"
          >
            <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-yellow-300 to-yellow-400 rounded-bl-full opacity-90"></div>
            <div className="relative z-10 p-8 h-full flex flex-col">
              <div className="mb-6">
                <div className="inline-block px-4 py-2 bg-yellow-100 rounded-full mb-4">
                  <span className="text-sm font-bold text-yellow-600">B지점</span>
                </div>
                <h3 className="text-3xl font-bold mb-2 text-gray-800 tracking-tight">Room Type B</h3>
                <p className="text-gray-600">5py · 넓은 원룸</p>
              </div>
              <div className="mt-auto pt-6 border-t border-gray-100">
                <div className="flex items-center justify-between">
                  <span className="text-gray-700 font-medium">갤러리 보기</span>
                  <div className="w-10 h-10 rounded-full bg-yellow-400 flex items-center justify-center group-hover:bg-yellow-500 transition-colors">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </button>
        </div>
      </div>

      {selectedLocation && (
        <GalleryModal
          location={selectedLocation}
          images={locationImages[selectedLocation]}
          onClose={handleCloseModal}
        />
      )}
    </section>
  );
}
