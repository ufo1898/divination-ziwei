import Link from "next/link";

const DIVINATIONS = [
  { type: "tarot", name: "塔罗牌", icon: "🃏", desc: "78 张牌的秘密，揭示你心中的答案", category: "western", badge: "🔥 热门" },
  { type: "bazi", name: "八字四柱", icon: "☯️", desc: "生辰八字看性格天赋与人生轨迹", category: "eastern", badge: "⭐ 推荐" },
  { type: "astrology", name: "西洋占星", icon: "🌟", desc: "星盘解读性格、关系与行运能量", category: "western", badge: null },
  { type: "liuyao", name: "六爻金钱卦", icon: "🪙", desc: "三枚铜钱摇六次，问一事之吉凶", category: "eastern", badge: null },
  { type: "meihua", name: "梅花易数", icon: "🌸", desc: "数字起卦，体用生克断万事", category: "eastern", badge: null },
  { type: "qimen", name: "奇门遁甲", icon: "🏰", desc: "时空格局推演，古代帝王之术", category: "eastern", badge: "👑 高端" },
  { type: "ziwei", name: "紫微斗数", icon: "👑", desc: "十四主星排十二宫，看一生格局", category: "eastern", badge: null },
  { type: "vedic", name: "吠陀占星", icon: "🕉️", desc: "印度古老智慧，27 星宿话命运", category: "western", badge: null },
  { type: "runes", name: "卢恩符文", icon: "ᚱ", desc: "北欧神秘符文，维京人的智慧", category: "western", badge: null },
  { type: "wenwang", name: "文王卦", icon: "📜", desc: "周易六十四卦，圣人之道察变化", category: "eastern", badge: null },
];

export default function HomePage() {
  const eastern = DIVINATIONS.filter((d) => d.category === "eastern");
  const western = DIVINATIONS.filter((d) => d.category === "western");

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-10">
      {/* Hero */}
      <section className="text-center py-8 space-y-4">
        <h1 className="text-4xl font-bold tracking-tight">
          <span className="inline-block bg-gradient-to-r from-purple-600 via-pink-500 to-amber-500 bg-clip-text text-transparent">
            AI 智能占卜
          </span>
        </h1>
        <p className="text-gray-500 text-lg max-w-md mx-auto">
          融合东西方 10 种占卜术，AI 为你解读命运密码
        </p>
        <p className="text-xs text-gray-400">仅供娱乐与文化参考 · 理性看待</p>
      </section>

      {/* 每日运势速览 */}
      <section className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-semibold text-lg">✨ 今日运势</h2>
            <p className="text-sm text-gray-500 mt-1">查看你今天的星座运势</p>
          </div>
          <Link
            href="/divination/astrology"
            className="bg-purple-600 text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-purple-700 transition-colors"
          >
            查看 →
          </Link>
        </div>
      </section>

      {/* 占卜入口 */}
      {[
        { label: "东方智慧", items: eastern },
        { label: "西方神秘学", items: western },
      ].map(({ label, items }) => (
        <section key={label}>
          <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">{label}</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
            {items.map((d) => (
              <Link
                key={d.type}
                href={`/divination/${d.type}`}
                className="group bg-white rounded-xl p-4 border border-gray-100 shadow-sm hover:shadow-md hover:border-purple-200 transition-all duration-200 flex flex-col items-center text-center gap-2"
              >
                <span className="text-3xl group-hover:scale-110 transition-transform">{d.icon}</span>
                <span className="font-medium text-sm">{d.name}</span>
                <span className="text-xs text-gray-400 leading-relaxed line-clamp-2">{d.desc}</span>
                {d.badge && (
                  <span className="text-[10px] bg-purple-100 text-purple-600 px-2 py-0.5 rounded-full font-medium">{d.badge}</span>
                )}
              </Link>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
