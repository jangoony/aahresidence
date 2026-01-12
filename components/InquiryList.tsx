"use client";

import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";
import PasswordModal from "./PasswordModal";

interface Inquiry {
  id: number;
  author_name: string;
  gender: string;
  job: string; // 테이블 컬럼명: job
  expected_date: string; // 테이블 컬럼명: expected_date
  period: string; // 테이블 컬럼명: period
  contact: string;
  created_at: string;
}

interface InquiryListProps {
  refreshKey?: number;
}

export default function InquiryList({ refreshKey = 0 }: InquiryListProps) {
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedInquiry, setSelectedInquiry] = useState<Inquiry | null>(null);
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [isSupabaseConfigured, setIsSupabaseConfigured] = useState(false);

  useEffect(() => {
    // 클라이언트 사이드에서 환경 변수 확인
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    const configured =
      !!supabaseUrl &&
      !!supabaseKey &&
      supabaseUrl !== "your_supabase_project_url" &&
      supabaseKey !== "your_supabase_anon_key";
    setIsSupabaseConfigured(configured);
    
    if (configured) {
      fetchInquiries();
    } else {
      setLoading(false);
    }
  }, []);

  // refreshKey가 변경되면 목록 새로고침
  useEffect(() => {
    if (refreshKey > 0 && isSupabaseConfigured) {
      fetchInquiries();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [refreshKey, isSupabaseConfigured]);

  const fetchInquiries = async () => {
    // 환경 변수 재확인 (이중 체크)
    if (!isSupabaseConfigured) {
      setLoading(false);
      return;
    }

    try {
      const { data, error } = await supabase
        .from("inquiry_posts")
        .select("id, author_name, gender, job, expected_date, period, contact, created_at")
        .order("created_at", { ascending: false });

      if (error) {
        // Supabase가 설정되지 않은 경우 에러를 무시
        const errorMessage = error.message || '';
        if (
          errorMessage.includes('not configured') || 
          errorMessage.includes('Supabase not configured')
        ) {
          setLoading(false);
          return;
        }
        throw error;
      }

      setInquiries(data || []);
    } catch (error: any) {
      // 네트워크 에러나 설정 관련 에러는 조용히 처리
      const errorMessage = error?.message || '';
      if (
        errorMessage.includes('not configured') || 
        errorMessage.includes('Supabase not configured') ||
        errorMessage.includes('Failed to fetch') ||
        errorMessage.includes('ERR_NAME_NOT_RESOLVED')
      ) {
        setLoading(false);
        return;
      }
      // 다른 에러는 콘솔에 표시하지 않음 (이미 UI에서 처리됨)
    } finally {
      setLoading(false);
    }
  };

  const handleInquiryClick = (inquiry: Inquiry) => {
    setSelectedInquiry(inquiry);
    setShowPasswordModal(true);
  };

  const handlePasswordVerified = async (password: string) => {
    if (!selectedInquiry) return false;

    try {
      // 비밀번호 확인을 위해 전체 데이터 조회
      const { data, error } = await supabase
        .from("inquiry_posts")
        .select("*")
        .eq("id", selectedInquiry.id)
        .single();

      if (error) throw error;

      if (data && data.password === password) {
        // 비밀번호가 맞으면 상세 정보 표시
        let detailMessage = 
          `작성자: ${data.author_name}\n` +
          `성별: ${data.gender === "male" ? "남성" : "여성"}\n` +
          `하는 일: ${data.job}\n` +
          `입실 희망일: ${data.expected_date}\n` +
          `거주 예정 기간: ${data.period}\n` +
          `연락처: ${data.contact}\n`;
        
        if (data.message) {
          detailMessage += `\n문의 내용:\n${data.message}\n`;
        }
        
        detailMessage += `\n작성일: ${new Date(data.created_at).toLocaleString("ko-KR")}`;
        
        alert(detailMessage);
        setShowPasswordModal(false);
        setSelectedInquiry(null);
        return true;
      } else {
        return false;
      }
    } catch (error: any) {
      console.error("Error verifying password:", error);
      return false;
    }
  };

  // 환경 변수가 없을 때 안내 메시지 표시
  if (!isSupabaseConfigured) {
    return (
      <div className="bg-white rounded-3xl shadow-lg p-10 border-2 border-gray-100 hover:shadow-xl transition-shadow animate-fade-in">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 rounded-full bg-sky-300 flex items-center justify-center">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <h3 className="text-2xl font-bold text-gray-800">입실문의 목록</h3>
        </div>
        <div className="text-center py-12">
          <div className="bg-yellow-50 border-2 border-yellow-300 rounded-lg p-6 max-w-md mx-auto">
            <p className="text-yellow-800 font-semibold mb-2">
              ⚠️ Supabase 설정 필요
            </p>
            <p className="text-sm text-yellow-700 mb-4">
              입실문의 기능을 사용하려면 Supabase 환경 변수를 설정해주세요.
            </p>
            <p className="text-xs text-yellow-600">
              .env.local 파일에 NEXT_PUBLIC_SUPABASE_URL과 NEXT_PUBLIC_SUPABASE_ANON_KEY를 추가하세요.
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="bg-white rounded-3xl shadow-lg p-10 border-2 border-gray-100 hover:shadow-xl transition-shadow animate-fade-in">
        <div className="text-center text-gray-600">로딩 중...</div>
      </div>
    );
  }

  return (
    <>
      <div className="bg-white rounded-3xl shadow-lg p-10 border-2 border-gray-100 hover:shadow-xl transition-shadow animate-fade-in">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 rounded-full bg-sky-300 flex items-center justify-center">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <h3 className="text-2xl font-bold text-gray-800">입실문의 목록</h3>
        </div>
        {inquiries.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            등록된 문의가 없습니다.
          </div>
        ) : (
          <div className="space-y-4">
            {inquiries.map((inquiry) => (
              <div
                key={inquiry.id}
                onClick={() => handleInquiryClick(inquiry)}
                className="p-6 border-2 border-gray-200 rounded-2xl hover:border-sky-300 hover:shadow-lg transition-all cursor-pointer bg-white hover:bg-sky-50/50"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <span className="font-semibold text-gray-800">
                        {inquiry.author_name}
                      </span>
                      <span className="text-sm text-gray-500">
                        {inquiry.gender === "male" ? "남성" : "여성"}
                      </span>
                      <span className="text-sm text-gray-500">
                        {inquiry.job}
                      </span>
                    </div>
                    <div className="text-sm text-gray-600">
                      입실 희망일: {inquiry.expected_date} | 거주 기간: {inquiry.period}
                    </div>
                  </div>
                  <div className="text-xs text-gray-400">
                    {new Date(inquiry.created_at).toLocaleDateString("ko-KR")}
                  </div>
                </div>
                    <div className="mt-2 text-xs text-sky-600 font-medium">
                  🔒 비밀글 - 클릭하여 비밀번호를 입력하세요
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {showPasswordModal && selectedInquiry && (
        <PasswordModal
          inquiryId={selectedInquiry.id}
          onVerify={handlePasswordVerified}
          onClose={() => {
            setShowPasswordModal(false);
            setSelectedInquiry(null);
          }}
        />
      )}
    </>
  );
}
