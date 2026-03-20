export default function ReportPreviewPage() {
  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h3 className="text-lg font-semibold text-slate-900">レポート出力イメージ</h3>
        <p className="mt-1 text-sm text-slate-500">
          営業向けサマリーと物件改善ポイントを1枚で共有
        </p>
      </section>

      <section className="mr-auto w-full max-w-5xl rounded-2xl border border-slate-300 bg-white p-8 shadow-lg">
        <div className="border-b border-slate-200 pb-5">
          <p className="text-xs font-semibold tracking-[0.18em] text-blue-600">
            MUKENAIKEN ANALYTICS REPORT
          </p>
          <h2 className="mt-2 text-2xl font-bold text-slate-900">
            グランドヒルズ品川 402号室 提案用サマリー
          </h2>
          <p className="mt-1 text-sm text-slate-500">作成日: 2026/03/20</p>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-4">
          <div className="rounded-xl bg-slate-50 p-4">
            <p className="text-xs text-slate-500">営業用サマリー</p>
            <p className="mt-2 text-sm leading-7 text-slate-700">
              本物件はリビング・キッチンの高関心反応が強く、成約期待スコアは74。収納と駅距離
              への懸念が意思決定の障壁となる傾向。
            </p>
          </div>
          <div className="rounded-xl bg-blue-50 p-4">
            <p className="text-xs text-blue-600">顧客反応まとめ</p>
            <ul className="mt-2 space-y-2 text-sm text-blue-800">
              <li>・ポジティブ発話率: 48%</li>
              <li>・ネガティブ発話率: 14%</li>
              <li>・高関心ゾーン: リビング / キッチン</li>
              <li>・改善候補エリア: 収納 / 駅距離訴求</li>
            </ul>
          </div>
        </div>

        <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-4">
          <h4 className="font-semibold text-amber-800">物件改善ポイント</h4>
          <ul className="mt-2 space-y-1 text-sm text-amber-900">
            <li>・収納活用イメージを現地掲示して体感狭さを軽減</li>
            <li>・駅距離懸念に対して、バス便と周辺利便施設を先出し説明</li>
            <li>・浴室の印象改善として照明演出案を添付</li>
          </ul>
        </div>

        <div className="mt-8 flex justify-end">
          <button className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800">
            PDF出力（モック）
          </button>
        </div>
      </section>
    </div>
  );
}
