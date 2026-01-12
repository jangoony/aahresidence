"use client";

export default function HeroSection() {
  return (
    <section id="intro" className="relative w-full h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-sky-50 via-warm-50 to-yellow-50">
      {/* 배경 이미지 - Full-width with warm lighting overlay */}
      <div 
        className="absolute inset-0 w-full h-full bg-cover bg-center bg-no-repeat animate-fade-in"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1920&q=80')",
        }}
      >
        {/* 따뜻한 채광 느낌의 오버레이 */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/60 via-white/40 to-white/50"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-sky-300/20 via-transparent to-yellow-300/20"></div>
      </div>

      {/* 콘텐츠 */}
      <div className="relative z-10 text-center px-4">
        <div className="inline-block px-6 py-2 bg-sky-300/90 backdrop-blur-sm rounded-full mb-6 animate-fade-in">
          <span className="text-sm font-semibold text-white">신촌 대학가 원룸텔</span>
        </div>
        <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight text-gray-800 drop-shadow-sm animate-fade-in">
          AAH RESIDENCE
        </h1>
        <p className="text-xl md:text-2xl font-medium text-gray-700 mb-8 drop-shadow-sm animate-fade-in">
          밝고 활기찬 대학생 주거 공간
        </p>
        <div className="flex gap-4 justify-center animate-fade-in">
          <div className="px-4 py-2 bg-yellow-400 rounded-full shadow-lg">
            <span className="text-sm font-semibold text-gray-800">✨ 깔끔한 인테리어</span>
          </div>
          <div className="px-4 py-2 bg-sky-300 rounded-full shadow-lg">
            <span className="text-sm font-semibold text-white">🏠 편리한 위치</span>
          </div>
        </div>
      </div>

      {/* 스크롤 인디케이터 */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-10 h-10 rounded-full bg-white/80 backdrop-blur-sm shadow-lg flex items-center justify-center">
          <svg
            className="w-5 h-5 text-sky-400"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
          </svg>
        </div>
      </div>
    </section>
  );
}
