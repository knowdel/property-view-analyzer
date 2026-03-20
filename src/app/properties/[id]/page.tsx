"use client";

import {
  heatmapZones,
  improvementCandidates,
  keywordTags,
  negativeUtterances,
  popularFacilities,
  positiveUtterances,
  propertyDetail,
  roomStayData,
} from "@/data/mockData";

export default function PropertyDetailPage() {
  const maxStayMinutes = Math.max(...roomStayData.map((item) => item.minutes));

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
          <div>
            <p className="text-xs text-slate-500">物件名</p>
            <p className="mt-1 text-lg font-semibold text-slate-900">{propertyDetail.name}</p>
          </div>
          <div>
            <p className="text-xs text-slate-500">住所</p>
            <p className="mt-1 text-sm font-medium text-slate-700">{propertyDetail.address}</p>
          </div>
          <div>
            <p className="text-xs text-slate-500">間取り / 公開日</p>
            <p className="mt-1 text-sm font-medium text-slate-700">
              {propertyDetail.floorPlan} / {propertyDetail.publishedAt}
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500">賃料 / 築年数</p>
            <p className="mt-1 text-sm font-medium text-slate-700">
              {propertyDetail.rent} / {propertyDetail.age}
            </p>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-900">部屋ごとの滞在時間</h3>
          <p className="mt-1 text-sm text-slate-500">刺さっている空間を可視化</p>
          <div className="mt-4 space-y-3">
            {roomStayData.map((item) => (
              <div key={item.room}>
                <div className="mb-1 flex items-center justify-between text-sm">
                  <span className="font-medium text-slate-700">{item.room}</span>
                  <span className="font-semibold text-blue-700">{item.minutes}分</span>
                </div>
                <div className="h-2.5 rounded-full bg-slate-100">
                  <div
                    className="h-2.5 rounded-full bg-blue-600"
                    style={{ width: `${(item.minutes / maxStayMinutes) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </article>

        <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-900">動線 × 感情ヒートマップ</h3>
          <p className="mt-1 text-sm text-slate-500">どこにいたかと感情反応を同時表示</p>
          <div className="mt-4 grid grid-cols-3 gap-3">
            {heatmapZones.map((zone) => {
              const alpha = Math.max(0.24, zone.engagement / 100);
              const bg = `rgba(15, 118, 110, ${alpha})`;
              const mood =
                zone.emotion >= 70
                  ? "高関心ゾーン"
                  : zone.emotion <= 45
                    ? "改善候補エリア"
                    : "通常ゾーン";
              return (
                <div
                  key={zone.zone}
                  className="rounded-xl p-3 text-white"
                  style={{ backgroundColor: bg }}
                >
                  <p className="text-sm font-semibold">{zone.zone}</p>
                  <p className="text-xs opacity-90">滞在密度 {zone.engagement}</p>
                  <p className="mt-2 rounded-full bg-white/20 px-2 py-1 text-[11px] font-semibold">
                    {mood} / 感情 {zone.emotion}
                  </p>
                </div>
              );
            })}
          </div>
        </article>
      </section>

      <section className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-900">会話キーワード</h3>
          <p className="mt-1 text-sm text-slate-500">比較検討で多く出た単語</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {keywordTags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-sm font-medium text-blue-700"
              >
                {tag}
              </span>
            ))}
          </div>
        </article>
        <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-900">ポジティブ発言例</h3>
          <ul className="mt-3 space-y-2">
            {positiveUtterances.map((utterance) => (
              <li
                key={utterance}
                className="rounded-xl bg-emerald-50 px-3 py-2 text-sm font-medium text-emerald-700"
              >
                「{utterance}」
              </li>
            ))}
          </ul>
        </article>
        <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-900">ネガティブ発言例</h3>
          <ul className="mt-3 space-y-2">
            {negativeUtterances.map((utterance) => (
              <li
                key={utterance}
                className="rounded-xl bg-rose-50 px-3 py-2 text-sm font-medium text-rose-700"
              >
                「{utterance}」
              </li>
            ))}
          </ul>
        </article>
      </section>

      <section className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-900">人気設備ランキング</h3>
          <ul className="mt-4 space-y-2">
            {popularFacilities.map((facility, idx) => (
              <li
                key={facility.name}
                className="flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2"
              >
                <span className="text-sm font-medium text-slate-700">
                  {idx + 1}. {facility.name}
                </span>
                <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                  評価 {facility.score}
                </span>
              </li>
            ))}
          </ul>
        </article>

        <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-900">改善ポイント候補</h3>
          <p className="mt-1 text-sm text-slate-500">
            物件改善・営業トーク改善へつながる示唆
          </p>
          <ul className="mt-4 space-y-3">
            {improvementCandidates.map((candidate) => (
              <li
                key={candidate}
                className="rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-sm font-medium text-amber-800"
              >
                {candidate}
              </li>
            ))}
          </ul>
        </article>
      </section>
    </div>
  );
}
