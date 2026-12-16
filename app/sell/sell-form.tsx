"use client";
import {useState} from "react";

// 賣手機估價申請以 Google 表單收集，回應自動進試算表。
const FORM_RESPONSE_URL="https://docs.google.com/forms/d/1gjXDxo1rFu4NgCibl2SME2eLUm5BYBLLuBgA2Us0B6w/formResponse";
const FORM_PUBLIC_URL="https://docs.google.com/forms/d/e/1FAIpQLScumUvmFPke1lFptx0pNm7Rihvt-CcWlk3KcSON60SPFIVC4A/viewform";
const ENTRY={
  model:"entry.224262838",
  capacity:"entry.1884934130",
  battery:"entry.948291825",
  condition:"entry.615613534",
  city:"entry.626766488",
  contact:"entry.1712414998",
  method:"entry.1949930309",
};
// 必須與 Google 表單單選選項完全一致。
const METHODS=["到店估價","線上先估價"];

export default function SellForm(){
  const [submitted,setSubmitted]=useState(false);
  const [sending,setSending]=useState(false);
  const handleSubmit=(e:React.FormEvent<HTMLFormElement>)=>{
    e.preventDefault();
    const fd=new FormData(e.currentTarget);
    const pairs:[string,string][]=[
      [ENTRY.model,String(fd.get("model")??"")],
      [ENTRY.capacity,String(fd.get("capacity")??"")],
      [ENTRY.battery,String(fd.get("battery")??"")],
      [ENTRY.condition,String(fd.get("condition")??"")],
      [ENTRY.city,String(fd.get("city")??"")],
      [ENTRY.contact,String(fd.get("contact")??"")],
      [ENTRY.method,String(fd.get("method")??"")],
    ];
    setSending(true);
    // 用隱藏 iframe 原生表單 POST：手機瀏覽器不會像 fetch no-cors 那樣丟請求。
    const iframe=document.createElement("iframe");
    iframe.name="gform-sell-target";
    iframe.style.display="none";
    document.body.appendChild(iframe);
    const form=document.createElement("form");
    form.method="POST";
    form.action=FORM_RESPONSE_URL;
    form.target="gform-sell-target";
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
  if(submitted)return <div className="empty"><h3>估價申請已送出</h3><p>專人會依你留下的聯絡方式與你確認機況並估價。實際收購價依現場檢測的機況、電池與外觀確認，線上估價僅供參考。</p></div>;
  return <form onSubmit={handleSubmit}>
    <div className="formgrid">
      <label className="field">手機品牌與型號 *<input name="model" required placeholder="例：iPhone 14 Pro"/></label>
      <label className="field">容量<input name="capacity" placeholder="例：256GB"/></label>
      <label className="field">電池健康度<input name="battery" placeholder="例：89%（不知道可留空）"/></label>
      <label className="field">所在縣市<input name="city" placeholder="例：高雄市"/></label>
      <label className="field">聯絡方式 *<input name="contact" required placeholder="電話或 LINE ID"/></label>
    </div>
    <fieldset className="field" style={{border:0,padding:0,margin:"18px 0 0"}}>
      <legend style={{fontSize:14,fontWeight:600,marginBottom:6}}>希望估價方式</legend>
      <div style={{display:"flex",flexWrap:"wrap",gap:"8px 18px"}}>
        {METHODS.map((m,i)=><label key={m} style={{display:"inline-flex",alignItems:"center",gap:6,fontWeight:400}}>
          <input type="radio" name="method" value={m} defaultChecked={i===0} style={{width:"auto",margin:0}}/>{m}
        </label>)}
      </div>
    </fieldset>
    <label className="field" style={{marginTop:18}}>外觀與功能狀況<textarea name="condition" rows={4} placeholder="例：螢幕無刮痕、邊框小傷、Face ID 正常、曾換過電池。已知瑕疵請照實填，估價會更準確。"/></label>
    <button className="btn" type="submit" disabled={sending} style={{marginTop:20}}>{sending?"送出中…":"送出估價申請"}</button>
    <p className="muted" style={{marginTop:12}}>表單無法送出時，<a href={FORM_PUBLIC_URL} target="_blank" rel="noopener noreferrer">點此直接填寫</a>。聯絡方式僅供估價聯繫使用。</p>
  </form>;
}
