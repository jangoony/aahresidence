# Supabase 스키마 캐시 오류 해결 가이드

## 오류 메시지
```
Could not find the 'author_name' column of 'inquiries' in the schema cache
```

## 해결 방법

### 1. Supabase 대시보드에서 프로젝트 재시작 (가장 확실한 방법)

1. [Supabase 대시보드](https://supabase.com/dashboard) 접속
2. 프로젝트 선택
3. **Settings** → **General** 메뉴로 이동
4. 페이지 하단의 **"Restart project"** 버튼 클릭
5. 재시작 완료까지 1-2분 대기
6. 브라우저 새로고침 후 다시 시도

### 2. SQL Editor에서 스키마 캐시 새로고침

Supabase 대시보드 → **SQL Editor**에서 다음 실행:

```sql
NOTIFY pgrst, 'reload schema';
```

### 3. 개발 서버 재시작

터미널에서:
```bash
# 서버 중지
Ctrl + C

# 재시작
npm run dev
```

### 4. 브라우저 캐시 삭제

- **Windows/Linux**: `Ctrl + Shift + R`
- **Mac**: `Cmd + Shift + R`
- 또는 개발자 도구(F12) → Network 탭 → "Disable cache" 체크

### 5. .env.local 파일 확인

`.env.local` 파일이 올바른 형식인지 확인:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

**중요**: 환경 변수를 변경한 후에는 반드시 개발 서버를 재시작해야 합니다.

### 6. 테이블이 올바르게 생성되었는지 확인

Supabase 대시보드 → **Table Editor**에서 `inquiries` 테이블이 존재하는지 확인하고, 다음 컬럼들이 있는지 확인:

- `id` (bigint, primary key)
- `author_name` (text)
- `gender` (text)
- `occupation` (text)
- `desired_date` (date)
- `duration` (text)
- `contact` (text)
- `password` (text)
- `message` (text, nullable)
- `created_at` (timestamptz)
- `updated_at` (timestamptz)

### 7. RLS 정책 확인

Supabase 대시보드 → **Authentication** → **Policies**에서 `inquiries` 테이블에 다음 정책이 있는지 확인:

- **SELECT 정책**: 모든 사용자 읽기 가능
- **INSERT 정책**: 모든 사용자 쓰기 가능

## 여전히 해결되지 않는다면

1. Supabase 프로젝트를 완전히 재시작
2. 테이블을 삭제하고 `supabase-setup.sql` 파일을 다시 실행
3. Supabase 지원팀에 문의
