// Inline SVG concept visual for Project 3: Personal Finance App
export default function ProjectConceptVisual() {
  return (
    <svg viewBox="0 0 680 320" width="100%" height="100%" className="absolute inset-0" aria-hidden="true">
      <defs>
        <linearGradient id="pcv-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#d4a853" stopOpacity="0.06"/>
          <stop offset="50%" stopColor="#ec4899" stopOpacity="0.03"/>
          <stop offset="100%" stopColor="#a855f7" stopOpacity="0.05"/>
        </linearGradient>
      </defs>

      <rect width="680" height="320" fill="url(#pcv-bg)"/>

      {/* Phone mockup */}
      <rect x="60" y="30" width="150" height="270" rx="18" fill="#0d0d1a" stroke="#d4a853" strokeOpacity="0.2" strokeWidth="1"/>
      <rect x="68" y="42" width="134" height="22" rx="5" fill="#151528"/>
      <text x="135" y="56" textAnchor="middle" fontSize="10" fill="#d4a853" fillOpacity="0.5" fontFamily="sans-serif">账户总览</text>

      <rect x="74" y="74" width="122" height="36" rx="7" fill="#0a0a16" stroke="#d4a853" strokeOpacity="0.08" strokeWidth="0.5"/>
      <text x="135" y="88" textAnchor="middle" fontSize="8" fill="#64748b" fontFamily="sans-serif">总资产</text>
      <text x="135" y="103" textAnchor="middle" fontSize="12" fill="#d4a853" fontFamily="monospace" fontWeight="bold">¥12,850</text>

      {/* Expense bars */}
      <rect x="74" y="118" width="122" height="13" rx="3" fill="#0a0a16"/>
      <rect x="74" y="118" width="82" height="13" rx="3" fill="#ec4899" fillOpacity="0.25"/>
      <text x="135" y="127" textAnchor="middle" fontSize="5" fill="#94a3b8" fontFamily="sans-serif">餐饮 ¥3,200</text>

      <rect x="74" y="135" width="122" height="13" rx="3" fill="#0a0a16"/>
      <rect x="74" y="135" width="56" height="13" rx="3" fill="#a855f7" fillOpacity="0.25"/>
      <text x="135" y="144" textAnchor="middle" fontSize="5" fill="#94a3b8" fontFamily="sans-serif">购物 ¥2,100</text>

      <rect x="74" y="152" width="122" height="13" rx="3" fill="#0a0a16"/>
      <rect x="74" y="152" width="38" height="13" rx="3" fill="#00d4ff" fillOpacity="0.25"/>
      <text x="135" y="161" textAnchor="middle" fontSize="5" fill="#94a3b8" fontFamily="sans-serif">交通 ¥1,450</text>

      {/* Bottom nav */}
      <rect x="68" y="185" width="134" height="26" rx="6" fill="#0d0d1a" stroke="#ffffff" strokeOpacity="0.04" strokeWidth="0.5"/>
      <circle cx="92" cy="198" r="3.5" fill="#d4a853" fillOpacity="0.4"/>
      <circle cx="135" cy="198" r="3.5" fill="#d4a853" fillOpacity="0.15"/>
      <circle cx="178" cy="198" r="3.5" fill="#d4a853" fillOpacity="0.15"/>

      {/* ER diagram section */}
      <text x="420" y="50" textAnchor="middle" fontSize="12" fill="#94a3b8" fontFamily="sans-serif" fontWeight="500">E-R 数据模型</text>

      {/* User table */}
      <rect x="270" y="65" width="100" height="52" rx="7" fill="#0d0d1a" stroke="#a855f7" strokeOpacity="0.18" strokeWidth="0.5"/>
      <text x="320" y="82" textAnchor="middle" fontSize="9" fill="#a855f7" fontFamily="sans-serif" fontWeight="500">用户表</text>
      <text x="320" y="96" textAnchor="middle" fontSize="7" fill="#64748b" fontFamily="monospace">user_id PK</text>
      <text x="320" y="108" textAnchor="middle" fontSize="7" fill="#64748b" fontFamily="monospace">name, phone</text>

      {/* Account table */}
      <rect x="410" y="65" width="100" height="52" rx="7" fill="#0d0d1a" stroke="#d4a853" strokeOpacity="0.18" strokeWidth="0.5"/>
      <text x="460" y="82" textAnchor="middle" fontSize="9" fill="#d4a853" fontFamily="sans-serif" fontWeight="500">账户表</text>
      <text x="460" y="96" textAnchor="middle" fontSize="7" fill="#64748b" fontFamily="monospace">account_id PK</text>
      <text x="460" y="108" textAnchor="middle" fontSize="7" fill="#64748b" fontFamily="monospace">balance, type</text>

      {/* Transaction table */}
      <rect x="340" y="145" width="100" height="52" rx="7" fill="#0d0d1a" stroke="#ec4899" strokeOpacity="0.18" strokeWidth="0.5"/>
      <text x="390" y="162" textAnchor="middle" fontSize="9" fill="#ec4899" fontFamily="sans-serif" fontWeight="500">交易表</text>
      <text x="390" y="176" textAnchor="middle" fontSize="7" fill="#64748b" fontFamily="monospace">trans_id PK</text>
      <text x="390" y="188" textAnchor="middle" fontSize="7" fill="#64748b" fontFamily="monospace">amount, date</text>

      {/* Relation lines */}
      <line x1="370" y1="117" x2="390" y2="145" stroke="#a855f7" strokeOpacity="0.15" strokeWidth="1"/>
      <line x1="460" y1="117" x2="440" y2="145" stroke="#d4a853" strokeOpacity="0.15" strokeWidth="1"/>

      {/* Tech stack */}
      <text x="270" y="230" fontSize="8" fill="#64748b" fontFamily="sans-serif">技术栈</text>

      <rect x="270" y="238" width="64" height="22" rx="5" fill="#d4a853" fillOpacity="0.08" stroke="#d4a853" strokeOpacity="0.12" strokeWidth="0.5"/>
      <text x="302" y="252" textAnchor="middle" fontSize="7" fill="#d4a853" fontFamily="monospace">MySQL</text>

      <rect x="342" y="238" width="64" height="22" rx="5" fill="#a855f7" fillOpacity="0.08" stroke="#a855f7" strokeOpacity="0.12" strokeWidth="0.5"/>
      <text x="374" y="252" textAnchor="middle" fontSize="7" fill="#a855f7" fontFamily="monospace">E-R建模</text>

      <rect x="414" y="238" width="64" height="22" rx="5" fill="#ec4899" fillOpacity="0.08" stroke="#ec4899" strokeOpacity="0.12" strokeWidth="0.5"/>
      <text x="446" y="252" textAnchor="middle" fontSize="7" fill="#ec4899" fontFamily="monospace">系统分析</text>

      {/* Footer note */}
      <rect x="270" y="274" width="280" height="28" rx="6" fill="#d4a853" fillOpacity="0.04" stroke="#d4a853" strokeOpacity="0.06" strokeWidth="0.5" strokeDasharray="3,2"/>
      <text x="410" y="292" textAnchor="middle" fontSize="7" fill="#d4a853" fillOpacity="0.5" fontFamily="sans-serif">数据库设计 · 系统分析报告 · 存储优化</text>

      {/* 03 watermark */}
      <text x="620" y="300" fontSize="64" fill="#d4a853" fillOpacity="0.04" fontFamily="serif" fontWeight="bold">03</text>
    </svg>
  );
}
