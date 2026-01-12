"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";

interface InquiryData {
  gender: string;
  occupation: string;
  desiredDate: string;
  duration: string;
  contact: string;
  password: string;
  authorName: string;
  message: string;
}

interface InquiryFormProps {
  onSuccess?: () => void;
}

export default function InquiryForm({ onSuccess }: InquiryFormProps) {
  const [formData, setFormData] = useState<InquiryData>({
    gender: "",
    occupation: "",
    desiredDate: "",
    duration: "",
    contact: "",
    password: "",
    authorName: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitMessage(null);

    try {
      // Supabase 테이블 구조에 정확히 맞춰 데이터 준비
      // 테이블 컬럼명: author_name, gender, job, expected_date, period, contact, password
      const insertData = {
        author_name: formData.authorName.trim(), // 필수: 작성자 이름
        gender: formData.gender, // 필수: 성별 (male/female)
        job: formData.occupation.trim(), // 필수: 하는 일 (테이블 컬럼명: job)
        expected_date: formData.desiredDate, // 필수: 입실 희망일 (테이블 컬럼명: expected_date)
        period: formData.duration, // 필수: 거주 예정 기간 (테이블 컬럼명: period)
        contact: formData.contact.trim(), // 필수: 연락처
        password: formData.password, // 필수: 비밀번호
      };
      
      // 데이터 유효성 검사
      if (!insertData.author_name) {
        throw new Error("작성자 이름을 입력해주세요.");
      }
      if (!insertData.gender) {
        throw new Error("성별을 선택해주세요.");
      }
      if (!insertData.job) {
        throw new Error("하는 일을 입력해주세요.");
      }
      if (!insertData.expected_date) {
        throw new Error("입실 희망일을 선택해주세요.");
      }
      if (!insertData.period) {
        throw new Error("거주 예정 기간을 선택해주세요.");
      }
      if (!insertData.contact) {
        throw new Error("연락처를 입력해주세요.");
      }
      if (!insertData.password) {
        throw new Error("비밀번호를 입력해주세요.");
      }
      
      // 디버깅: 전송할 데이터 확인
      console.log("전송할 데이터:", insertData);
      
      // Supabase에 데이터 저장
      const { data, error } = await supabase
        .from("inquiry_posts")
        .insert([insertData])
        .select();

      if (error) {
        throw error;
      }

      setSubmitMessage({
        type: "success",
        message: "입실문의가 성공적으로 등록되었습니다.",
      });

      // 목록 새로고침 콜백 호출
      if (onSuccess) {
        onSuccess();
      }

      // 폼 초기화
      setFormData({
        gender: "",
        occupation: "",
        desiredDate: "",
        duration: "",
        contact: "",
        password: "",
        authorName: "",
        message: "",
      });

      // 3초 후 메시지 제거
      setTimeout(() => {
        setSubmitMessage(null);
      }, 3000);
    } catch (error: any) {
      console.error("Error submitting inquiry:", error);
      console.error("Error details:", {
        message: error.message,
        details: error.details,
        hint: error.hint,
        code: error.code,
      });
      
      // 더 자세한 에러 메시지 표시
      let errorMessage = "문의 등록 중 오류가 발생했습니다.";
      
      if (error.message) {
        if (error.message.includes("author_name") || error.message.includes("schema cache") || error.message.includes("column")) {
          errorMessage = `데이터베이스 오류: ${error.message}\n\n해결 방법:\n1. 개발 서버를 재시작하세요 (Ctrl+C 후 npm run dev)\n2. 브라우저를 새로고침하세요 (Ctrl+F5)\n3. Supabase 대시보드에서 테이블이 생성되었는지 확인하세요.`;
        } else if (error.message.includes("permission") || error.message.includes("policy") || error.message.includes("RLS")) {
          errorMessage = "데이터베이스 권한 설정이 필요합니다. RLS 정책을 확인해주세요.";
        } else if (error.message.includes("JWT") || error.message.includes("token")) {
          errorMessage = "Supabase 인증 오류입니다. .env.local 파일의 키를 확인해주세요.";
        } else {
          errorMessage = `${error.message}${error.details ? `\n\n상세: ${error.details}` : ''}${error.hint ? `\n\n힌트: ${error.hint}` : ''}`;
        }
      }
      
      setSubmitMessage({
        type: "error",
        message: errorMessage,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-white rounded-3xl shadow-lg p-10 border-2 border-gray-100 hover:shadow-xl transition-shadow animate-fade-in">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-10 h-10 rounded-full bg-yellow-400 flex items-center justify-center">
          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
          </svg>
        </div>
        <h3 className="text-2xl font-bold text-gray-800">입실문의 작성</h3>
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* 작성자 이름 */}
        <div>
          <label htmlFor="authorName" className="block text-sm font-semibold text-gray-700 mb-2">
            작성자 이름 <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="authorName"
            name="authorName"
            value={formData.authorName}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-2xl focus:ring-2 focus:ring-sky-300 focus:border-sky-300 transition-all bg-white"
            placeholder="이름을 입력해주세요"
          />
        </div>

        {/* 성별 */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            성별 <span className="text-red-500">*</span>
          </label>
          <div className="flex gap-6">
            <label className="flex items-center">
              <input
                type="radio"
                name="gender"
                value="male"
                checked={formData.gender === "male"}
                onChange={handleChange}
                required
                    className="mr-2 w-4 h-4 text-sky-400"
              />
              <span className="text-gray-700">남성</span>
            </label>
            <label className="flex items-center">
              <input
                type="radio"
                name="gender"
                value="female"
                checked={formData.gender === "female"}
                onChange={handleChange}
                required
                    className="mr-2 w-4 h-4 text-sky-400"
              />
              <span className="text-gray-700">여성</span>
            </label>
          </div>
        </div>

        {/* 하는 일 */}
        <div>
          <label htmlFor="occupation" className="block text-sm font-semibold text-gray-700 mb-2">
            하는 일 <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="occupation"
            name="occupation"
            value={formData.occupation}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-2xl focus:ring-2 focus:ring-sky-300 focus:border-sky-300 transition-all bg-white"
            placeholder="예: 대학생, 직장인, 수험생 등"
          />
        </div>

        {/* 입실 희망일 */}
        <div>
          <label htmlFor="desiredDate" className="block text-sm font-semibold text-gray-700 mb-2">
            입실 희망일 <span className="text-red-500">*</span>
          </label>
          <input
            type="date"
            id="desiredDate"
            name="desiredDate"
            value={formData.desiredDate}
            onChange={handleChange}
            required
            min={new Date().toISOString().split("T")[0]}
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-2xl focus:ring-2 focus:ring-sky-300 focus:border-sky-300 transition-all bg-white"
          />
        </div>

        {/* 거주 예정 기간 */}
        <div>
          <label htmlFor="duration" className="block text-sm font-semibold text-gray-700 mb-2">
            거주 예정 기간 <span className="text-red-500">*</span>
          </label>
          <select
            id="duration"
            name="duration"
            value={formData.duration}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-2xl focus:ring-2 focus:ring-sky-300 focus:border-sky-300 transition-all bg-white"
          >
            <option value="">선택해주세요</option>
            <option value="1달 미만">1달 미만</option>
            <option value="1개월">1개월</option>
            <option value="3개월">3개월</option>
            <option value="6개월">6개월</option>
            <option value="1년">1년</option>
            <option value="1년 이상">1년 이상</option>
          </select>
        </div>

        {/* 연락처 */}
        <div>
          <label htmlFor="contact" className="block text-sm font-semibold text-gray-700 mb-2">
            연락처 <span className="text-red-500">*</span>
          </label>
          <input
            type="tel"
            id="contact"
            name="contact"
            value={formData.contact}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-2xl focus:ring-2 focus:ring-sky-300 focus:border-sky-300 transition-all bg-white"
            placeholder="010-1234-5678"
          />
        </div>

        {/* 비밀번호 */}
        <div>
          <label htmlFor="password" className="block text-sm font-semibold text-gray-700 mb-2">
            비밀번호 <span className="text-red-500">*</span>
          </label>
          <input
            type="password"
            id="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
            minLength={4}
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-2xl focus:ring-2 focus:ring-sky-300 focus:border-sky-300 transition-all bg-white"
            placeholder="게시글 확인용 비밀번호 (4자 이상)"
          />
          <p className="mt-1 text-xs text-gray-500">
            게시글을 확인할 때 필요한 비밀번호입니다.
          </p>
        </div>

        {/* 문의 내용 */}
        <div>
          <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">
            문의 내용
          </label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            rows={5}
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-2xl focus:ring-2 focus:ring-sky-300 focus:border-sky-300 transition-all resize-none bg-white"
            placeholder="하고 싶은 말이나 추가 문의사항을 입력해주세요"
          />
          <p className="mt-1 text-xs text-gray-500">
            선택 사항입니다. 추가로 전달하고 싶은 내용이 있으시면 작성해주세요.
          </p>
        </div>

        {/* 제출 메시지 */}
        {submitMessage && (
          <div
            className={`p-4 rounded-lg ${
              submitMessage.type === "success"
                ? "bg-green-50 text-green-800 border border-green-200"
                : "bg-red-50 text-red-800 border border-red-200"
            }`}
          >
            {submitMessage.message}
          </div>
        )}

        {/* 제출 버튼 */}
        <button
          type="submit"
          disabled={isSubmitting}
            className="w-full bg-gradient-to-r from-sky-300 to-sky-400 text-white py-4 rounded-2xl font-semibold hover:from-sky-400 hover:to-sky-500 transition-all shadow-lg hover:shadow-xl disabled:bg-gray-400 disabled:cursor-not-allowed"
        >
          {isSubmitting ? "등록 중..." : "문의 등록하기"}
        </button>
      </form>
    </div>
  );
}
