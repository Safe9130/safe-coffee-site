// SAFE Coffee — 2026 V2 咖啡豆單（純展示版）


const BEANS = [
  { id: 1, no: "01", section: "藝妓 & 精品系列", origin: "Ethiopia · Guji", process: "日曬", processType: "natural", name: "衣索比亞 谷吉 蔻薩村 格蕾娜 藝妓 G1", flavors: ["葡萄","檸檬","百香果","蜜柑","香瓜","熱帶水果"], halfLb: 560, hangTag: 390 },
  { id: 2, no: "02", section: "藝妓 & 精品系列", origin: "Ethiopia", process: "日曬", processType: "natural", name: "瑪莉藝妓 甜美日曬 海運微批次 G1", flavors: ["佛手柑","蜜香","楓糖","芒果","鳳梨","水果軟糖"], halfLb: 540, hangTag: 380 },
  { id: 3, no: "03", section: "藝妓 & 精品系列", origin: "Ethiopia · Bench Maji", process: "日曬", processType: "natural", name: "班吉麻吉 歌姬藝伎 晚收甜酒 G1", flavors: ["深色莓果","成熟的梨","桃子","甜杏仁","香氣飽滿"], halfLb: 540, hangTag: 380 },
  { id: 4, no: "04", section: "藝妓 & 精品系列", origin: "Ethiopia · Bench Maji", process: "水洗", processType: "washed", name: "班吉馬奇 果里藝伎 夏娃 G1", flavors: ["茉莉花香","香水檸檬","藍莓","尾韻清甜"], halfLb: 480, hangTag: 360 },
  { id: 5, no: "05", section: "日曬 & 特殊處理", origin: "Ethiopia · Guji", process: "厭氧日曬", processType: "anaerobic", name: "谷吉 烏拉嘎鎮 金煌蜜露 168小時厭氧日曬 G1", flavors: ["芒果香氣","龍眼","芒果汁","口感多汁甜膩"], halfLb: 480, hangTag: 360 },
  { id: 6, no: "06", section: "日曬 & 特殊處理", origin: "Ethiopia · Guji", process: "日曬", processType: "natural", name: "谷吉 布穀阿貝兒 花蝶谷 G1", flavors: ["草莓","藍莓","水蜜桃","荔枝","花香"], halfLb: 480, hangTag: 360 },
  { id: 7, no: "07", section: "日曬 & 特殊處理", origin: "Ethiopia · Guji", process: "酵母日曬", processType: "yeast", name: "谷吉 克恰 圖瑞波娃", flavors: ["可爾必思","櫻桃","莓果"], halfLb: 470, hangTag: 360 },
  { id: 8, no: "08", section: "水洗系列", origin: "Ethiopia · Yirgacheffe", process: "水洗", processType: "washed", name: "耶加雪菲 潔蒂普洽洽蕾 G1", flavors: ["橙花乾香","砂糖橘","酸甜平衡"], halfLb: 440, hangTag: 350 },
  { id: 9, no: "09", section: "水洗系列", origin: "Ethiopia · Guji Hambela", process: "水洗", processType: "washed", name: "谷吉 罕貝拉", flavors: ["佛手柑","糖漬橙片","格雷伯爵茶"], halfLb: 420, hangTag: 330 },
  { id: 10, no: "10", section: "肯亞 & 巴西", origin: "Kenya · Kirinyaga", process: "水洗", processType: "washed", name: "祈安布 凱瑞嘉", flavors: ["蜜柚","青蘋果","洋甘菊"], halfLb: 440, hangTag: 350 },
  { id: 11, no: "11", section: "肯亞 & 巴西", origin: "Brazil · Minas Gerais", process: "日曬", processType: "natural", name: "巴烏莊園 維多莉亞農場 聖塔羅莎", flavors: ["核果","堅果","榛果","奶油"], halfLb: 390, hangTag: 290 },
];

const SECTIONS = ["藝妓 & 精品系列", "日曬 & 特殊處理", "水洗系列", "肯亞 & 巴西"];

const PROCESS_COLORS = {
  natural:   "#c45c3a",
  anaerobic: "#7B4EA6",
  washed:    "#3A5A40",
  yeast:     "#B8922A",
};

const SECTION_META = {
  "藝妓 & 精品系列": { flag: "🇪🇹", sub: "Ethiopia · Geisha & Premium" },
  "日曬 & 特殊處理": { flag: "🇪🇹", sub: "Ethiopia · Natural & Special Process" },
  "水洗系列":        { flag: "🇪🇹", sub: "Ethiopia · Washed Process" },
  "肯亞 & 巴西":    { flag: "🇰🇪🇧🇷", sub: "Kenya & Brazil" },
};

