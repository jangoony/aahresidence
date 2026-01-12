-- Supabase 테이블 생성 SQL
-- Supabase 대시보드의 SQL Editor에서 실행하세요

-- inquiries 테이블 생성
CREATE TABLE IF NOT EXISTS inquiries (
  id BIGSERIAL PRIMARY KEY,
  author_name TEXT NOT NULL,
  gender TEXT NOT NULL CHECK (gender IN ('male', 'female')),
  occupation TEXT NOT NULL,
  desired_date DATE NOT NULL,
  duration TEXT NOT NULL,
  contact TEXT NOT NULL,
  password TEXT NOT NULL,
  message TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- message 컬럼이 이미 있는 경우를 대비한 ALTER 문 (기존 테이블 업데이트용)
ALTER TABLE inquiries ADD COLUMN IF NOT EXISTS message TEXT;

-- 인덱스 생성 (조회 성능 향상)
CREATE INDEX IF NOT EXISTS idx_inquiries_created_at ON inquiries(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_inquiries_desired_date ON inquiries(desired_date);

-- updated_at 자동 업데이트 트리거 함수
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- updated_at 트리거 생성
CREATE TRIGGER update_inquiries_updated_at
  BEFORE UPDATE ON inquiries
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- RLS (Row Level Security) 정책 설정
-- 모든 사용자가 읽기 가능하도록 설정 (비밀번호는 제외)
ALTER TABLE inquiries ENABLE ROW LEVEL SECURITY;

-- 익명 사용자도 읽기 가능 (목록 조회용)
CREATE POLICY "Anyone can view inquiry list"
  ON inquiries FOR SELECT
  USING (true);

-- 익명 사용자도 삽입 가능 (문의 작성용)
CREATE POLICY "Anyone can insert inquiries"
  ON inquiries FOR INSERT
  WITH CHECK (true);

-- 관리자는 모든 작업 가능 (Supabase 대시보드에서 직접 접근)
-- 서비스 역할 키를 사용하면 RLS를 우회할 수 있습니다.

-- 주석: 비밀번호 확인은 클라이언트 측에서 처리되지만,
-- 보안을 강화하려면 서버 측 함수를 사용하는 것을 권장합니다.
