"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

const navItems = [
  { href: "/", label: "ダッシュボードトップ" },
  { href: "/properties/gh-shinagawa-402", label: "物件詳細分析" },
  { href: "/sessions/session-20260315-001", label: "内見セッション詳細" },
  { href: "/properties", label: "物件一覧" },
  { href: "/reports/preview", label: "レポートプレビュー" },
];

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-slate-100">
      <div className="mx-auto flex max-w-[1520px]">
        <aside className="sticky top-0 h-screen w-72 border-r border-slate-200 bg-white px-6 py-8">
          <div className="mb-8">
            <p className="text-xs font-semibold tracking-[0.16em] text-blue-600">
              MUKENAIKEN ANALYTICS
            </p>
            <h1 className="mt-2 text-xl font-bold text-slate-900">
              無人内見 行動・感情ダッシュボード
            </h1>
          </div>
          <nav className="space-y-2">
            {navItems.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`block rounded-xl px-4 py-3 text-sm font-medium transition ${
                    active
                      ? "bg-blue-600 text-white shadow-sm"
                      : "text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </aside>
        <div className="min-h-screen flex-1 px-8 py-7">
          <header className="mb-6 rounded-2xl border border-slate-200 bg-white px-6 py-5 shadow-sm">
            <div className="flex items-center justify-between gap-6">
              <div>
                <p className="text-xs font-semibold tracking-wide text-slate-500">
                  提案用モック
                </p>
                <h2 className="text-lg font-semibold text-slate-900">
                  映像分析 × 音声感情分析で営業と物件改善を加速
                </h2>
                <div className="mt-2 flex flex-wrap gap-2">
                  <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                    行動分析
                  </span>
                  <span className="rounded-full bg-violet-50 px-3 py-1 text-xs font-semibold text-violet-700">
                    感情分析
                  </span>
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                    改善示唆
                  </span>
                </div>
              </div>
              <div className="animate-pulse rounded-full bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-700">
                成約期待スコア改善余地: +18%
              </div>
            </div>
          </header>
          {children}
        </div>
      </div>
    </div>
  );
}
