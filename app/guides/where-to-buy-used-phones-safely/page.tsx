/* eslint-disable @next/next/no-html-link-for-pages -- Match /kaohsiung: native navigation avoids the deployed Vinext Link prefetch failure. */
import {origin} from "@/lib/site";
import {jsonld} from "@/lib/market";
export const metadata={title:"台灣買二手機哪裡安全？四種管道比較與驗機重點",description:"在台灣買二手機哪裡比較安全？先講結論，再比較平台刊登店家、實體店家直購、個人賣家面交與電商認證二手機四種管道的優點、風險、保固與驗機方式，附付款前驗機清單。",alternates:{canonical:"/guides/where-to-buy-used-phones-safely"}};
const faqs=[
["台灣買二手機哪裡最安全？","沒有哪個管道絕對安全，差別在你能不能在付款前完成驗機、確認帳號解除，並拿到書面保固與交易憑證。能現場驗機、條件寫清楚的管道，風險相對可控；關鍵資料拿不到時，不管向誰買都先不要交易。"],
["買二手機一定要現場驗機嗎？","強烈建議。螢幕觸控、相機、通話、充電與帳號啟用都要實機操作才準。遠距購買時，至少要求同一支手機的實拍影片、序號核對與可保存的交易紀錄，並確認退換條件。"],
["電商認證二手機跟店家賣的有什麼不同？","認證二手機通常由平台或合作廠商檢測分級後販售，流程與售後由平台規範；店家販售則由各店家自行訂定檢測、保固與退換條件。兩者都要看實際條款：保固由誰提供、期限多久、哪些情況排除。"],
["跟個人賣家買二手機要注意什麼？","先確認手機所有權與來源、序號或 IMEI、帳號是否解除；面交選公開場所，帶自己的 SIM 卡與充電設備，確認能由自己完成啟用再付款，不預付不明訂金。"],
["二手機王在交易裡扮演什麼角色？","二手機王是刊登與資訊平台：店家在平台刊登商品，買家直接聯絡店家確認實機、庫存與保固後交易。平台不代收款、不提供款項代管，也不替所有店家提供統一保固。"],
];
const channels=[
["平台刊登的實體店家（如二手機王）","先在線上比價、看機況欄位，再到店現場驗機","價格與店家資訊可先線上比較；保固與退換依各店家條款","店家品質不一，刊登資訊需再向店家核對現貨與條件","店家提供（依各店家書面條款）","到店依驗機清單逐項測試"],
["實體店家直購（通訊行、二手機專賣店）","直接到店看實機、現場議價","有固定店面與售後窗口，問題找得到人","價格資訊較不透明，需多跑幾家或先線上查行情","店家提供（逐店確認期限與範圍）","現場驗機，交機條件寫進交易紀錄"],
["個人賣家面交（社團、拍賣平台）","約公開場所面交，一手交錢一手交機","有機會談到較低價格，賣家能說明原使用情況","身分與來源較難驗證，通常沒有保固與售後","通常無保固","務必當場完成驗機與帳號啟用再付款"],
["電商認證二手機（平台認證專區）","線上下單，依平台流程出貨與售後","有平台檢測分級與售後規範，流程標準化","看不到實機，分級標準依各平台定義；價格通常較固定","平台或合作廠商提供（依平台規範）","收貨後依平台期限檢查功能與外觀"],
];
const th={textAlign:"left" as const,padding:"10px 12px",borderBottom:"2px solid #dbe3f0",whiteSpace:"nowrap" as const};
const td={padding:"10px 12px",borderBottom:"1px solid #edf0f5",verticalAlign:"top" as const};
export default function Page(){return <article className="content article"><a className="crumb" href="/guides">購機指南 ／ 安心購機</a><h1>台灣買二手機哪裡安全？四種管道比較與驗機重點</h1>
<p><strong>先講結論：在台灣買二手機，安全與否不取決於管道名稱，而取決於三件事——付款前能不能現場驗機、帳號能不能由你自己解除並完成啟用、保固與交易條件有沒有寫成書面紀錄。</strong>做到這三件事，平台刊登店家、實體店家、個人面交、電商認證二手機都可以買；做不到，再有名的管道也先不要交易。</p>
<h2>四種買二手機管道比較</h2>
<div style={{overflowX:"auto"}}><table style={{borderCollapse:"collapse",width:"100%",minWidth:680}}><thead><tr><th style={th}>管道</th><th style={th}>交易方式</th><th style={th}>優點</th><th style={th}>主要風險</th><th style={th}>保固</th><th style={th}>驗機方式</th></tr></thead><tbody>{channels.map(r=><tr key={r[0]}>{r.map((c,i)=><td style={td} key={i}>{i===0?<b>{c}</b>:c}</td>)}</tr>)}</tbody></table></div>
<p>這張表只列一般性差異，不評比任何單一平台或店家；實際條件以交易當下對方提供的書面條款為準。想先掌握行情再談價格，先看<a href="/market/prices">二手機行情價格帶</a>，再到<a href="/market">二手機市場</a>逐筆比較。</p>
<h2>付款前驗機清單（摘要）</h2>
<ol>
<li><b>核對身分</b>：型號、容量、顏色、序號或 IMEI 與商品頁一致，照片是這一支手機的實拍。</li>
<li><b>功能逐項測</b>：螢幕觸控、相機、喇叭、麥克風、充電、按鍵、Face ID／指紋、Wi-Fi、藍牙與 SIM 卡通話。</li>
<li><b>電池與維修紀錄</b>：看電池健康度與系統維修提示，問清楚是否換過電池或零件、是否泡水。</li>
<li><b>帳號解除</b>：賣方解除 iCloud／Google 帳號與尋找功能，能由你自己完成啟用再付款。</li>
<li><b>保固寫清楚</b>：保固提供者、期限、範圍、排除條件與送修方式，寫進可保存的交易紀錄。</li>
</ol>
<p>完整版見<a href="/guides/used-phone-checklist">二手機驗機清單：買二手機前先確認這 8 件事</a>；在高雄交易可搭配<a href="/kaohsiung">高雄二手機買賣、收購與驗機專頁</a>；店家與個人賣家的取捨見<a href="/guides/store-vs-private-seller">二手機店家跟個人賣家怎麼選</a>。</p>
<h2>常見問題</h2>{faqs.map(([q,a])=><section key={q}><h3>{q}</h3><p>{a}</p></section>)}
<p><a className="btn light" href="/market">開始找二手機 →</a></p>
<script type="application/ld+json" dangerouslySetInnerHTML={{__html:jsonld({"@context":"https://schema.org","@graph":[{"@type":"Article",headline:"台灣買二手機哪裡安全？四種管道比較與驗機重點",description:"比較平台刊登店家、實體店家直購、個人賣家面交與電商認證二手機四種管道的優點、風險、保固與驗機方式。",mainEntityOfPage:origin+"/guides/where-to-buy-used-phones-safely",author:{"@type":"Organization",name:"二手機王",url:origin+"/about"},inLanguage:"zh-Hant",publisher:{"@id":origin+"/#organization"}},{"@type":"FAQPage","@id":origin+"/guides/where-to-buy-used-phones-safely#faq",mainEntity:faqs.map(([q,a])=>({"@type":"Question",name:q,acceptedAnswer:{"@type":"Answer",text:a}}))}]})}}/>
</article>}
