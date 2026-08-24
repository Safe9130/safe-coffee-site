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

// ─── 設計 token（貼近品牌實體豆單：米白紙感 + 森林綠 + 紅價）───
const C = {
  paper:    "#F4EDDF",   // 米白紙背景
  paperDim: "#EBE1CD",   // 紙面陰影邊
  ink:      "#2B2A22",   // 墨黑（品名）
  green:    "#3A5A40",   // 森林綠（主色）
  greenDk:  "#2E4636",   // 深綠（外框背景）
  greenSoft:"#7C9A80",   // 淺綠（副標）
  red:      "#C0442E",   // 磚紅（價格）
  gold:     "#B8922A",   // 金（編號、點綴）
  line:     "rgba(58,90,64,0.28)",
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
      <path d="M3 3 V22 M3 3 H22" fill="none" stroke={C.green} strokeWidth="2" />
      <path d="M9 9 V17 M9 9 H17" fill="none" stroke={C.green} strokeWidth="1.4" />
      <circle cx="9" cy="9" r="1.6" fill={C.gold} />
    </svg>
  );
}

// 小型藝術裝飾分隔（金點 + 綠線）
function Diamond() {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 12, margin: "18px 0 4px" }}>
      <div style={{ width: 46, height: 1, background: C.line }} />
      <div style={{ width: 7, height: 7, transform: "rotate(45deg)", background: C.gold }} />
      <div style={{ width: 46, height: 1, background: C.line }} />
    </div>
  );
}

function ProcessBadge({ type, label }) {
  return (
    <span style={{
      background: PROCESS_COLORS[type], color: "#fff", fontSize: 10.5, fontWeight: 500,
      padding: "1px 8px", borderRadius: 3, fontFamily: F.sans, letterSpacing: "0.04em",
      whiteSpace: "nowrap",
    }}>{label}</span>
  );
}

function PriceCol({ bean }) {
  const Row = ({ label, value }) => (
    <div style={{ display: "flex", alignItems: "baseline", justifyContent: "flex-end", gap: 8 }}>
      <span style={{ fontSize: 10.5, color: "#8a7f66", fontFamily: F.mono, letterSpacing: "0.02em" }}>{label}</span>
      <span style={{ fontFamily: F.display, fontWeight: 600, fontSize: 20, color: C.red, lineHeight: 1.2, minWidth: 52, textAlign: "right" }}>${value}</span>
    </div>
  );
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 3, minWidth: 150 }}>
      <Row label="半磅 227g" value={bean.halfLb} />
      <Row label="耳掛 8入" value={bean.hangTag} />
    </div>
  );
}

function BeanRow({ bean }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "34px 1fr", gap: 6, padding: "16px 0", borderBottom: `1px solid ${C.line}` }}>
      <div style={{ fontFamily: F.display, fontSize: 17, fontWeight: 600, color: C.gold, lineHeight: 1.3 }}>{bean.no}</div>
      <div>
        {/* 品名 + 價格 */}
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "baseline", gap: "4px 16px" }}>
          <div style={{ fontFamily: F.sans, fontSize: 17, fontWeight: 700, color: C.ink, lineHeight: 1.35, flex: "1 1 260px" }}>{bean.name}</div>
          <PriceCol bean={bean} />
        </div>
        {/* 產地 + 處理法 */}
        <div style={{ display: "flex", alignItems: "center", gap: 9, marginTop: 7, flexWrap: "wrap" }}>
          <span style={{ fontSize: 11, color: C.green, fontFamily: F.mono, letterSpacing: "0.06em" }}>{bean.origin}</span>
          <ProcessBadge type={bean.processType} label={bean.process} />
        </div>
        {/* 風味 */}
        <div style={{ fontFamily: F.serif, fontSize: 13.5, color: "#5c5a4c", marginTop: 6, lineHeight: 1.6 }}>
          {bean.flavors.join("　·　")}
        </div>
      </div>
    </div>
  );
}

function SectionHeader({ section, meta }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 2 }}>
      <span style={{ fontSize: 22, lineHeight: 1 }}>{meta.flag}</span>
      <div style={{ flexShrink: 0 }}>
        <div style={{ fontFamily: F.sans, fontSize: 19, fontWeight: 900, color: C.green, letterSpacing: "0.02em" }}>{section}</div>
        <div style={{ fontFamily: F.mono, fontSize: 10, color: C.greenSoft, letterSpacing: "0.16em", textTransform: "uppercase", marginTop: 2 }}>{meta.sub}</div>
      </div>
      <div style={{ flex: 1, height: 2, background: C.green, opacity: 0.35, borderRadius: 2, marginTop: 4 }} />
    </div>
  );
}

