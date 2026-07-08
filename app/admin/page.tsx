import { supabase } from "@/lib/supabaseClient";
import type { Sinchung } from "@/lib/supabaseClient";

export const dynamic = "force-dynamic";

function formatDate(value: string) {
  return new Date(value).toLocaleString("ko-KR", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default async function AdminPage() {
  const { data, error } = await supabase
    .from("sinchung")
    .select("*")
    .order("created_at", { ascending: false });

  const rows = (data as Sinchung[] | null) ?? [];
  const tableMissing =
    error &&
    (error.code === "42P01" ||
      error.code === "PGRST205" ||
      error.message.toLowerCase().includes("does not exist") ||
      error.message.toLowerCase().includes("could not find the table"));

  return (
    <main className="min-h-screen px-4 py-10">
      <div className="mx-auto w-full max-w-5xl">
        <div className="mb-6 flex flex-col gap-1">
          <h1 className="text-2xl font-bold text-brand-700 sm:text-3xl">
            신청 내역 관리
          </h1>
          <p className="text-sm text-slate-500">
            바이브 AI 교육 신청 접수 현황입니다.
          </p>
        </div>

        {error ? (
          <div className="rounded-2xl bg-white p-6 text-center shadow-lg shadow-blue-100">
            <p className="text-red-600">
              {tableMissing
                ? "sinchung 테이블이 아직 없습니다. Supabase SQL Editor에서 supabase/schema.sql 스크립트를 먼저 한 번 실행해 주세요."
                : `데이터를 불러오는 중 오류가 발생했습니다: ${error.message}`}
            </p>
          </div>
        ) : (
          <>
            <div className="mb-6 inline-flex items-center gap-3 rounded-2xl bg-white px-6 py-4 shadow-lg shadow-blue-100">
              <span className="text-sm font-medium text-slate-500">
                총 신청 인원
              </span>
              <span className="text-2xl font-bold text-brand-600">
                {rows.length}명
              </span>
            </div>

            <div className="overflow-x-auto rounded-2xl bg-white shadow-lg shadow-blue-100">
              <table className="w-full min-w-[720px] text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 bg-brand-50 text-slate-600">
                    <th className="px-4 py-3 font-semibold">이름</th>
                    <th className="px-4 py-3 font-semibold">이메일</th>
                    <th className="px-4 py-3 font-semibold">소속 부서</th>
                    <th className="px-4 py-3 font-semibold">신청 과정</th>
                    <th className="px-4 py-3 font-semibold">하고 싶은 말</th>
                    <th className="px-4 py-3 font-semibold">신청일시</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.length === 0 ? (
                    <tr>
                      <td
                        colSpan={6}
                        className="px-4 py-8 text-center text-slate-400"
                      >
                        아직 신청 내역이 없습니다.
                      </td>
                    </tr>
                  ) : (
                    rows.map((row) => (
                      <tr
                        key={row.id}
                        className="border-b border-slate-100 last:border-0 hover:bg-brand-50/40"
                      >
                        <td className="px-4 py-3 font-medium text-slate-800">
                          {row.name}
                        </td>
                        <td className="px-4 py-3 text-slate-600">
                          {row.email}
                        </td>
                        <td className="px-4 py-3 text-slate-600">
                          {row.department || "-"}
                        </td>
                        <td className="px-4 py-3">
                          <span className="rounded-full bg-brand-100 px-2 py-1 text-xs font-medium text-brand-700">
                            {row.course}
                          </span>
                        </td>
                        <td className="max-w-xs px-4 py-3 text-slate-600">
                          <span className="line-clamp-2">
                            {row.message || "-"}
                          </span>
                        </td>
                        <td className="whitespace-nowrap px-4 py-3 text-slate-500">
                          {formatDate(row.created_at)}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </>
        )}

        <p className="mt-6 text-center text-xs text-slate-400">
          <a href="/" className="hover:text-brand-600 hover:underline">
            신청 페이지로 돌아가기
          </a>
        </p>
      </div>
    </main>
  );
}
