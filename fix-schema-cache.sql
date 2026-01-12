-- Supabase 스키마 캐시 문제 해결 SQL
-- Supabase 대시보드의 SQL Editor에서 실행하세요

-- 1. PostgREST 스키마 캐시 새로고침
NOTIFY pgrst, 'reload schema';

-- 2. 테이블 구조 확인
SELECT 
  table_name,
  column_name,
  data_type,
  is_nullable
FROM information_schema.columns
WHERE table_schema = 'public' 
  AND table_name = 'inquiries'
ORDER BY ordinal_position;

-- 3. 테이블이 제대로 생성되었는지 확인
SELECT COUNT(*) as row_count FROM inquiries;

-- 4. RLS 정책 확인
SELECT 
  schemaname,
  tablename,
  policyname,
  permissive,
  roles,
  cmd,
  qual
FROM pg_policies
WHERE tablename = 'inquiries';
