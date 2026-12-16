"use client";
import {useState} from "react";

// 店家上架申請以 Google 表單收集，回應自動進試算表。
const FORM_RESPONSE_URL="https://docs.google.com/forms/d/1uZNy8kQMcI3P-6mABTUVtWCKpYW8R1aVmLxbNqtt-V8/formResponse";
const FORM_PUBLIC_URL="https://docs.google.com/forms/d/e/1FAIpQLSfM8CJJ2z80XG6AkeRJ795L6x3E3FkAuTRklntMDDoUIhOOzg/viewform";
const ENTRY={
  name:"entry.1738241622",
  city:"entry.2062612298",
  district:"entry.55276234",
  address:"entry.679701715",
  phone:"entry.734585546",
  line:"entry.119948931",
  instagram:"entry.983279990",
  types:"entry.386962405",
  intro:"entry.1150043422",
  contact:"entry.812937178",
};
// 必須與 Google 表單核取方塊選項完全一致。
const SERVICE_TYPES=["二手機買賣","手機收購","手機維修","配件","門號申辦","其他"];

export default function ApplyForm(){
  const [submitted,setSubmitted]=useState(false);
  const [sending,setSending]=useState(false);
  const [types,setTypes]=useState<string[]>([]);
  const toggleType=(t:string)=>setTypes(prev=>prev.includes(t)?prev.filter(x=>x!==t):[...prev,t]);
  const handleSubmit=(e:React.FormEvent<HTMLFormElement>)=>{
    e.preventDefault();
    const fd=new FormData(e.currentTarget);
    const pairs:[string,string][]=[
      [ENTRY.name,String(fd.get("name")??"")],
      [ENTRY.city,String(fd.get("city")??"")],
      [ENTRY.district,String(fd.get("district")??"")],
      [ENTRY.address,String(fd.get("address")??"")],
      [ENTRY.phone,String(fd.get("phone")??"")],
      [ENTRY.line,String(fd.get("line")??"")],
      [ENTRY.instagram,String(fd.get("instagram")??"")],
      [ENTRY.intro,String(fd.get("intro")??"")],
      [ENTRY.contact,String(fd.get("contact")??"")],
    ];
    types.forEach(t=>pairs.push([ENTRY.types,t]));
    setSending(true);
    // 用隱藏 iframe 原生表單 POST：手機瀏覽器不會像 fetch no-cors 那樣丟請求。
    const iframe=document.createElement("iframe");
    iframe.name="gform-join-target";
    iframe.style.display="none";
    document.body.appendChild(iframe);
    const form=document.createElement("form");
    form.method="POST";
    form.action=FORM_RESPONSE_URL;
    form.target="gform-join-target";
    pairs.forEach(([k,v])=>{
      const input=document.createElement("input");
      input.type="hidden";
      input.name=k;
      input.value=v;
      form.appendChild(input);
    });
    document.body.appendChild(form);
    form.submit();
    window.setTimeout(()=>{
      form.remove();
      iframe.remove();
      setSending(false);
      setSubmitted(true);
    },1500);
  };
  if(submitted)return <div className="empty"><h3>申請已送出</h3><p>我們收到後會與你核對店家資料與上架方式，請留意你留下的聯絡方式。也可以直接用上方「登入並建立店家」自行建立店家頁。</p></div>;
  return <form onSubmit={handleSubmit}>
    <div className="formgrid">
      <label className="field">店名 *<input name="name" required placeholder="例：○○通訊行"/></label>
      <label className="field">所在縣市 *<input name="city" required placeholder="例：高雄市"/></label>
      <label className="field">行政區<input name="district" placeholder="例：鳳山區"/></label>
      <label className="field">店家地址<input name="address" placeholder="例：高雄市○○區○○路 00 號"/></label>
      <label className="field">電話<input name="phone" type="tel" placeholder="例：07-000-0000 或 09xx-xxx-xxx"/></label>
      <label className="field">LINE ID<input name="line" placeholder="例：@xxxxxxx（客人聯絡用）"/></label>
      <label className="field">Instagram<input name="instagram" placeholder="例：https://www.instagram.com/yourshop"/></label>
      <label className="field">聯絡人姓名 *<input name="contact" required placeholder="例：王先生"/></label>
    </div>
    <fieldset className="field" style={{border:0,padding:0,margin:"18px 0 0"}}>
      <legend style={{fontSize:14,fontWeight:600,marginBottom:6}}>服務類型（可複選）</legend>
      <div style={{display:"flex",flexWrap:"wrap",gap:"8px 18px"}}>
        {SERVICE_TYPES.map(t=><label key={t} style={{display:"inline-flex",alignItems:"center",gap:6,fontWeight:400}}>
          <input type="checkbox" style={{width:"auto",margin:0}} checked={types.includes(t)} onChange={()=>toggleType(t)}/>{t}
        </label>)}
      </div>
    </fieldset>
    <label className="field" style={{marginTop:18}}>店家介紹<textarea name="intro" rows={4} placeholder="例：主營二手 iPhone 與手機維修，營業時間 10:00–21:00，可現場驗機。"/></label>
    <button className="btn" type="submit" disabled={sending} style={{marginTop:20}}>{sending?"送出中…":"送出上架申請"}</button>
    <p className="muted" style={{marginTop:12}}>表單無法送出時，<a href={FORM_PUBLIC_URL} target="_blank" rel="noopener noreferrer">點此直接填寫</a>。聯絡人資料僅供核對申請，不會公開顯示。</p>
  </form>;
}
