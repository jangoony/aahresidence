"use client";

import { useState } from "react";

interface Location {
  name: string;
  address: string;
  lat: number;
  lng: number;
}

const locations: Location[] = [
  {
    name: "A지점",
    address: "서울시 강남구 테헤란로 123",
    lat: 37.5665,
    lng: 126.9780,
  },
  {
    name: "B지점",
    address: "서울시 서초구 서초대로 456",
    lat: 37.4837,
    lng: 127.0324,
  },
];

export default function LocationMap() {
  const [selectedLocation, setSelectedLocation] = useState<Location>(locations[0]);

  return (
    <section id="location" className="py-32 px-4 bg-warm-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-1 bg-sky-100 rounded-full mb-4">
            <span className="text-sm font-semibold text-sky-600">오시는 길</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-800 tracking-tight">
            오시는 길
          </h2>
          <p className="text-lg text-gray-600">
            편리한 교통 접근성을 자랑합니다
          </p>
        </div>

        {/* 지점 선택 버튼 */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {locations.map((location) => (
            <button
              key={location.name}
              onClick={() => setSelectedLocation(location)}
              className={`px-8 py-4 rounded-2xl font-semibold transition-all duration-300 ${
                selectedLocation.name === location.name
                  ? "bg-sky-300 text-white shadow-lg scale-105"
                  : "bg-white text-gray-700 hover:bg-sky-50 shadow-md border-2 border-gray-100 hover:border-sky-200"
              }`}
            >
              {location.name}
            </button>
          ))}
        </div>

        {/* 지도 컨테이너 */}
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border-2 border-gray-100">
          <div className="grid md:grid-cols-2 gap-0">
            {/* 지도 영역 */}
            <div className="h-96 md:h-[500px] relative bg-gradient-to-br from-sky-50 to-yellow-50">
              {/* 네이버 지도 Placeholder */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center p-8">
                    <div className="mb-6">
                      <div className="w-24 h-24 mx-auto bg-white rounded-full shadow-lg flex items-center justify-center">
                        <svg
                          className="w-12 h-12 text-sky-400"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                          />
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                          />
                        </svg>
                      </div>
                    </div>
                    <p className="text-lg font-bold text-gray-800 mb-2">
                      지도 API 연동 준비 중
                    </p>
                    <p className="text-sm text-gray-600">
                      아래 안내에 따라 네이버 지도 API를 설정해주세요.
                    </p>
                  </div>
                </div>
              {/* 실제 네이버 지도가 들어갈 영역 */}
              <div id="naver-map" className="absolute inset-0 hidden">
                {/* 네이버 지도 API가 여기에 렌더링됩니다 */}
              </div>
            </div>

            {/* 정보 영역 */}
            <div className="p-10 bg-gradient-to-br from-white to-warm-50 flex flex-col justify-center">
              <div className="mb-6">
                <div className="inline-block px-4 py-2 bg-sky-100 rounded-full mb-4">
                  <span className="text-sm font-bold text-sky-600">{selectedLocation.name}</span>
                </div>
                <h3 className="text-3xl font-bold mb-6 text-gray-800">
                  {selectedLocation.name}
                </h3>
              </div>
              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-sky-300 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800 mb-1">주소</p>
                    <p className="text-gray-600">{selectedLocation.address}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-yellow-400 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800 mb-1">교통편</p>
                    <ul className="space-y-1 text-gray-600">
                      <li>• 신촌역 (2호선) 도보 5분</li>
                      <li>• 버스 정류장 바로 앞</li>
                    </ul>
                  </div>
                </div>
              </div>
              <a
                href={`https://map.naver.com/v5/search/${selectedLocation.address}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-sky-300 text-white px-8 py-4 rounded-2xl font-semibold hover:bg-sky-400 transition-all shadow-lg hover:shadow-xl"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
                네이버 지도로 보기
              </a>
            </div>
          </div>
        </div>

        {/* 네이버 지도 API 설정 안내 */}
        <div className="mt-16 bg-white border-2 border-gray-100 rounded-3xl p-10 shadow-lg">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-full bg-yellow-400 flex items-center justify-center">
              <span className="text-xl">📍</span>
            </div>
            <h3 className="text-2xl font-bold text-gray-800">
              네이버 지도 API 설정 방법
            </h3>
          </div>
          <ol className="list-decimal list-inside space-y-4 text-gray-700 leading-relaxed">
            <li>
              <a
                href="https://www.ncloud.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sky-600 underline hover:text-sky-700 font-semibold"
              >
                네이버 클라우드 플랫폼
              </a>
              에서 회원가입 및 로그인
            </li>
            <li>
              콘솔 → Services → AI·NAVER API → Application 등록에서 애플리케이션 생성
            </li>
            <li>
              Client ID와 Client Secret 발급받기
            </li>
            <li>
              <code className="bg-sky-50 px-3 py-1.5 rounded-lg text-sm font-mono text-sky-700 border border-sky-200">.env.local</code> 파일에 다음 추가:
              <pre className="bg-sky-50 border border-sky-200 p-4 rounded-xl mt-3 text-xs overflow-x-auto text-gray-800">
{`NEXT_PUBLIC_NAVER_MAP_CLIENT_ID=your_client_id
NEXT_PUBLIC_NAVER_MAP_CLIENT_SECRET=your_client_secret`}
              </pre>
            </li>
            <li>
              <code className="bg-sky-50 px-3 py-1.5 rounded-lg text-sm font-mono text-sky-700 border border-sky-200">components/LocationMap.tsx</code> 파일의 주석 처리된 부분을 활성화하고 실제 좌표로 수정
            </li>
            <li>
              <a
                href="https://www.npmjs.com/package/react-naver-maps"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sky-600 underline hover:text-sky-700 font-semibold"
              >
                react-naver-maps
              </a>
              패키지 설치: <code className="bg-sky-50 px-3 py-1.5 rounded-lg text-sm font-mono text-sky-700 border border-sky-200">npm install react-naver-maps</code>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}