// ─── 設計 token（品牌原色：米白紙感 + 森林綠 + 磚紅 + 金）───
const C = {
  paper:     "#F4EDDF",   // 米白紙背景
  paperDim:  "#EBE1CD",   // 紙面陰影邊
  ink:       "#2B2A22",   // 墨黑（品名）
  primary:   "#3A5A40",   // 森林綠（品牌主色）
  primaryDk: "#2E4636",   // 深綠（外框背景）
  soft:      "#7C9A80",   // 淺綠（副標）
  halfLb:    "#C0442E",   // 磚紅（半磅）
  hangTag:   "#3A5A40",   // 森林綠（耳掛）
  accent:    "#B8922A",   // 金（編號、點綴）
  line:      "rgba(58,90,64,0.28)",
};
const F = {
  display: "'Fredoka', 'Noto Sans TC', sans-serif", // 英文大標 / 價格數字
  sans:    "'Noto Sans TC', sans-serif",            // 中文品名 / 區塊標題
  serif:   "'Noto Serif TC', serif",                // 中文描述 / 風味
  mono:    "'DM Mono', monospace",                  // 小標籤 / 英文產地
};

// 外框深綠底的藝術裝飾「扇形」紋理
const DECO_SVG =
  "<svg xmlns='http://www.w3.org/2000/svg' width='92' height='92'>" +
  "<g fill='none' stroke='#43604a' stroke-width='1.3'>" +
  "<circle cx='0' cy='0' r='16'/><circle cx='0' cy='0' r='38'/>" +
  "<circle cx='0' cy='0' r='60'/><circle cx='0' cy='0' r='82'/></g></svg>";
const DECO_BG = `url("data:image/svg+xml,${encodeURIComponent(DECO_SVG)}")`;

// 藝術裝飾角飾（四角階梯式括號）
function Corner({ pos }) {
  const rot = { tl: 0, tr: 90, br: 180, bl: 270 }[pos];
  const place = {
    tl: { top: 8, left: 8 }, tr: { top: 8, right: 8 },
    br: { bottom: 8, right: 8 }, bl: { bottom: 8, left: 8 },
  }[pos];
  return (
    <svg width="34" height="34" viewBox="0 0 34 34" aria-hidden="true"
      style={{ position: "absolute", ...place, transform: `rotate(${rot}deg)`, opacity: 0.9 }}>
      <path d="M3 3 V22 M3 3 H22" fill="none" stroke={C.primary} strokeWidth="2" />
      <path d="M9 9 V17 M9 9 H17" fill="none" stroke={C.primary} strokeWidth="1.4" />
      <circle cx="9" cy="9" r="1.6" fill={C.accent} />
    </svg>
  );
}

// 小型藝術裝飾分隔（金點 + 綠線）
function Diamond() {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 12, margin: "18px 0 4px" }}>
      <div style={{ width: 46, height: 1, background: C.line }} />
      <div style={{ width: 7, height: 7, transform: "rotate(45deg)", background: C.accent }} />
      <div style={{ width: 46, height: 1, background: C.line }} />
    </div>
  );
}

function ProcessBadge({ type, label }) {
  return (
    <span style={{
      background: PROCESS_COLORS[type], color: "#fff", fontSize: "clamp(12px,3.3vw,13px)", fontWeight: 500,
      padding: "2px 10px", borderRadius: 4, fontFamily: F.sans, letterSpacing: "0.04em",
      whiteSpace: "nowrap",
    }}>{label}</span>
  );
}

// 價格色塊：恢復品牌原色，保留較收斂的新版價格字級
function PriceBlock({ bg, label, value }) {
  return (
    <div style={{
      flex: "1 1 0", minWidth: 130, background: bg, borderRadius: 10,
      padding: "8px 12px", display: "flex", flexDirection: "column", alignItems: "center", gap: 2,
      boxShadow: "0 2px 6px rgba(0,0,0,0.12)",
    }}>
      <span style={{ fontFamily: F.sans, fontSize: "clamp(11px,3vw,12.5px)", fontWeight: 500, color: "rgba(255,255,255,0.92)", letterSpacing: "0.04em", whiteSpace: "nowrap" }}>{label}</span>
      <span style={{ fontFamily: F.display, fontWeight: 650, fontSize: "clamp(20px,5.4vw,24px)", color: "#fff", lineHeight: 1.1 }}>${value}</span>
    </div>
  );
}