// ─── SAFE COFFEE Logo（單色向量：SAFE COFFEE 字樣 + 3 顆咖啡豆）───
// 同一份 SVG 也存成 assets/safe-coffee-logo.svg 與 PNG，供標籤機黑白列印使用
const BEAN_D = "M0,-13 a9,13 0 1,0 0,26 a9,13 0 1,0 0,-26 Z M0,-8.5 C2.3,-3 2.3,3 0,8.5 C-2.3,3 -2.3,-3 0,-8.5 Z";
const BEAN_POS = ["translate(133,54) rotate(-24)", "translate(160,45)", "translate(187,54) rotate(24)"];
function Logo({ height, color = C.green, opacity = 1 }) {
  return (
    <svg viewBox="0 0 320 230" role="img" aria-label="SAFE COFFEE"
      style={{ height, width: "auto", color, opacity, display: "block" }}>
      <g fill="currentColor">
        {BEAN_POS.map((t, i) => <path key={i} fillRule="evenodd" d={BEAN_D} transform={t} />)}
        <text x="160" y="152" textAnchor="middle" fontFamily="Arial, Helvetica, sans-serif" fontWeight="900" fontSize="84" letterSpacing="3">SAFE</text>
        <text x="160" y="203" textAnchor="middle" fontFamily="Arial, Helvetica, sans-serif" fontWeight="700" fontSize="39" letterSpacing="12">COFFEE</text>
      </g>
    </svg>
  );
}

export default function App() {
  return (
    <div className="sc-page" style={{
      minHeight: "100vh", background: `${DECO_BG}, ${C.greenDk}`,
      backgroundSize: "92px 92px, auto", display: "flex", justifyContent: "center",
    }}>
      {/* 米白紙卡 + 森林綠雙框 */}
      <div className="sc-card" style={{
        position: "relative", width: "100%", maxWidth: 900, background: C.paper,
        border: `2px solid ${C.green}`,
        boxShadow: `0 0 0 5px ${C.paper}, 0 0 0 7px ${C.green}, 0 30px 70px -24px rgba(0,0,0,0.55)`,
        borderRadius: 2,
      }}>
        <Corner pos="tl" /><Corner pos="tr" /><Corner pos="br" /><Corner pos="bl" />

        {/* Hero */}
        <header style={{ textAlign: "center", paddingBottom: 8 }}>
          <div style={{ display: "flex", justifyContent: "center" }}>
            <Logo height="clamp(92px,17vw,128px)" color={C.green} />
          </div>
          <h1 style={{
            fontFamily: F.display, fontWeight: 700, color: C.green, margin: "10px 0 4px",
            fontSize: "clamp(30px,7vw,52px)", lineHeight: 1.08, letterSpacing: "0.01em",
            textShadow: "2px 2px 0 rgba(184,146,42,0.22)",
          }}>
            2026 <span style={{ color: C.red }}>V2</span> Coffee Menu
          </h1>
          <div style={{ fontFamily: F.serif, fontSize: 13, color: "#8a7f66", letterSpacing: "0.18em" }}>
            精選單品咖啡豆 · Single Origin Selection
          </div>
          {/* 規格價目說明 */}
          <div style={{
            display: "inline-flex", gap: 18, marginTop: 16, padding: "7px 20px",
            border: `1.5px solid ${C.red}`, borderRadius: 4, background: "rgba(192,68,46,0.05)",
            fontFamily: F.sans, fontSize: 13, fontWeight: 700, color: C.red, flexWrap: "wrap", justifyContent: "center",
          }}>
            <span>半磅熟豆 227g</span>
            <span style={{ color: C.line }}>/</span>
            <span>耳掛包 8 包入</span>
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
            borderLeft: `4px solid ${C.green}`, borderRadius: "0 6px 6px 0",
            fontFamily: F.serif, fontSize: 13.5, color: "#5c5a4c", lineHeight: 1.9,
          }}>
            <div style={{ fontFamily: F.sans, fontWeight: 700, color: C.green, marginBottom: 3 }}>訂購方式</div>
            如需訂購請透過私訊聯繫。所有咖啡豆均為現烘出貨，建議於烘焙後 7–21 天內飲用風味最佳。
          </div>
        </main>

        {/* Footer */}
        <footer style={{ textAlign: "center", marginTop: 36, paddingTop: 22, borderTop: `1px solid ${C.line}` }}>
          <div style={{ display: "flex", justifyContent: "center" }}>
            <Logo height={58} color={C.green} opacity={0.5} />
          </div>
          <div style={{ fontFamily: F.mono, fontSize: 10, color: "#a99", marginTop: 8, letterSpacing: "0.18em" }}>
            © 2026 SAFE COFFEE · ALL RIGHTS RESERVED
          </div>
        </footer>
      </div>
    </div>
  );
}
