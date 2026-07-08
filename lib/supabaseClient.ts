import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

const isValidUrl = !!supabaseUrl && /^https?:\/\//.test(supabaseUrl);

if (!isValidUrl || !supabaseAnonKey) {
  console.warn(
    "Supabase 환경변수가 설정되지 않았습니다. .env.local 파일을 확인하세요."
  );
}

// 아직 .env.local에 실제 값을 채우지 않았어도 빌드/렌더링이 죽지 않도록
// 유효하지 않은 값이면 형식만 맞는 더미 URL로 대체한다. (실제 요청 시 Supabase가 에러를 반환)
export const supabase = createClient(
  isValidUrl ? (supabaseUrl as string) : "https://placeholder.supabase.co",
  supabaseAnonKey || "placeholder-anon-key"
);

export type Sinchung = {
  id: string;
  name: string;
  email: string;
  department: string | null;
  course: "입문반" | "실전반" | "심화반";
  message: string | null;
  created_at: string;
};