function BeanRow({ bean }) {
  return (
    <div style={{ padding: "20px 0", borderBottom: `1px solid ${C.line}` }}>
      {/* 編號 + 品名（加大） */}
      <div style={{ display: "flex", alignItems: "baseline", gap: 10 }}>
        <span style={{ fontFamily: F.display, fontSize: "clamp(19px,5.2vw,23px)", fontWeight: 600, color: C.accent, flexShrink: 0 }}>{bean.no}</span>
        <span style={{ fontFamily: F.sans, fontSize: "clamp(18px,5vw,23px)", fontWeight: 700, color: C.ink, lineHeight: 1.35 }}>{bean.name}</span>
      </div>
      {/* 產地 + 處理法 */}
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 9, flexWrap: "wrap" }}>
        <span style={{ fontSize: "clamp(12px,3.3vw,13px)", color: C.primary, fontFamily: F.mono, letterSpacing: "0.05em" }}>{bean.origin}</span>
        <ProcessBadge type={bean.processType} label={bean.process} />
      </div>
      {/* 風味 */}
      <div style={{ fontFamily: F.serif, fontSize: "clamp(14px,3.9vw,15.5px)", color: "#565446", marginTop: 9, lineHeight: 1.7 }}>
        {bean.flavors.join("　·　")}
      </div>
      {/* 價格色塊 */}
      <div style={{ display: "flex", gap: 10, marginTop: 14, maxWidth: 460 }}>
        <PriceBlock bg={C.halfLb} label="半磅熟豆 227g" value={bean.halfLb} />
        <PriceBlock bg={C.hangTag} label="耳掛包 8入" value={bean.hangTag} />
      </div>
    </div>
  );
}

function SectionHeader({ section, meta }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 2 }}>
      <span style={{ fontSize: 22, lineHeight: 1 }}>{meta.flag}</span>
      <div style={{ flexShrink: 0 }}>
        <div style={{ fontFamily: F.sans, fontSize: "clamp(20px,5.4vw,24px)", fontWeight: 900, color: C.primary, letterSpacing: "0.02em" }}>{section}</div>
        <div style={{ fontFamily: F.mono, fontSize: "clamp(10px,2.6vw,11px)", color: C.soft, letterSpacing: "0.14em", textTransform: "uppercase", marginTop: 2 }}>{meta.sub}</div>
      </div>
      <div style={{ flex: 1, height: 2, background: C.primary, opacity: 0.28, borderRadius: 2, marginTop: 4 }} />
    </div>
  );
}

// ─── SAFE COFFEE Logo（單色向量：雙咖啡豆 + 字標）───
// 兩顆豆左右傾斜相靠；寬幅 S 型負空間讓小尺寸仍有明確的咖啡辨識度
const BEAN_D = "M0,-20 C11,-20 18,-12 18,-1 C18,10 11,20 0,20 C-11,20 -18,11 -18,0 C-18,-11 -11,-20 0,-20 Z M-7,-17 C2,-12 7,-5 7,3 C7,10 3,15 -4,19 C0,14 2,10 2,4 C2,-4 -1,-11 -7,-17 Z";
function Logo({ height, color = C.primary, opacity = 1 }) {
  return (
    <svg viewBox="0 0 320 230" role="img" aria-label="SAFE COFFEE"
      style={{ height, width: "auto", color, opacity, display: "block" }}>
      <g>
        <path fill="currentColor" fillRule="evenodd" d={BEAN_D}
          transform="translate(132,55) rotate(-24) scale(1.55)" />
        <path fill="currentColor" fillRule="evenodd" d={BEAN_D}
          transform="translate(188,55) rotate(24) scale(1.55)" />
        <text x="160" y="155" textAnchor="middle" fill="currentColor" fontFamily="Arial, Helvetica, sans-serif" fontWeight="900" fontSize="74" letterSpacing="6">SAFE</text>
        <path d="M104 175 H145 M175 175 H216" fill="none" stroke="currentColor" strokeWidth="2" opacity="0.62" />
        <rect x="156.5" y="171.5" width="7" height="7" rx="1" fill="currentColor" transform="rotate(45 160 175)" />
        <text x="160" y="212" textAnchor="middle" fill="currentColor" fontFamily="Arial, Helvetica, sans-serif" fontWeight="700" fontSize="29" letterSpacing="13">COFFEE</text>
      </g>
    </svg>
  );
}

