"use client";

import { useState, use } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

// 占卜类型元数据
const META: Record<string, { name: string; icon: string; desc: string; inputType: string }> = {
  tarot: { name: "塔罗牌", icon: "🃏", desc: "在心中默想你的问题，然后抽取塔罗牌", inputType: "draw" },
  bazi: { name: "八字四柱", icon: "☯️", desc: "输入你的出生时间，排出八字命盘", inputType: "birthday" },
  astrology: { name: "西洋占星", icon: "🌟", desc: "输入出生时间与地点，绘制你的星盘", inputType: "birthplace" },
  liuyao: { name: "六爻金钱卦", icon: "🪙", desc: "摇动三枚铜钱六次，问一事之吉凶", inputType: "coins" },
  meihua: { name: "梅花易数", icon: "🌸", desc: "随心提供数字或事物，即可起卦", inputType: "numbers" },
  qimen: { name: "奇门遁甲", icon: "🏰", desc: "选择时间，排演奇门格局", inputType: "datetime" },
  ziwei: { name: "紫微斗数", icon: "👑", desc: "输入生辰，排出紫微命盘", inputType: "birthday" },
  vedic: { name: "吠陀占星", icon: "🕉️", desc: "输入出生时间与地点，绘制吠陀星盘", inputType: "birthplace" },
  runes: { name: "卢恩符文", icon: "ᚱ", desc: "在心中默想你的问题，抽取符文", inputType: "draw" },
  wenwang: { name: "文王卦", icon: "📜", desc: "摇动铜钱六次，得六十四卦", inputType: "coins" },
};

// 牌阵选项
const SPREADS: Record<string, string> = {
  single: "单张牌",
  three: "三张牌阵（过去·现在·未来）",
  "celtic-cross": "凯尔特十字（10张·全面解读）",
};

// 摇卦值映射
const COIN_LABELS = ["少阳 ⚊", "少阴 ⚋", "老阳 ⚊○", "老阴 ⚋×"];

export default function DivinationPage({ params }: { params: Promise<{ type: string }> }) {
  const { type } = use(params);
  const router = useRouter();
  const meta = META[type];

  if (!meta) {
    return (
      <div className="max-w-lg mx-auto px-4 py-20 text-center">
        <p className="text-4xl mb-4">🔮</p>
        <h1 className="text-xl font-bold mb-2">未知的占卜术</h1>
        <p className="text-gray-500 mb-6">这种占卜方式还在研发中，敬请期待</p>
        <Link href="/" className="text-purple-600 hover:underline">← 返回首页</Link>
      </div>
    );
  }

  return (
    <div className="max-w-lg mx-auto px-4 py-8 space-y-6">
      {/* 返回 */}
      <Link href="/" className="text-sm text-gray-400 hover:text-gray-600 transition-colors">
        ← 返回首页
      </Link>

      {/* 标题 */}
      <div className="text-center space-y-2">
        <span className="text-5xl">{meta.icon}</span>
        <h1 className="text-2xl font-bold">{meta.name}</h1>
        <p className="text-gray-500">{meta.desc}</p>
      </div>

      {/* 输入表单 — 按类型动态渲染 */}
      {meta.inputType === "draw" && <DrawForm type={type} meta={meta} router={router} />}
      {meta.inputType === "birthday" && <BirthdayForm type={type} meta={meta} router={router} />}
      {meta.inputType === "birthplace" && <BirthplaceForm type={type} meta={meta} router={router} />}
      {meta.inputType === "coins" && <CoinsForm type={type} meta={meta} router={router} />}
      {meta.inputType === "numbers" && <NumbersForm type={type} meta={meta} router={router} />}
      {meta.inputType === "datetime" && <DatetimeForm type={type} meta={meta} router={router} />}

      {/* 免责声明 */}
      <p className="text-xs text-gray-400 text-center pt-4">
        本平台所有占卜内容基于传统文化整理，仅供娱乐与自我参考
      </p>
    </div>
  );
}

/* ================================================================
   表单子组件
   ================================================================ */

