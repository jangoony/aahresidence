import { createClient } from '@supabase/supabase-js';

// .env.local 파일에서 환경 변수 가져오기
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

// 환경 변수 확인
if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error(
    'Supabase 환경 변수가 설정되지 않았습니다.\n' +
    '.env.local 파일에 NEXT_PUBLIC_SUPABASE_URL과 NEXT_PUBLIC_SUPABASE_ANON_KEY를 추가해주세요.'
  );
}

// Supabase 클라이언트 생성 및 export
// 스키마 캐시 문제 해결을 위한 설정
export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  db: {
    schema: 'public',
  },
  auth: {
    persistSession: false,
    autoRefreshToken: false,
  },
  global: {
    // 스키마 캐시 문제 해결을 위해 헤더 추가
    headers: {
      'x-client-info': 'supabase-js-web',
    },
  },
  // PostgREST 클라이언트 옵션
  realtime: {
    params: {
      eventsPerSecond: 10,
    },
  },
});
