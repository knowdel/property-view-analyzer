import Link from "next/link";
import { propertiesOverview } from "@/data/mockData";

export default function PropertiesPage() {
  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <h3 className="text-lg font-semibold text-slate-900">物件一覧</h3>
        <p className="mt-1 text-sm text-slate-500">
          成約期待スコア・感情傾向・滞在時間で比較
        </p>
        <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-4">
          <select className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700">
            <option>エリア: すべて</option>
            <option>東京都港区</option>
            <option>東京都渋谷区</option>
          </select>
          <select className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700">
            <option>間取り: すべて</option>
            <option>1LDK</option>
            <option>2LDK</option>
            <option>3LDK</option>
          </select>
          <select className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700">
            <option>公開期間: すべて</option>
            <option>30日以内</option>
            <option>90日以内</option>
          </select>
          <button className="rounded-xl bg-blue-600 px-3 py-2 text-sm font-semibold text-white hover:bg-blue-700">
            フィルタを適用
          </button>
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-left text-slate-500">
                <th className="px-3 py-3">物件名</th>
                <th className="px-3 py-3">エリア</th>
                <th className="px-3 py-3">間取り</th>
                <th className="px-3 py-3">平均滞在時間</th>
                <th className="px-3 py-3">ポジティブ率</th>
                <th className="px-3 py-3">ネガティブ率</th>
                <th className="px-3 py-3">成約期待スコア</th>
                <th className="px-3 py-3">詳細</th>
              </tr>
            </thead>
            <tbody>
              {propertiesOverview.map((property) => (
                <tr key={property.id} className="border-b border-slate-100">
                  <td className="px-3 py-3 font-medium text-slate-900">{property.name}</td>
                  <td className="px-3 py-3 text-slate-700">{property.area}</td>
                  <td className="px-3 py-3 text-slate-700">{property.floorPlan}</td>
                  <td className="px-3 py-3 text-slate-700">{property.stay}</td>
                  <td className="px-3 py-3">
                    <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                      {property.positiveRate}
                    </span>
                  </td>
                  <td className="px-3 py-3">
                    <span className="rounded-full bg-rose-50 px-3 py-1 text-xs font-semibold text-rose-700">
                      {property.negativeRate}
                    </span>
                  </td>
                  <td className="px-3 py-3">
                    <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                      {property.expectedScore}
                    </span>
                  </td>
                  <td className="px-3 py-3">
                    <Link
                      href={`/properties/${property.id}`}
                      className="font-semibold text-blue-700 hover:text-blue-800"
                    >
                      分析を見る
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
