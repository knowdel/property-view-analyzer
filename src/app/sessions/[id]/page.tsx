"use client";

import { sessionSummary, sessionTimeline } from "@/data/mockData";

export default function SessionDetailPage() {
  const minEmotion = Math.min(...sessionTimeline.map((item) => item.emotionScore));
  const maxEmotion = Math.max(...sessionTimeline.map((item) => item.emotionScore));
  const normalizedPoints = sessionTimeline.map((item, idx) => {
    const x = (idx / Math.max(sessionTimeline.length - 1, 1)) * 720;
    const ratio = (item.emotionScore - minEmotion) / Math.max(maxEmotion - minEmotion, 1);
    const y = 210 - ratio * 170;
    return `${x},${y}`;
  });

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h3 className="text-lg font-semibold text-slate-900">内見セッション概要</h3>
        <div className="mt-4 grid grid-cols-2 gap-4 xl:grid-cols-6">
          <div>
            <p className="text-xs text-slate-500">セッションID</p>
            <p className="text-sm font-semibold text-slate-900">{sessionSummary.id}</p>
          </div>
          <div>
            <p className="text-xs text-slate-500">日時</p>
            <p className="text-sm font-semibold text-slate-900">{sessionSummary.datetime}</p>
          </div>
          <div>
            <p className="text-xs text-slate-500">物件名</p>
            <p className="text-sm font-semibold text-slate-900">{sessionSummary.property}</p>
          </div>
          <div>
            <p className="text-xs text-slate-500">総滞在時間</p>
            <p className="text-sm font-semibold text-slate-900">{sessionSummary.stay}</p>
          </div>
          <div>
            <p className="text-xs text-slate-500">来訪人数</p>
            <p className="text-sm font-semibold text-slate-900">{sessionSummary.visitors}名</p>
          </div>
          <div>
            <p className="text-xs text-slate-500">成約期待スコア</p>
            <p className="inline-flex rounded-full bg-blue-50 px-3 py-1 text-sm font-semibold text-blue-700">
              {sessionSummary.expectedScore}
            </p>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm xl:col-span-2">
          <h3 className="text-lg font-semibold text-slate-900">感情推移（時系列）</h3>
          <p className="mt-1 text-sm text-slate-500">
            行動ゾーンの変化と感情変化を同一時間軸で確認
          </p>
          <div className="mt-4 overflow-x-auto rounded-xl border border-slate-100 bg-slate-50 p-4">
            <svg width="760" height="240" viewBox="0 0 760 240" className="min-w-[760px]">
              <line x1="20" y1="210" x2="740" y2="210" stroke="#cbd5e1" strokeWidth="1" />
              <polyline
                fill="none"
                stroke="#2563eb"
                strokeWidth="3"
                points={normalizedPoints.join(" ")}
                transform="translate(20, 0)"
              />
              {sessionTimeline.map((item, idx) => {
                const x = 20 + (idx / Math.max(sessionTimeline.length - 1, 1)) * 720;
                const ratio =
                  (item.emotionScore - minEmotion) / Math.max(maxEmotion - minEmotion, 1);
                const y = 210 - ratio * 170;
                return (
                  <g key={`${item.time}-${item.emotionScore}`}>
                    <circle cx={x} cy={y} r="4.5" fill="#2563eb" />
                    <text x={x} y={228} textAnchor="middle" fontSize="11" fill="#64748b">
                      {item.time}
                    </text>
                  </g>
                );
              })}
            </svg>
            <div className="mt-2 flex items-center justify-between text-xs text-slate-500">
              <span>低感情スコア: {minEmotion}</span>
              <span>高感情スコア: {maxEmotion}</span>
            </div>
          </div>
        </article>

        <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-900">注目イベント</h3>
          <p className="mt-1 text-sm text-slate-500">
            長時間滞在・ネガ発言・高関心を抽出
          </p>
          <ul className="mt-4 space-y-2">
            {sessionTimeline.map((item) => (
              <li key={`${item.time}-${item.event}`} className="rounded-xl bg-slate-50 px-3 py-2">
                <p className="text-xs font-semibold text-slate-500">{item.time}</p>
                <p className="text-sm font-semibold text-slate-800">{item.event}</p>
                <p className="text-xs text-slate-600">{item.zone}</p>
              </li>
            ))}
          </ul>
        </article>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <h3 className="text-lg font-semibold text-slate-900">行動 × 感情タイムライン</h3>
        <p className="mt-1 text-sm text-slate-500">
          「どこにいたか」と「そのときどう感じたか」を一画面で追跡
        </p>
        <ol className="mt-4 space-y-3">
          {sessionTimeline.map((item) => (
            <li
              key={`${item.time}-${item.zone}`}
              className="grid grid-cols-1 gap-3 rounded-xl border border-slate-200 p-4 xl:grid-cols-[120px_120px_1fr_120px]"
            >
              <div>
                <p className="text-xs text-slate-500">時刻</p>
                <p className="font-semibold text-slate-900">{item.time}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500">滞在ゾーン</p>
                <p className="font-semibold text-slate-900">{item.zone}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500">会話ハイライト</p>
                <p className="text-sm font-medium text-slate-700">「{item.speech}」</p>
                <p className="mt-1 text-xs font-semibold text-blue-700">{item.event}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500">感情スコア</p>
                <p
                  className={`inline-flex rounded-full px-3 py-1 text-sm font-semibold ${
                    item.emotionScore >= 70
                      ? "bg-emerald-50 text-emerald-700"
                      : item.emotionScore <= 50
                        ? "bg-rose-50 text-rose-700"
                        : "bg-slate-100 text-slate-700"
                  }`}
                >
                  {item.emotionScore}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