function DrawForm({ type, meta, router }: { type: string; meta: any; router: any }) {
  const [spread, setSpread] = useState("three");
  const [question, setQuestion] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/divination", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type, input: { spread, question, seed: Date.now().toString(36) } }),
      });
      const data = await res.json();
      if (data.id) router.push(`/result/${data.id}`);
    } catch (err) {
      alert("占卜失败，请重试");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 space-y-5">
      <div>
        <label className="block text-sm font-medium mb-2">选择牌阵</label>
        <select value={spread} onChange={(e) => setSpread(e.target.value)}
          className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm bg-gray-50 focus:outline-none focus:ring-2 focus:ring-purple-500">
          {Object.entries(SPREADS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
        </select>
      </div>
      <div>
        <label className="block text-sm font-medium mb-2">你的问题（可选）</label>
        <textarea value={question} onChange={(e) => setQuestion(e.target.value)}
          placeholder="默想你的问题，然后写下关键词…"
          className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm bg-gray-50 focus:outline-none focus:ring-2 focus:ring-purple-500 h-24 resize-none" />
      </div>
      <button type="submit" disabled={loading}
        className="w-full bg-purple-600 text-white py-3 rounded-xl font-medium hover:bg-purple-700 disabled:opacity-50 transition-colors">
        {loading ? "洗牌中…" : `🔮 开始抽牌`}
      </button>
    </form>
  );
}

function BirthdayForm({ type, meta, router }: { type: string; meta: any; router: any }) {
  const [birthDate, setBirthDate] = useState("");
  const [birthHour, setBirthHour] = useState(12);
  const [gender, setGender] = useState<"male" | "female">("male");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!birthDate) { alert("请选择出生日期"); return; }
    setLoading(true);
    try {
      const res = await fetch("/api/divination", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type, input: { birthDate: new Date(birthDate).toISOString(), birthHour, gender } }),
      });
      const data = await res.json();
      if (data.id) router.push(`/result/${data.id}`);
    } catch (err) {
      alert("排盘失败，请重试");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 space-y-5">
      <div>
        <label className="block text-sm font-medium mb-2">出生日期</label>
        <input type="date" value={birthDate} onChange={(e) => setBirthDate(e.target.value)}
          className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm bg-gray-50 focus:outline-none focus:ring-2 focus:ring-purple-500" />
      </div>
      <div>
        <label className="block text-sm font-medium mb-2">出生时辰（{birthHour}:00）</label>
        <input type="range" min="0" max="23" value={birthHour} onChange={(e) => setBirthHour(+e.target.value)}
          className="w-full accent-purple-600" />
        <div className="flex justify-between text-xs text-gray-400 mt-1">
          <span>子时 0:00</span><span>午时 12:00</span><span>亥时 23:00</span>
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium mb-2">性别</label>
        <div className="flex gap-3">
          {["male", "female"].map((g) => (
            <button key={g} type="button" onClick={() => setGender(g as any)}
              className={`flex-1 py-3 rounded-xl border text-sm font-medium transition-colors ${gender === g ? "bg-purple-600 text-white border-purple-600" : "bg-gray-50 border-gray-200 text-gray-600 hover:border-purple-300"}`}>
              {g === "male" ? "♂ 男" : "♀ 女"}
            </button>
          ))}
        </div>
      </div>
      <button type="submit" disabled={loading}
        className="w-full bg-purple-600 text-white py-3 rounded-xl font-medium hover:bg-purple-700 disabled:opacity-50 transition-colors">
        {loading ? "排盘中…" : `☯️ 开始排盘`}
      </button>
    </form>
  );
}

