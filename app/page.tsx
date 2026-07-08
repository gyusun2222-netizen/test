"use client";

import { useState, FormEvent } from "react";
import { supabase } from "@/lib/supabaseClient";

const COURSE_OPTIONS = ["입문반", "실전반", "심화반"] as const;

type FormState = {
  name: string;
  email: string;
  department: string;
  course: (typeof COURSE_OPTIONS)[number];
  message: string;
};

const initialForm: FormState = {
  name: "",
  email: "",
  department: "",
  course: "입문반",
  message: "",
};

export default function HomePage() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!form.name.trim() || !form.email.trim()) {
      setErrorMessage("이름과 이메일은 필수 입력 항목입니다.");
      return;
    }

    setSubmitting(true);
    const { error } = await supabase.from("sinchung").insert({
      name: form.name.trim(),
      email: form.email.trim(),
      department: form.department.trim() || null,
      course: form.course,
      message: form.message.trim() || null,
    });
    setSubmitting(false);

    if (error) {
      if (
        error.code === "42P01" ||
        error.code === "PGRST205" ||
        error.message.toLowerCase().includes("does not exist") ||
        error.message.toLowerCase().includes("could not find the table")
      ) {
        setErrorMessage(
          "sinchung 테이블이 아직 없습니다. Supabase SQL Editor에서 supabase/schema.sql 스크립트를 먼저 한 번 실행해 주세요."
        );
      } else {
        setErrorMessage(`신청 중 오류가 발생했습니다: ${error.message}`);
      }
      return;
    }

    setSubmitted(true);
    setForm(initialForm);
  };

  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-10">
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl shadow-blue-100 sm:p-8">
        <div className="mb-6 text-center">
          <h1 className="text-2xl font-bold text-brand-700 sm:text-3xl">
            바이브 AI 교육 신청
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            아래 정보를 입력하고 신청해 주세요.
          </p>
        </div>

        {submitted ? (
          <div className="flex flex-col items-center gap-4 py-8 text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-100 text-3xl text-brand-600">
              ✓
            </div>
            <p className="text-lg font-semibold text-slate-800">
              신청이 완료되었습니다
            </p>
            <p className="text-sm text-slate-500">
              소중한 신청 감사합니다. 담당자가 확인 후 안내드리겠습니다.
            </p>
            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="mt-2 rounded-lg border border-brand-600 px-4 py-2 text-sm font-medium text-brand-600 transition hover:bg-brand-50"
            >
              다른 신청 작성하기
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div>
              <label
                htmlFor="name"
                className="mb-1 block text-sm font-medium text-slate-700"
              >
                이름 <span className="text-red-500">*</span>
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                value={form.name}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-800 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
                placeholder="홍길동"
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="mb-1 block text-sm font-medium text-slate-700"
              >
                이메일 <span className="text-red-500">*</span>
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={form.email}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-800 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
                placeholder="example@email.com"
              />
            </div>

            <div>
              <label
                htmlFor="department"
                className="mb-1 block text-sm font-medium text-slate-700"
              >
                소속 부서
              </label>
              <input
                id="department"
                name="department"
                type="text"
                value={form.department}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-800 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
                placeholder="예: 마케팅팀"
              />
            </div>

            <div>
              <label
                htmlFor="course"
                className="mb-1 block text-sm font-medium text-slate-700"
              >
                신청 과정 <span className="text-red-500">*</span>
              </label>
              <select
                id="course"
                name="course"
                value={form.course}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-800 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
              >
                {COURSE_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="message"
                className="mb-1 block text-sm font-medium text-slate-700"
              >
                하고 싶은 말
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                value={form.message}
                onChange={handleChange}
                className="w-full resize-none rounded-lg border border-slate-300 px-3 py-2 text-slate-800 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
                placeholder="궁금한 점이나 전달하고 싶은 내용을 자유롭게 적어주세요."
              />
            </div>

            {errorMessage && (
              <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">
                {errorMessage}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="mt-2 w-full rounded-lg bg-brand-600 px-4 py-3 font-semibold text-white shadow-md shadow-blue-200 transition hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting ? "신청 중..." : "신청하기"}
            </button>
          </form>
        )}

        <p className="mt-6 text-center text-xs text-slate-400">
          <a href="/admin" className="hover:text-brand-600 hover:underline">
            관리자 페이지
          </a>
        </p>
      </div>
    </main>
  );
}
