-- 바이브 AI 교육 신청 - sinchung 테이블 생성 스크립트
-- Supabase 프로젝트의 SQL Editor에서 이 스크립트를 "한 번" 실행하면
-- 신청 데이터를 저장할 테이블과 컬럼이 자동으로 만들어집니다.
-- (보안상 웹앱은 익명 키로 DDL을 실행할 수 없어, 테이블 생성은 이 스크립트로 미리 해두어야 합니다.)

create extension if not exists "pgcrypto";

create table if not exists public.sinchung (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  department text,
  course text not null check (course in ('입문반', '실전반', '심화반')),
  message text,
  created_at timestamptz not null default now()
);

create index if not exists sinchung_created_at_idx
  on public.sinchung (created_at desc);

-- Row Level Security 활성화
alter table public.sinchung enable row level security;

-- 신청 페이지: 누구나(익명 포함) 신청서를 등록(insert)할 수 있도록 허용
drop policy if exists "sinchung_insert_anon" on public.sinchung;
create policy "sinchung_insert_anon"
  on public.sinchung
  for insert
  to anon
  with check (true);

-- 관리자 페이지: 목록 조회(select)를 허용
-- 주의: 별도 로그인 기능이 없으므로 anon 키를 아는 사람은 누구나 /admin에서 신청 내역을 볼 수 있습니다.
-- 운영 환경에서는 Supabase Auth를 붙여 select 정책을 관리자 role로 제한하는 것을 권장합니다.
drop policy if exists "sinchung_select_anon" on public.sinchung;
create policy "sinchung_select_anon"
  on public.sinchung
  for select
  to anon
  using (true);