function BirthplaceForm({ type, meta, router }: { type: string; meta: any; router: any }) {
  const [birthDate, setBirthDate] = useState("");
  const [birthHour, setBirthHour] = useState(12);
  const [latitude, setLatitude] = useState("39.9");
  const [longitude, setLongitude] = useState("116.4");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!birthDate) { alert("请选择出生日期"); return; }
    setLoading(true);
    try {
      const res = await fetch("/api/divination", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type, input: { birthDate: new Date(birthDate).toISOString(), birthHour, latitude: parseFloat(latitude), longitude: parseFloat(longitude) } }),
      });
      const data = await res.json();
      if (data.id) router.push(`/result/${data.id}`);
    } catch (err) {
      alert("排盘失败，请重试");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 space-y-5">
      <div>
        <label className="block text-sm font-medium mb-2">出生日期</label>
        <input type="date" value={birthDate} onChange={(e) => setBirthDate(e.target.value)}
          className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm bg-gray-50 focus:outline-none focus:ring-2 focus:ring-purple-500" />
      </div>
      <div>
        <label className="block text-sm font-medium mb-2">出生时间（{birthHour}:00）</label>
        <input type="range" min="0" max="23" value={birthHour} onChange={(e) => setBirthHour(+e.target.value)}
          className="w-full accent-purple-600" />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-sm font-medium mb-2">纬度</label>
          <input type="text" value={latitude} onChange={(e) => setLatitude(e.target.value)}
            placeholder="39.9" className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm bg-gray-50 focus:outline-none focus:ring-2 focus:ring-purple-500" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">经度</label>
          <input type="text" value={longitude} onChange={(e) => setLongitude(e.target.value)}
            placeholder="116.4" className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm bg-gray-50 focus:outline-none focus:ring-2 focus:ring-purple-500" />
        </div>
      </div>
      <p className="text-xs text-gray-400">默认北京坐标。精确坐标会得到更准确的结果。</p>
      <button type="submit" disabled={loading}
        className="w-full bg-purple-600 text-white py-3 rounded-xl font-medium hover:bg-purple-700 disabled:opacity-50 transition-colors">
        {loading ? "计算中…" : `🌟 绘制星盘`}
      </button>
    </form>
  );
}

function CoinsForm({ type, meta, router }: { type: string; meta: any; router: any }) {
  const [coins, setCoins] = useState<number[]>(Array(6).fill(7));
  const [question, setQuestion] = useState("");
  const [loading, setLoading] = useState(false);
  const [currentToss, setCurrentToss] = useState(0);

  const tossCoin = () => {
    // 模拟三枚硬币抛掷：6=老阴 7=少阳 8=少阴 9=老阳
    const outcomes = [6, 7, 8, 9];
    const weights = [1, 3, 3, 1]; // 概率分布
    const pool = outcomes.flatMap((o, i) => Array(weights[i]).fill(o));
    const result = pool[Math.floor(Math.random() * pool.length)];
    const newCoins = [...coins];
    newCoins[currentToss] = result;
    setCoins(newCoins);
    if (currentToss < 5) setCurrentToss(currentToss + 1);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (currentToss < 5) { alert("请摇满 6 次"); return; }
    setLoading(true);
    try {
      const res = await fetch("/api/divination", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type, input: { coins, question } }),
      });
      const data = await res.json();
      if (data.id) router.push(`/result/${data.id}`);
    } catch (err) {
      alert("起卦失败，请重试");
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setCoins(Array(6).fill(7));
    setCurrentToss(0);
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 space-y-5">
      <div>
        <label className="block text-sm font-medium mb-2">你所问之事</label>
        <input type="text" value={question} onChange={(e) => setQuestion(e.target.value)}
          placeholder="例如：这次跳槽顺利吗？"
          className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm bg-gray-50 focus:outline-none focus:ring-2 focus:ring-purple-500" />
      </div>

      <div>
        <label className="block text-sm font-medium mb-3">
          摇卦（第 {Math.min(currentToss + 1, 6)}/6 次）
        </label>
        <div className="flex gap-2 mb-3">
          {coins.map((c, i) => (
            <div key={i} className={`flex-1 text-center py-3 rounded-lg text-xs font-medium border ${i < currentToss || (i === 5 && currentToss === 5) ? "bg-purple-50 border-purple-200 text-purple-700" : "bg-gray-50 border-gray-200 text-gray-400"}`}>
              <div className="text-lg">{["⚊", "⚋", "⚊○", "⚋×"][[7, 8, 9, 6].indexOf(c)]}</div>
              <div className="mt-1">{["少阳", "少阴", "老阳", "老阴"][[7, 8, 9, 6].indexOf(c)]}</div>
              <div className="text-[10px] text-gray-400 mt-0.5">第{i + 1}爻</div>
            </div>
          ))}
        </div>
        {currentToss < 5 ? (
          <button type="button" onClick={tossCoin}
            className="w-full bg-amber-500 text-white py-3 rounded-xl font-medium hover:bg-amber-600 transition-colors">
            🪙 摇第 {currentToss + 1} 次
          </button>
        ) : (
          <div className="flex gap-2">
            <button type="button" onClick={handleReset}
              className="flex-1 bg-gray-100 text-gray-600 py-3 rounded-xl font-medium hover:bg-gray-200 transition-colors">
              🔄 重新摇
            </button>
            <button type="submit" disabled={loading}
              className="flex-1 bg-purple-600 text-white py-3 rounded-xl font-medium hover:bg-purple-700 disabled:opacity-50 transition-colors">
              {loading ? "起卦中…" : "📜 解卦"}
            </button>
          </div>
        )}
      </div>
    </form>
  );
}

