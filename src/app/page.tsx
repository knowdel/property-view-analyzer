"use client";

import Link from "next/link";
import {
  areaRankingNegative,
  areaRankingPositive,
  emotionColors,
  emotionDistribution,
  expectedScoreTrend,
  heatmapZones,
  kpiData,
  recentSessions,
} from "@/data/mockData";

export default function Home() {
  const donutStops = emotionDistribution.reduce(
    (acc, item, idx) => {
      const start = acc.current;
      const end = start + item.value;
      acc.current = end;
      acc.segments.push(
        `${emotionColors[idx % emotionColors.length]} ${start}% ${end}%`,
      );
      return acc;
    },
    { current: 0, segments: [] as string[] },
  );
  const donutBackground = `conic-gradient(${donutStops.segments.join(", ")})`;
  const maxExpectedScore = Math.max(
    ...expectedScoreTrend.map((item) => item.withAI),
  );

  return (
    <div className="space-y-6">
      <section className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
        {kpiData.map((item) => (
          <article
            key={item.label}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
          >
            <p className="text-sm font-medium text-slate-500">{item.label}</p>
            <p className="mt-2 text-3xl font-bold text-slate-900">{item.value}</p>
            <p
              className={`mt-3 inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                item.tone === "up"
                  ? "bg-emerald-50 text-emerald-700"
                  : "bg-rose-50 text-rose-700"
              }`}
            >
              前週比 {item.trend}
            </p>
          </article>
        ))}
      </section>

      <section className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm xl:col-span-2">
          <h3 className="text-lg font-semibold text-slate-900">高関心エリアランキング</h3>
          <p className="mt-1 text-sm text-slate-500">
            行動滞在量と感情スコアを統合した人気エリアの可視化
          </p>
          <div className="mt-4 space-y-3">
            {areaRankingPositive.map((item, idx) => (
              <div key={item.area}>
                <div className="mb-1 flex items-center justify-between text-sm">
                  <span className="font-medium text-slate-700">
                    {idx + 1}. {item.area}
                  </span>
                  <span className="font-semibold text-blue-700">{item.score}</span>
                </div>
                <div className="h-2 rounded-full bg-slate-100">
                  <div
                    className="h-2 rounded-full bg-blue-600"
                    style={{ width: `${item.score}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </article>

        <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-900">感情分布</h3>
          <p className="mt-1 text-sm text-slate-500">ポジティブ/不安などの出現比率</p>
          <div className="mt-4 flex items-center justify-center">
            <div
              className="relative h-44 w-44 rounded-full"
              style={{ background: donutBackground }}
            >
              <div className="absolute inset-[22px] rounded-full bg-white" />
            </div>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2">
            {emotionDistribution.map((item, idx) => (
              <div key={item.label} className="flex items-center gap-2 text-xs text-slate-600">
                <span
                  className="inline-block h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: emotionColors[idx % emotionColors.length] }}
                />
                {item.label} {item.value}%
              </div>
            ))}
          </div>
        </article>
      </section>

      <section className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm xl:col-span-2">
          <h3 className="text-lg font-semibold text-slate-900">内見者行動ヒートマップ</h3>
          <p className="mt-1 text-sm text-slate-500">
            滞在密度（濃さ）と感情反応（色味）を重ねたサンプル
          </p>
          <div className="mt-4 grid grid-cols-3 gap-3">
            {heatmapZones.map((zone) => {
              const alpha = Math.max(0.2, zone.engagement / 100);
              const bg = `rgba(37, 99, 235, ${alpha})`;
              const textTone = zone.engagement > 70 ? "text-white" : "text-slate-900";
              const badgeTone =
                zone.emotion >= 70
                  ? "bg-emerald-100 text-emerald-700"
                  : zone.emotion <= 45
                    ? "bg-rose-100 text-rose-700"
                    : "bg-slate-100 text-slate-700";
              return (
                <div
                  key={zone.zone}
                  className={`rounded-xl p-4 shadow-sm ${textTone}`}
                  style={{ backgroundColor: bg }}
                >
                  <p className="text-sm font-semibold">{zone.zone}</p>
                  <p className="mt-1 text-xs">行動密度 {zone.engagement}</p>
                  <span
                    className={`mt-2 inline-flex rounded-full px-2 py-1 text-[11px] font-semibold ${badgeTone}`}
                  >
                    感情スコア {zone.emotion}
                  </span>
                </div>
              );
            })}
          </div>
        </article>

        <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-900">改善候補エリア</h3>
          <p className="mt-1 text-sm text-slate-500">ネガティブ反応が多いポイント</p>
          <ul className="mt-4 space-y-3">
            {areaRankingNegative.map((item, index) => (
              <li
                key={item.area}
                className="flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2"
              >
                <span className="text-sm font-medium text-slate-700">
                  {index + 1}. {item.area}
                </span>
                <span className="rounded-full bg-rose-100 px-3 py-1 text-xs font-semibold text-rose-700">
                  反応指数 {item.score}
                </span>
              </li>
            ))}
          </ul>
        </article>
      </section>

      <section className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm xl:col-span-2">
          <h3 className="text-lg font-semibold text-slate-900">成約期待スコア推移（現状 vs 統合分析活用）</h3>
          <p className="mt-1 text-sm text-slate-500">
            映像分析単体と、映像+音声感情統合時の改善イメージを比較
          </p>
          <div className="mt-4 overflow-x-auto">
            <div className="min-w-[700px] space-y-3">
              {expectedScoreTrend.map((item) => (
                <div key={item.week} className="grid grid-cols-[52px_1fr_56px_56px] items-center gap-3">
                  <span className="text-xs font-semibold text-slate-500">{item.week}</span>
                  <div className="relative h-3 rounded-full bg-slate-100">
                    <div
                      className="absolute top-0 left-0 h-3 rounded-full bg-slate-300"
                      style={{ width: `${(item.current / maxExpectedScore) * 100}%` }}
                    />
                    <div
                      className="absolute top-0 left-0 h-3 rounded-full bg-blue-600/80"
                      style={{ width: `${(item.withAI / maxExpectedScore) * 100}%` }}
                    />
                  </div>
                  <span className="text-xs font-medium text-slate-500">{item.current}</span>
                  <span className="text-xs font-semibold text-blue-700">{item.withAI}</span>
                </div>
              ))}
              <div className="pt-1 text-xs text-slate-500">
                灰色: 現状 / 青色: 統合分析活用後（ダミー）
              </div>
            </div>
          </div>
        </article>
        <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-900">提案トーク用ハイライト</h3>
          <ul className="mt-3 space-y-2 text-sm text-slate-700">
            <li className="rounded-xl bg-slate-50 px-3 py-2">・高関心: リビング / キッチン</li>
            <li className="rounded-xl bg-slate-50 px-3 py-2">・改善候補: 収納 / 駅距離訴求</li>
            <li className="rounded-xl bg-slate-50 px-3 py-2">・営業支援: 会話ハイライト自動抽出</li>
            <li className="rounded-xl bg-slate-50 px-3 py-2">・期待効果: 提案精度向上 + 施策優先度明確化</li>
          </ul>
          <div className="mt-4 space-y-2">
            <Link
              href="/properties/gh-shinagawa-402"
              className="block rounded-lg bg-blue-600 px-3 py-2 text-center text-sm font-semibold text-white hover:bg-blue-700"
            >
              物件改善シナリオを見る
            </Link>
            <Link
              href="/sessions/session-20260315-001"
              className="block rounded-lg border border-blue-200 bg-blue-50 px-3 py-2 text-center text-sm font-semibold text-blue-700 hover:bg-blue-100"
            >
              行動×感情タイムラインを見る
            </Link>
          </div>
        </article>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h3 className="text-lg font-semibold text-slate-900">直近の内見セッション</h3>
            <p className="mt-1 text-sm text-slate-500">
              行動と感情を同時に確認できるセッション一覧
            </p>
          </div>
          <Link
            href="/sessions/session-20260315-001"
            className="rounded-lg bg-blue-600 px-3 py-2 text-sm font-semibold text-white hover:bg-blue-700"
          >
            セッション詳細を見る
          </Link>
        </div>
        <div className="mt-4 overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-left text-slate-500">
                <th className="px-3 py-3">セッションID</th>
                <th className="px-3 py-3">物件</th>
                <th className="px-3 py-3">日時</th>
                <th className="px-3 py-3">滞在時間</th>
                <th className="px-3 py-3">感情スコア</th>
                <th className="px-3 py-3">成約期待</th>
                <th className="px-3 py-3">ハイライト</th>
              </tr>
            </thead>
            <tbody>
              {recentSessions.map((session) => (
                <tr key={session.id} className="border-b border-slate-100">
                  <td className="px-3 py-3 font-semibold text-blue-700">{session.id}</td>
                  <td className="px-3 py-3 text-slate-700">{session.property}</td>
                  <td className="px-3 py-3 text-slate-700">{session.datetime}</td>
                  <td className="px-3 py-3 text-slate-700">{session.stayMinutes}分</td>
                  <td className="px-3 py-3">
                    <span className="rounded-full bg-emerald-50 px-3 py-1 font-semibold text-emerald-700">
                      {session.emotionScore}
                    </span>
                  </td>
                  <td className="px-3 py-3">
                    <span className="rounded-full bg-blue-50 px-3 py-1 font-semibold text-blue-700">
                      {session.expectedScore}
                    </span>
                  </td>
                  <td className="px-3 py-3 text-slate-600">{session.highlight}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
