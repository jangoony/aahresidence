"use client";

interface FacilityCard {
  title: string;
  description: string;
  image: string;
  category: "공용시설" | "주변환경";
}

const facilities: FacilityCard[] = [
  {
    title: "공용 주방",
    description: "깨끗하고 넓은 공용 주방에서 편리하게 요리를 할 수 있습니다.",
    image: "/images/lillihouse/공용주방/kitchen.jpg", // 모던하고 깔끔한 공용 주방
    category: "공용시설",
  },
  {
    title: "세탁실",
    description: "24시간 이용 가능한 세탁실과 건조기 시설을 갖추고 있습니다.",
    image: "/images/lillihouse/세탁실/laundry.jpg", // 모던하고 깔끔한 세탁실
    category: "공용시설",
  },
  {
    title: "라운지",
    description: "편안한 라운지에서 휴식하거나 공부할 수 있는 공간입니다.",
    image: "/images/lillihouse/라운지/lounge.jpg", // 모던하고 깔끔한 라운지
    category: "공용시설",
  },
  {
    title: "지하철역",
    description: "도보 5분 거리에 지하철역이 있어 교통이 매우 편리합니다.",
    image: "/images/lillihouse/지하철역/subway.jpg",
    category: "주변환경",
  },
  {
    title: "종합쇼핑몰",
    description: "건물 1층에 종합쇼핑몰이 있어 생활이 편리합니다.",
    image: "/images/lillihouse/종합쇼핑몰/shopping-mall.jpg",
    category: "주변환경",
  },
  {
    title: "카페 & 식당",
    description: "주변에 다양한 카페와 식당이 있어 외식이 편리합니다.",
    image: "/images/lillihouse/카페-식당/cafe-restaurant.jpg",
    category: "주변환경",
  },
];

export default function FacilitySection() {
  const publicFacilities = facilities.filter((f) => f.category === "공용시설");
  const nearbyFacilities = facilities.filter((f) => f.category === "주변환경");

  return (
    <section id="facilities" className="py-32 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* 공용시설 */}
        <div className="mb-32">
          <div className="text-center mb-16">
            <div className="inline-block px-4 py-1 bg-sky-100 rounded-full mb-4">
              <span className="text-sm font-semibold text-sky-600">공용시설</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-800 tracking-tight">
              공용시설
            </h2>
            <p className="text-lg text-gray-600">
              편리하고 쾌적한 공용시설을 제공합니다
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {publicFacilities.map((facility, index) => (
              <div
                key={index}
                className="bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 group border-2 border-transparent hover:border-sky-200 overflow-hidden animate-fade-in"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={facility.image}
                    alt={facility.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                    onError={(e) => {
                      // 이미지 로드 실패 시 Unsplash 대체 이미지 사용
                      const target = e.target as HTMLImageElement;
                      if (facility.title === "공용 주방") {
                        target.src = "https://images.unsplash.com/photo-1556911220-bff31c812dba?w=1200&q=80";
                      } else if (facility.title === "세탁실") {
                        target.src = "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=1200&q=80";
                      } else if (facility.title === "라운지") {
                        target.src = "https://images.unsplash.com/photo-1493663284031-b7e3aaa4b1c0?w=1200&q=80";
                      } else if (facility.title === "지하철역") {
                        target.src = "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=1200&q=80";
                      } else if (facility.title === "종합쇼핑몰") {
                        target.src = "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&q=80";
                      } else if (facility.title === "카페 & 식당") {
                        target.src = "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1200&q=80";
                      }
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <div className="absolute top-4 right-4 w-12 h-12 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <svg className="w-6 h-6 text-sky-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  </div>
                </div>
                <div className="p-8">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-2 h-2 rounded-full bg-sky-300"></div>
                    <h3 className="text-xl font-bold text-gray-800">
                      {facility.title}
                    </h3>
                  </div>
                  <p className="text-gray-600 leading-relaxed">
                    {facility.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 주변환경 */}
        <div>
          <div className="text-center mb-16">
            <div className="inline-block px-4 py-1 bg-yellow-100 rounded-full mb-4">
              <span className="text-sm font-semibold text-yellow-600">주변환경</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-800 tracking-tight">
              주변환경
            </h2>
            <p className="text-lg text-gray-600">
              생활하기 편리한 주변 환경을 자랑합니다
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {nearbyFacilities.map((facility, index) => (
              <div
                key={index}
                className="bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 group border-2 border-transparent hover:border-yellow-200 overflow-hidden animate-fade-in"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={facility.image}
                    alt={facility.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <div className="absolute top-4 right-4 w-12 h-12 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <svg className="w-6 h-6 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  </div>
                </div>
                <div className="p-8">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-2 h-2 rounded-full bg-yellow-400"></div>
                    <h3 className="text-xl font-bold text-gray-800">
                      {facility.title}
                    </h3>
                  </div>
                  <p className="text-gray-600 leading-relaxed">
                    {facility.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