function NumbersForm({ type, meta, router }: { type: string; meta: any; router: any }) {
  const [numbers, setNumbers] = useState("");
  const [question, setQuestion] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const nums = numbers.split(/[,，\s]+/).filter(Boolean).map(Number).filter((n) => !isNaN(n));
      const res = await fetch("/api/divination", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type, input: { numbers: nums.length ? nums : [Date.now() % 1000], question } }),
      });
      const data = await res.json();
      if (data.id) router.push(`/result/${data.id}`);
    } catch (err) {
      alert("起卦失败，请重试");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 space-y-5">
      <div>
        <label className="block text-sm font-medium mb-2">随意报几个数字（可选）</label>
        <input type="text" value={numbers} onChange={(e) => setNumbers(e.target.value)}
          placeholder="例如：3, 8, 15（留空则自动生成）"
          className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm bg-gray-50 focus:outline-none focus:ring-2 focus:ring-purple-500" />
      </div>
      <div>
        <label className="block text-sm font-medium mb-2">想问的事（可选）</label>
        <input type="text" value={question} onChange={(e) => setQuestion(e.target.value)}
          placeholder="心中所想之事…"
          className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm bg-gray-50 focus:outline-none focus:ring-2 focus:ring-purple-500" />
      </div>
      <button type="submit" disabled={loading}
        className="w-full bg-purple-600 text-white py-3 rounded-xl font-medium hover:bg-purple-700 disabled:opacity-50 transition-colors">
        {loading ? "起卦中…" : "🌸 梅花易数起卦"}
      </button>
    </form>
  );
}

function DatetimeForm({ type, meta, router }: { type: string; meta: any; router: any }) {
  const [datetime, setDatetime] = useState("");
  const [question, setQuestion] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/divination", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type, input: { datetime: datetime || new Date().toISOString(), question } }),
      });
      const data = await res.json();
      if (data.id) router.push(`/result/${data.id}`);
    } catch (err) {
      alert("排盘失败，请重试");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 space-y-5">
      <div>
        <label className="block text-sm font-medium mb-2">选择时间（默认当前）</label>
        <input type="datetime-local" value={datetime} onChange={(e) => setDatetime(e.target.value)}
          className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm bg-gray-50 focus:outline-none focus:ring-2 focus:ring-purple-500" />
      </div>
      <div>
        <label className="block text-sm font-medium mb-2">想问的事（可选）</label>
        <input type="text" value={question} onChange={(e) => setQuestion(e.target.value)}
          placeholder="心中所想之事…"
          className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm bg-gray-50 focus:outline-none focus:ring-2 focus:ring-purple-500" />
      </div>
      <button type="submit" disabled={loading}
        className="w-full bg-purple-600 text-white py-3 rounded-xl font-medium hover:bg-purple-700 disabled:opacity-50 transition-colors">
        {loading ? "排盘中…" : "🏰 奇门排盘"}
      </button>
    </form>
  );
}
