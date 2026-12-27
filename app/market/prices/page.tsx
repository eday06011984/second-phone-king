/* eslint-disable @next/next/no-html-link-for-pages -- Match /kaohsiung: native navigation avoids the deployed Vinext Link prefetch failure. */
import {origin} from "@/lib/site";
import {allListings,jsonld} from "@/lib/market";
export const dynamic="force-dynamic";
export const metadata={title:"二手機行情：熱門型號刊登價格帶（二手機王站內統計）",description:"二手機王依站內店家實際刊登即時彙整的二手機行情：同型號、同容量分組，列出刊登筆數與最低–最高刊登價。刊登價不是成交價，樣本不足的型號標示資料累積中。",alternates:{canonical:"/market/prices"}};
const faqs=[
["這裡的行情是怎麼算出來的？","本頁在每次載入時，即時彙整二手機王站內店家正在刊登中的商品，依品牌、型號與容量分組，計算每組的刊登筆數與最低–最高刊登價。沒有使用其他網站的價格，也不是成交紀錄。"],
["刊登價和成交價一樣嗎？","不一樣。刊登價是店家在商品頁標示的售價，實際成交價可能因機況、保固、配件或議價而不同。本頁適合用來掌握價格帶與比價起點，實際購買前請向店家確認現貨與最終總額。"],
["為什麼有些型號寫「資料累積中」？","同一型號同容量刊登不到 3 筆時，價格帶很容易被單一商品拉偏，本頁只列筆數、不列價格帶，並標示資料累積中。等刊登量足夠，價格帶會自動出現。"],
["同型號為什麼價格差這麼多？","二手機價格還會受外觀成色、電池健康度、維修紀錄與保固範圍影響。比價時先固定型號與容量，再把這些條件一起比較，不要只看最低價。做法見二手機比價指南。"],
["這個行情多久更新一次？","本頁是即時彙整：店家新增、下架或改價後，重新載入本頁就會反映最新刊登狀態。頁面上方有本次統計日期。"],
];
const fmt=(n:number)=>n.toLocaleString("zh-TW");
export default async function Page(){
 let rows:any[]=[];let error=false;
 try{rows=await allListings();}catch(e){console.error(e);error=true;}
 const priced=rows.filter(r=>Number.isFinite(r.price)&&r.price>0);
 const groups=new Map<string,{brand:string;model:string;storage:string;prices:number[]}>();
 for(const r of priced){const key=[r.brand,r.model,r.storage].join("|");const g=groups.get(key)??{brand:r.brand,model:r.model,storage:r.storage,prices:[]};g.prices.push(r.price);groups.set(key,g);}
 const list=[...groups.values()].sort((a,b)=>b.prices.length-a.prices.length||a.brand.localeCompare(b.brand)||a.model.localeCompare(b.model));
 const banded=list.filter(g=>g.prices.length>=3);
 const today=new Date().toLocaleDateString("zh-TW",{timeZone:"Asia/Taipei",year:"numeric",month:"long",day:"numeric"});
 const th={textAlign:"left" as const,padding:"10px 12px",borderBottom:"2px solid #dbe3f0",whiteSpace:"nowrap" as const};
 const td={padding:"10px 12px",borderBottom:"1px solid #edf0f5",verticalAlign:"top" as const};
 return <section className="content"><span className="label">二手機行情</span><h1>二手機行情：熱門型號刊登價格帶</h1>
 <p>想知道一支二手機大概賣多少，先看價格帶再比價。這一頁彙整的是二手機王站內店家<strong>正在刊登中</strong>的商品：同型號、同容量分組，列出刊登筆數與最低–最高刊登價，讓你先有行情概念，再到<a href="/market">二手機市場</a>逐筆比較機況、電池與保固。</p>
 <p className="notice">統計日期：{today}（台灣時間）。目前站內刊登共 {rows.length} 件，其中 {priced.length} 件有標價；可組成價格帶（同型號同容量 ≥ 3 筆）的共 {banded.length} 組。本頁數字為刊登價彙整，<strong>不是成交價</strong>。</p>
 <h2>熱門型號價格帶</h2>
 {error?<div className="notice error" role="alert">商品資料暫時無法載入，請稍後重新整理。</div>:<div style={{overflowX:"auto"}}><table style={{borderCollapse:"collapse",width:"100%",minWidth:560}}><thead><tr><th style={th}>型號</th><th style={th}>容量</th><th style={th}>刊登筆數</th><th style={th}>刊登價範圍（NT$）</th><th style={th}>狀態</th></tr></thead><tbody>{list.map(g=>{const enough=g.prices.length>=3;const low=Math.min(...g.prices);const high=Math.max(...g.prices);return <tr key={g.brand+g.model+g.storage}><td style={td}>{g.brand==="Apple"?g.model:`${g.brand} ${g.model}`}</td><td style={td}>{g.storage}</td><td style={td}>{g.prices.length} 筆</td><td style={td}>{enough?`${fmt(low)} ～ ${fmt(high)}`:"—"}</td><td style={td}>{enough?"價格帶":"資料累積中"}</td></tr>})}</tbody></table></div>}
 <h2>統計方法（先講清楚）</h2>
 <ul style={{paddingLeft:22,listStyle:"disc"}}>
 <li><strong>資料來源</strong>：二手機王站內店家自行刊登、目前狀態為刊登中的商品，本頁載入時即時彙整。本頁與<a href="/market">二手機市場</a>頁面上的「網路店家刊登價參考」是不同資料來源（該參考來自外部網路店家查核），兩者不要混在一起比。</li>
 <li><strong>分組方式</strong>：品牌＋型號＋容量。不同容量價格不同，不混算；128GB 和 256GB 分開看。</li>
 <li><strong>價格帶門檻</strong>：同組 ≥ 3 筆才列最低–最高價；1–2 筆只列筆數並標「資料累積中」，避免單一商品代表行情。</li>
 <li><strong>刊登價 ≠ 成交價</strong>：實際成交會受機況、電池、保固與議價影響，本頁只提供比價起點。</li>
 <li><strong>同價帶內還要比條件</strong>：外觀成色、電池健康度、維修紀錄與保固範圍不同，價格本來就會不同；比價方法見<a href="/guides/compare-used-phone-prices">二手機比價指南</a>，買之前先看<a href="/guides/where-to-buy-used-phones-safely">台灣買二手機哪裡安全</a>。</li>
 </ul>
 <h2>常見問題</h2>{faqs.map(([q,a])=><section key={q}><h3>{q}</h3><p>{a}</p></section>)}
 <p>有舊手機要賣？先<a href="/sell">填表申請估價</a>，價格合適再賣。</p>
 <script type="application/ld+json" dangerouslySetInnerHTML={{__html:jsonld({"@context":"https://schema.org","@type":"FAQPage","@id":origin+"/market/prices#faq",url:origin+"/market/prices",inLanguage:"zh-Hant",mainEntity:faqs.map(([q,a])=>({"@type":"Question",name:q,acceptedAnswer:{"@type":"Answer",text:a}}))})}}/>
 </section>;
}
