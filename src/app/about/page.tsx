import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-8 space-y-8">
      <Link href="/" className="text-sm text-gray-400 hover:text-gray-600 transition-colors">
        ← 返回首页
      </Link>

      <section className="space-y-4">
        <h1 className="text-2xl font-bold">关于灵机</h1>
        <p className="text-gray-600 leading-relaxed">
          灵机是一款基于人工智能的占卜解读平台，融合东西方 10 种传统占卜术，
          包括塔罗牌、八字四柱、西洋占星、六爻、梅花易数、奇门遁甲、紫微斗数、
          吠陀占星、卢恩符文和文王卦。
        </p>
        <p className="text-gray-600 leading-relaxed">
          我们将传统的排盘算法与现代 AI 大语言模型相结合，为用户提供
          结构化、个性化、有温度的文化娱乐解读体验。
        </p>
      </section>

      <section className="bg-amber-50 rounded-2xl p-6 border border-amber-200 space-y-3">
        <h2 className="font-bold text-amber-800">⚠️ 免责声明</h2>
        <div className="text-sm text-amber-700 space-y-2 leading-relaxed">
          <p>
            <strong>1. 娱乐性质：</strong>
            本平台所有占卜内容基于传统文化整理，仅供娱乐与自我参考，
            不构成任何医疗、投资、法律、婚姻、财务等专业建议。
          </p>
          <p>
            <strong>2. 理性看待：</strong>
            占卜结果由 AI 基于排盘数据和传统文化知识生成，
            具有随机性和主观性，请理性看待，切勿过度依赖。
          </p>
          <p>
            <strong>3. 不替代专业咨询：</strong>
            如您正面临严重的心理困扰、健康问题或重大决策，
            请咨询相关专业人士（心理医生、律师、财务顾问等），
            本平台不能也不应替代专业意见。
          </p>
          <p>
            <strong>4. 未成年人保护：</strong>
            建议未成年人在监护人陪同下使用本平台。
          </p>
          <p>
            <strong>5. 数据隐私：</strong>
            我们重视您的隐私，出生信息等敏感数据采用加密存储，
            不会未经授权分享给第三方。
          </p>
          <p>
            <strong>6. 文化定位：</strong>
            灵机将传统占卜定位为"文化遗产"与"心理投射工具"，
            反对封建迷信和利用占卜进行欺诈的行为。
          </p>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="font-bold text-lg">联系我们</h2>
        <p className="text-gray-600 text-sm">
          如有任何问题、建议或合作意向，欢迎通过以下方式联系我们：
        </p>
        <ul className="text-sm text-gray-600 space-y-1">
          <li>📧 邮箱：274889@qq.com</li>
          <li>🌐 网站：灵机 LingJi</li>
        </ul>
      </section>

      <p className="text-xs text-gray-400 text-center pt-8">
        © 2026 灵机 LingJi — AI 智能占卜平台
      </p>
    </div>
  );
}
