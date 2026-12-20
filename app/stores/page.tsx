/* eslint-disable @next/next/no-html-link-for-pages -- Use native navigation: the deployed Vinext Link prefetch throws at runtime. */
import {db} from "@/lib/market";
import {unclaimedSeedStores} from "@/lib/seed-stores";

export const dynamic="force-dynamic";
export const metadata={
  title:"二手機店家怎麼找？實體門市與現場驗機資訊",
  description:"依地區尋找刊登二手機的實體店家與商品，聯絡門市確認指定實機、現場驗機、價格、庫存及書面售後條件。",
  alternates:{canonical:"/stores"}
};

type StoreSummary={id:string;name:string;city:string;address:string};

export default async function Page(){
  let rows:StoreSummary[];
  try{
    rows=(await db().prepare("SELECT id,name,city,address FROM stores ORDER BY created DESC LIMIT 500").all<StoreSummary>()).results;
  }catch(e){
    console.error(e);
    return <p className="notice error">店家資料暫時無法載入，請稍後再試。</p>;
  }

  return <>
    <section className="intro">
      <div>
        <span className="label">在地店家</span>
        <h1>找二手機店家，先依地區與刊登商品縮小範圍。</h1>
        <p>查看門市地址與商品資訊，再直接聯絡店家確認指定實機、現場驗機與售後條件。</p>
      </div>
    </section>
    <section className="panel" aria-labelledby="store-checklist">
      <h2 id="store-checklist">挑二手機店家，到店前先確認 4 件事</h2>
      <p>詢問指定商品是否仍在店、能否查看刊登照片中的實機、現場可測試哪些功能，以及保固期限與排除項目能否提供書面紀錄。</p>
      <p>建立候選名單時，不把搜尋排序、星等或評論數視為平台認證；用相同欄位比較地址、實際交易對象、指定商品、驗機範圍、總費用、付款方式及書面保固，缺少資料就標示待確認。</p>
      <p>保存店家頁網址與查詢日期；地址、電話、營業時間與服務可能變動，出發前仍要從店家最新公開資訊或直接聯絡重新核對，不沿用搜尋摘要中的舊資料。</p>
      <p className="muted">店家資料與商品由刊登者自行提供；有門市地址不等於每件商品都在現場。二手機王提供資訊媒合，不代收款，也不為所有商品提供統一保固。</p>
      <p style={{marginTop:16}}><a className="btn" href="/join">店家免費上架申請</a>　<a className="btn light" href="/sell">賣手機估價申請</a></p>
      <a className="news-read" href="/guides/used-phone-checklist">開啟現場驗機清單 →</a>　
      <a className="news-read" href="/guides/store-warranty">查看保固確認清單 →</a>　
      <a className="news-read" href="/guides/store-vs-private-seller">比較店家與個人賣家 →</a>　
      <a className="news-read" href="/kaohsiung">高雄買二手機？先看高雄專頁 →</a>
    </section>
    <div className="storelist">{rows.map(r=><a className="panel" href={`/stores/${r.id}`} key={r.id}>
      <span className="badge">{r.city}</span>
      <h2 style={{marginTop:15}}>{r.name}</h2>
      <p>{r.address}</p>
      <span className="arrow">查看店家商品 →</span>
    </a>)}{unclaimedSeedStores.map(r=><a className="panel" href={`/stores/${r.id}`} key={r.id}>
      <span className="badge">{r.city} {r.district}</span> <span className="badge">尚未認領</span>
      <h2 style={{marginTop:15}}>{r.name}</h2>
      <p>{r.address}</p>
      <p className="muted">{r.services.join("、")}</p>
      <span className="arrow">查看店家資訊 →</span>
    </a>)}</div>
    <p className="muted">標示「尚未認領」的店家頁，資料由公開資訊整理，待店家確認，不代表平台認證或合作關係。店家可透過<a href="/join" style={{color:"#1649e8",fontWeight:700}}>店家加入頁</a>認領此頁、刊登手機，或聯絡我們修正／移除資料。</p>
  </>;
}