export default function App() {
  return (
    <div className="sc-page" style={{
      minHeight: "100vh", background: `${DECO_BG}, ${C.primaryDk}`,
      backgroundSize: "92px 92px, auto", display: "flex", justifyContent: "center",
    }}>
      {/* 米白紙卡 + 森林綠雙框 */}
      <div className="sc-card" style={{
        position: "relative", width: "100%", maxWidth: 900, background: C.paper,
        border: `2px solid ${C.primary}`,
        boxShadow: `0 0 0 5px ${C.paper}, 0 0 0 7px ${C.primary}, 0 30px 70px -24px rgba(0,0,0,0.55)`,
        borderRadius: 2,
      }}>
        <Corner pos="tl" /><Corner pos="tr" /><Corner pos="br" /><Corner pos="bl" />

        {/* Hero */}
        <header style={{ textAlign: "center", paddingBottom: 8 }}>
          <div style={{ display: "flex", justifyContent: "center" }}>
            <Logo height="clamp(92px,17vw,128px)" color={C.primary} />
          </div>
          <h1 style={{
            fontFamily: F.display, fontWeight: 700, color: C.primary, margin: "10px 0 4px",
            fontSize: "clamp(30px,7vw,52px)", lineHeight: 1.08, letterSpacing: "0.01em",
            textShadow: "2px 2px 0 rgba(184,146,42,0.22)",
          }}>
            2026 <span style={{ color: C.halfLb }}>V2</span> Coffee Menu
          </h1>
          <div style={{ fontFamily: F.serif, fontSize: "clamp(12px,3.4vw,14px)", color: "#8a7f66", letterSpacing: "0.14em" }}>
            精選單品咖啡豆 · Single Origin Selection
          </div>
          {/* 規格色彩圖例：磚紅＝半磅、森林綠＝耳掛 */}
          <div style={{
            display: "inline-flex", gap: 16, marginTop: 16, flexWrap: "wrap", justifyContent: "center",
          }}>
            {[{ bg: C.halfLb, t: "半磅熟豆 227g" }, { bg: C.hangTag, t: "耳掛包 8 包入" }].map(k => (
              <span key={k.t} style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
                <span style={{ width: 16, height: 16, borderRadius: 5, background: k.bg, flexShrink: 0 }} />
                <span style={{ fontFamily: F.sans, fontSize: "clamp(13px,3.6vw,15px)", fontWeight: 700, color: C.ink }}>{k.t}</span>
              </span>
            ))}
          </div>
          <Diamond />
        </header>

        {/* Sections */}
        <main>
          {SECTIONS.map(section => {
            const beans = BEANS.filter(b => b.section === section);
            const meta = SECTION_META[section];
            return (
              <section key={section} style={{ marginTop: 34 }}>
                <SectionHeader section={section} meta={meta} />
                <div style={{ marginTop: 6 }}>
                  {beans.map(bean => <BeanRow key={bean.id} bean={bean} />)}
                </div>
              </section>
            );
          })}

          {/* 訂購方式 */}
          <div style={{
            marginTop: 40, padding: "18px 22px", background: "rgba(58,90,64,0.06)",
            borderLeft: `4px solid ${C.primary}`, borderRadius: "0 6px 6px 0",
            fontFamily: F.serif, fontSize: "clamp(14px,3.8vw,15px)", color: "#5c5a4c", lineHeight: 1.9,
          }}>
            <div style={{ fontFamily: F.sans, fontWeight: 700, fontSize: "clamp(15px,4vw,16px)", color: C.primary, marginBottom: 3 }}>訂購方式</div>
            如需訂購請透過私訊聯繫。所有咖啡豆均為現烘出貨，建議於烘焙後 7–21 天內飲用風味最佳。
          </div>
        </main>

        {/* Footer */}
        <footer style={{ textAlign: "center", marginTop: 36, paddingTop: 22, borderTop: `1px solid ${C.line}` }}>
          <div style={{ display: "flex", justifyContent: "center" }}>
            <Logo height={58} color={C.primary} opacity={0.5} />
          </div>
          <div style={{ fontFamily: F.mono, fontSize: 10, color: "#a99", marginTop: 8, letterSpacing: "0.18em" }}>
            © 2026 SAFE COFFEE · ALL RIGHTS RESERVED
          </div>
        </footer>
      </div>
    </div>
  );
}
