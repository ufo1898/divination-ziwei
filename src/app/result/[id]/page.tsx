"use client";

import { useState, useEffect, use } from "react";
import Link from "next/link";

interface ChartElement {
  key: string;
  name: string;
  position?: string;
  attributes?: Record<string, string>;
}

interface ChartData {
  type: string;
  summary: string;
  elements: ChartElement[];
  meta?: Record<string, unknown>;
}

interface DivRecord {
  id: string;
  type: string;
  chartData: ChartData;
  question?: string;
  aiReading?: string;
  createdAt: string;
}

const TYPE_NAMES: Record<string, string> = {
  tarot: "塔罗牌", bazi: "八字四柱", astrology: "西洋占星",
  liuyao: "六爻金钱卦", meihua: "梅花易数", qimen: "奇门遁甲",
  ziwei: "紫微斗数", vedic: "吠陀占星", runes: "卢恩符文", wenwang: "文王卦",
};

export default function ResultPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [record, setRecord] = useState<DivRecord | null>(null);
  const [reading, setReading] = useState("");
  const [streaming, setStreaming] = useState(false);
  const [error, setError] = useState("");
  const [shareOpen, setShareOpen] = useState(false);

  useEffect(() => {
    fetch(`/api/records?id=${id}`)
      .then((r) => r.json())
      .then((data) => {
        if (data.error) setError(data.error);
        else setRecord(data);
      })
      .catch(() => setError("加载失败"));
  }, [id]);

  const startReading = async () => {
    if (!record) return;
    setStreaming(true);
    setReading("");
    try {
      const res = await fetch("/api/interpret", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: record.type,
          chartData: record.chartData,
          question: record.question || "",
          recordId: id,
        }),
      });
      if (!res.ok) throw new Error("解读失败");
      const reader = res.body?.getReader();
      if (!reader) throw new Error("No stream");
      const decoder = new TextDecoder();
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        setReading((prev) => prev + decoder.decode(value, { stream: true }));
      }
    } catch (err: any) {
      setReading("AI 解读服务暂时不可用，请稍后重试。");
    } finally {
      setStreaming(false);
    }
  };

  const handleShare = async () => {
    setShareOpen(true);
    // 生成分享卡 — 简化版
  };

  if (error) {
    return (
      <div className="max-w-lg mx-auto px-4 py-20 text-center">
        <p className="text-4xl mb-4">😔</p>
        <h1 className="text-xl font-bold mb-2">记录未找到</h1>
        <p className="text-gray-500 mb-6">{error}</p>
        <Link href="/" className="text-purple-600 hover:underline">← 返回首页</Link>
      </div>
    );
  }

  if (!record) {
    return (
      <div className="max-w-lg mx-auto px-4 py-20 text-center">
        <div className="animate-spin text-4xl mb-4">🔮</div>
        <p className="text-gray-500">加载中…</p>
      </div>
    );
  }

  const { chartData } = record;

  return (
    <div className="max-w-2xl mx-auto px-4 py-8 space-y-6">
      <Link href="/" className="text-sm text-gray-400 hover:text-gray-600 transition-colors">
        ← 返回首页
      </Link>

      {/* 盘面可视化 */}
      <section className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <div className="text-center mb-6">
          <p className="text-sm text-gray-400">{TYPE_NAMES[record.type] || record.type}</p>
          <h1 className="text-xl font-bold mt-1">{chartData.summary}</h1>
          {record.question && (
            <p className="text-sm text-purple-600 mt-2 bg-purple-50 inline-block px-3 py-1 rounded-full">
              💭 {record.question}
            </p>
          )}
        </div>

        {/* 盘面要素 */}
        <div className="grid gap-3">
          {chartData.elements.map((el, i) => (
            <div
              key={i}
              className="flex items-start gap-3 p-3 rounded-xl bg-gray-50 border border-gray-100 animate-fade-in-up"
              style={{ animationDelay: `${i * 80}ms` }}
            >
              <div className="w-10 h-10 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center text-sm font-bold shrink-0">
                {i + 1}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-medium text-sm">{el.name}</span>
                  {el.position && (
                    <span className="text-xs bg-gray-200 text-gray-600 px-2 py-0.5 rounded-full">{el.position}</span>
                  )}
                </div>
                {el.attributes && (
                  <div className="flex gap-1.5 mt-1 flex-wrap">
                    {Object.entries(el.attributes).map(([k, v]) => (
                      <span key={k} className="text-[10px] bg-white text-gray-500 px-1.5 py-0.5 rounded border border-gray-100">
                        {k}: {v}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* AI 解读 */}
      <section className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-bold text-lg">🤖 AI 智能解读</h2>
          {!reading && !streaming && (
            <button onClick={startReading}
              className="bg-purple-600 text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-purple-700 transition-colors">
              开始解读
            </button>
          )}
        </div>

        {streaming && !reading && (
          <div className="space-y-3">
            <div className="h-4 bg-gray-100 rounded animate-pulse" />
            <div className="h-4 bg-gray-100 rounded animate-pulse w-3/4" />
            <div className="h-4 bg-gray-100 rounded animate-pulse w-1/2" />
          </div>
        )}

        {reading && (
          <div className="prose prose-sm max-w-none text-gray-700 whitespace-pre-wrap leading-relaxed">
            {reading}
            {streaming && <span className="inline-block w-2 h-4 bg-purple-600 animate-pulse ml-0.5 align-middle" />}
          </div>
        )}

        {!reading && !streaming && (
          <p className="text-sm text-gray-400 text-center py-8">
            点击"开始解读"，AI 将为你解读盘面
          </p>
        )}

        {/* 合规声明 */}
        <p className="text-xs text-gray-400 mt-6 pt-4 border-t border-gray-50">
          ⚠️ 以上解读由 AI 基于传统文化知识生成，仅供娱乐与自我参考，不构成任何专业建议。
        </p>
      </section>

      {/* 操作按钮 */}
      <div className="flex gap-3">
        <button onClick={handleShare}
          className="flex-1 bg-gray-100 text-gray-700 py-3 rounded-xl font-medium hover:bg-gray-200 transition-colors text-sm">
          📤 分享结果
        </button>
        <Link href={`/divination/${record.type}`}
          className="flex-1 bg-purple-600 text-white py-3 rounded-xl font-medium hover:bg-purple-700 transition-colors text-sm text-center">
          🔄 再来一次
        </Link>
      </div>

      {/* 分享弹窗 */}
      {shareOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" onClick={() => setShareOpen(false)}>
          <div className="bg-white rounded-2xl p-6 max-w-sm w-full space-y-4" onClick={(e) => e.stopPropagation()}>
            <h3 className="font-bold text-lg text-center">📤 分享占卜结果</h3>
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-4 text-center border border-purple-100">
              <p className="text-sm text-gray-500">{TYPE_NAMES[record.type]}</p>
              <p className="font-bold mt-1">{chartData.summary}</p>
              <p className="text-xs text-gray-400 mt-2">— 灵机 AI 占卜 · 仅供娱乐 —</p>
            </div>
            <div className="flex gap-2">
              <button onClick={() => { navigator.clipboard.writeText(window.location.href); alert("链接已复制！"); }}
                className="flex-1 bg-gray-100 text-gray-700 py-2 rounded-lg text-sm hover:bg-gray-200 transition-colors">
                📋 复制链接
              </button>
              <button onClick={() => setShareOpen(false)}
                className="flex-1 bg-purple-600 text-white py-2 rounded-lg text-sm hover:bg-purple-700 transition-colors">
                关闭
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
