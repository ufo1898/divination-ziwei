"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const TYPE_NAMES: Record<string, string> = {
  tarot: "🃏 塔罗牌", bazi: "☯️ 八字四柱", astrology: "🌟 西洋占星",
  liuyao: "🪙 六爻金钱卦", meihua: "🌸 梅花易数", qimen: "🏰 奇门遁甲",
  ziwei: "👑 紫微斗数", vedic: "🕉️ 吠陀占星", runes: "ᚱ 卢恩符文", wenwang: "📜 文王卦",
};

interface HistoryRecord {
  id: string;
  type: string;
  chartData: { summary: string };
  question?: string;
  createdAt: string;
}

export default function MePage() {
  const [records, setRecords] = useState<HistoryRecord[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/records?userId=anonymous&limit=50")
      .then((r) => r.json())
      .then((data) => {
        if (Array.isArray(data)) setRecords(data);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="max-w-lg mx-auto px-4 py-8 space-y-6">
      <Link href="/" className="text-sm text-gray-400 hover:text-gray-600 transition-colors">
        ← 返回首页
      </Link>

      <div className="text-center space-y-2">
        <span className="text-4xl">👤</span>
        <h1 className="text-xl font-bold">我的占卜</h1>
        <p className="text-sm text-gray-500">你的占卜历史记录</p>
      </div>

      {/* 统计 */}
      <div className="grid grid-cols-3 gap-3">
        <div className="bg-white rounded-xl p-4 text-center border border-gray-100 shadow-sm">
          <div className="text-2xl font-bold text-purple-600">{records.length}</div>
          <div className="text-xs text-gray-400 mt-1">占卜次数</div>
        </div>
        <div className="bg-white rounded-xl p-4 text-center border border-gray-100 shadow-sm">
          <div className="text-2xl font-bold text-amber-500">3</div>
          <div className="text-xs text-gray-400 mt-1">剩余解读次数</div>
        </div>
        <div className="bg-white rounded-xl p-4 text-center border border-gray-100 shadow-sm">
          <div className="text-2xl font-bold text-pink-500">Free</div>
          <div className="text-xs text-gray-400 mt-1">当前计划</div>
        </div>
      </div>

      {/* 历史记录 */}
      <section className="space-y-3">
        <h2 className="font-semibold text-sm text-gray-500">历史记录</h2>

        {loading && (
          <div className="text-center py-8 text-gray-400">
            <div className="animate-spin text-2xl mb-2">🔮</div>
            <p className="text-sm">加载中…</p>
          </div>
        )}

        {!loading && records.length === 0 && (
          <div className="bg-white rounded-2xl p-8 text-center border border-gray-100 shadow-sm">
            <p className="text-4xl mb-3">🔮</p>
            <p className="text-gray-500 mb-4">还没有占卜记录</p>
            <Link
              href="/"
              className="inline-block bg-purple-600 text-white px-6 py-2 rounded-full text-sm font-medium hover:bg-purple-700 transition-colors"
            >
              开始第一次占卜
            </Link>
          </div>
        )}

        {!loading && records.map((r) => (
          <Link
            key={r.id}
            href={`/result/${r.id}`}
            className="block bg-white rounded-xl p-4 border border-gray-100 shadow-sm hover:shadow-md hover:border-purple-200 transition-all"
          >
            <div className="flex items-center justify-between mb-1">
              <span className="text-sm font-medium">{TYPE_NAMES[r.type] || r.type}</span>
              <span className="text-xs text-gray-400">
                {new Date(r.createdAt).toLocaleDateString("zh-CN")}
              </span>
            </div>
            <p className="text-sm text-gray-600 truncate">{r.chartData?.summary || "—"}</p>
            {r.question && (
              <p className="text-xs text-purple-500 mt-1 truncate">💭 {r.question}</p>
            )}
          </Link>
        ))}
      </section>

      {/* 免责声明 */}
      <p className="text-xs text-gray-400 text-center pt-4">
        本平台所有内容仅供娱乐参考，请理性看待
      </p>
    </div>
  );
}
