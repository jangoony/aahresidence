"use client";

import { useState } from "react";
import InquiryForm from "./InquiryForm";
import InquiryList from "./InquiryList";

export default function InquirySection() {
  const [refreshKey, setRefreshKey] = useState(0);

  const handleFormSuccess = () => {
    // 폼 제출 성공 시 목록 새로고침
    setRefreshKey((prev) => prev + 1);
  };

  return (
    <section id="inquiry" className="py-32 px-4 bg-warm-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-1 bg-yellow-100 rounded-full mb-4">
            <span className="text-sm font-semibold text-yellow-600">입실문의</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-800 tracking-tight">
            입실문의
          </h2>
          <p className="text-lg text-gray-600">
            입실을 원하시는 분은 아래 양식을 작성해주세요
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-10">
          <InquiryForm onSuccess={handleFormSuccess} />
          <InquiryList refreshKey={refreshKey} />
        </div>
      </div>
    </section>
  );
}
