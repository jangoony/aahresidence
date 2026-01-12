"use client";

interface KakaoChatButtonProps {
  chatUrl?: string;
}

export default function KakaoChatButton({
  chatUrl = "https://open.kakao.com/o/sYourChatId", // 실제 카카오톡 오픈채팅방 링크로 변경 필요
}: KakaoChatButtonProps) {
  const handleClick = () => {
    window.open(chatUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <button
      onClick={handleClick}
      className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-[#FEE500] rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 flex items-center justify-center group"
      aria-label="카카오톡 상담"
    >
      {/* 카카오톡 아이콘 */}
      <svg
        className="w-8 h-8"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M12 3C6.477 3 2 6.477 2 11c0 2.442 1.523 4.605 3.855 6.01L5 21l4.143-1.01C10.97 20.687 12 20.345 12 20c5.523 0 10-3.477 10-8S17.523 3 12 3z"
          fill="#3C1E1E"
        />
        <path
          d="M8.5 9.5c-.552 0-1 .448-1 1s.448 1 1 1 1-.448 1-1-.448-1-1-1zm7 0c-.552 0-1 .448-1 1s.448 1 1 1 1-.448 1-1-.448-1-1-1z"
          fill="#FEE500"
        />
      </svg>

      {/* 호버 시 텍스트 */}
      <div className="absolute right-full mr-3 px-3 py-2 bg-gray-800 text-white text-sm rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
        카카오톡 상담하기
        <div className="absolute left-full top-1/2 transform -translate-y-1/2 border-4 border-transparent border-l-gray-800"></div>
      </div>

      {/* 펄스 애니메이션 */}
      <div className="absolute inset-0 bg-[#FEE500] rounded-full animate-ping opacity-20"></div>
    </button>
  );
}
