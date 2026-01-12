-- Supabase에서 테이블 확인 및 생성 SQL
-- Supabase 대시보드의 SQL Editor에서 실행하세요

-- 1. 테이블이 존재하는지 확인
SELECT EXISTS (
   SELECT FROM information_schema.tables 
   WHERE table_schema = 'public' 
   AND table_name = 'inquiries'
);

-- 2. 테이블이 없다면 생성 (기존 테이블이 있으면 에러 발생)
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

-- 3. message 컬럼이 없다면 추가
ALTER TABLE inquiries ADD COLUMN IF NOT EXISTS message TEXT;

-- 4. 테이블 구조 확인
SELECT column_name, data_type, is_nullable
FROM information_schema.columns
WHERE table_name = 'inquiries'
ORDER BY ordinal_position;

-- 5. RLS 정책 확인 및 설정
ALTER TABLE inquiries ENABLE ROW LEVEL SECURITY;

-- 기존 정책 삭제 (있다면)
DROP POLICY IF EXISTS "Anyone can view inquiry list" ON inquiries;
DROP POLICY IF EXISTS "Anyone can insert inquiries" ON inquiries;

-- 정책 재생성
CREATE POLICY "Anyone can view inquiry list"
  ON inquiries FOR SELECT
  USING (true);

CREATE POLICY "Anyone can insert inquiries"
  ON inquiries FOR INSERT
  WITH CHECK (true);
