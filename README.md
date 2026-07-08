# 바이브 AI 교육 신청

Next.js + Supabase로 만든 교육 신청 접수 웹앱입니다.

## 기능

- **신청 페이지 (`/`)**: 이름, 이메일(필수) / 소속 부서 / 신청 과정(입문반·실전반·심화반) / 하고 싶은 말을 입력해 신청서를 제출합니다.
- **관리자 페이지 (`/admin`)**: `sinchung` 테이블의 신청 내역을 최신순으로 보여주고, 상단에 총 신청 인원을 표시합니다.

## 기술 스택

- [Next.js](https://nextjs.org) (App Router, TypeScript)
- [Supabase](https://supabase.com) (Postgres + `@supabase/supabase-js`)
- Tailwind CSS

## 시작하기

### 1. 의존성 설치

```bash
npm install
```

### 2. Supabase 프로젝트 연결

`.env.local` 파일에 본인의 Supabase 프로젝트 값을 채워주세요.

```
NEXT_PUBLIC_SUPABASE_URL=https://xxxxxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=xxxxxxxx
```

값은 Supabase 대시보드 → Project Settings → API 에서 확인할 수 있습니다.

### 3. 데이터베이스 테이블 생성

브라우저에서 쓰는 익명 키(anon key)는 보안상 테이블을 직접 만들 수 없습니다. Supabase 대시보드의 **SQL Editor**에서 [`supabase/schema.sql`](supabase/schema.sql) 내용을 붙여넣고 한 번만 실행해주세요. `sinchung` 테이블, 컬럼, RLS 정책이 함께 생성됩니다.

### 4. 개발 서버 실행

```bash
npm run dev
```

- 신청 페이지: http://localhost:3000
- 관리자 페이지: http://localhost:3000/admin

## 폴더 구조

```
app/
  page.tsx           # 신청 페이지
  admin/page.tsx      # 관리자 페이지
  layout.tsx
  globals.css
lib/
  supabaseClient.ts   # Supabase 클라이언트 초기화
supabase/
  schema.sql          # sinchung 테이블 생성 스크립트
```

## 참고

- `/admin`은 별도 로그인 기능이 없어 URL만 알면 누구나 접근할 수 있습니다. 운영 환경에서는 Supabase Auth 등으로 접근을 제한하는 것을 권장합니다.
