import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {relatedGuideSlugs,newsGuideSlugs,relatedGuides,newsGuides,relatedNews} from '../lib/topical-links.ts';
const read=path=>readFileSync(new URL('../'+path,import.meta.url),'utf8');
const knowledge=JSON.parse(read('content/knowledge.json'));
const market=read('lib/market.ts');
const guides=[...knowledge,...Array.from(market.matchAll(/slug:"([^"]+)",title:"([^"]+)"/g),m=>({slug:m[1],title:m[2]}))];
const news=JSON.parse(read('content/news.json'));
const valid=new Set(guides.map(g=>g.slug));

test('every guide has an explicit topical relationship with valid unique non-self targets',()=>{
 assert.ok(guides.length>=9);
 assert.deepEqual(Object.keys(relatedGuideSlugs).sort(),[...valid].sort());
 for(const [slug,targets] of Object.entries(relatedGuideSlugs)){
  assert.equal(new Set(targets).size,targets.length);
  for(const target of targets){assert.ok(valid.has(target),target);assert.notEqual(slug,target);}
 }
});
test('guide selection follows editorial order and does not mutate inputs',()=>{
 const snapshot=JSON.stringify(guides);
 const selected=relatedGuides('store-warranty',guides);
 assert.deepEqual(selected.map(g=>g.slug),relatedGuideSlugs['store-warranty']);
 assert.equal(JSON.stringify(guides),snapshot);
});
test('fallback skips missing, duplicate and self targets and only returns available guides',()=>{
 const available=[{slug:'store-warranty',title:'Warranty'},{slug:'only-other',title:'Other'},{slug:'only-other',title:'Other'}];
 assert.deepEqual(relatedGuides('store-warranty',available).map(g=>g.slug),['only-other']);
 assert.deepEqual(relatedGuides('new-guide',available).map(g=>g.slug),['store-warranty','only-other']);
 assert.deepEqual(relatedGuides('new-guide',[]),[]);
});
test('every explicit news relationship points from a real article to valid unique guides',()=>{
 const slugs=new Set(news.map(n=>n.slug));
 for(const [slug,targets] of Object.entries(newsGuideSlugs)){
  assert.ok(slugs.has(slug),slug);assert.equal(new Set(targets).size,targets.length);
  for(const target of targets)assert.ok(valid.has(target),target);
  assert.deepEqual(newsGuides(slug,guides).map(g=>g.slug),targets);
 }
});
test('unknown news does not acquire guessed topical recommendations',()=>{
 assert.deepEqual(newsGuides('unreviewed-topic',guides),[]);
 assert.deepEqual(newsGuides('one-ui-9-used-galaxy-update',[]),[]);
});
test('related news prioritizes category then preserves existing order without self/duplicates',()=>{
 const current={slug:'current',category:'phone'};
 const available=[{slug:'other',category:'pc'},current,{slug:'related',category:'phone'},{slug:'related',category:'phone'},{slug:'third',category:'pc'},{slug:'fourth',category:'pc'}];
 const snapshot=JSON.stringify(available);
 assert.deepEqual(relatedNews(current,available).map(n=>n.slug),['related','other','third']);
 assert.equal(JSON.stringify(available),snapshot);
 assert.deepEqual(relatedNews(current,[current]),[]);
});
test('news CTA goes directly to marketplace and page templates emit native anchor hrefs',()=>{
 const page=read('app/news/[slug]/page.tsx');
 assert.match(page,/<a className="btn" href="\/market">找二手機<\/a>/);
 assert.doesNotMatch(page,/<a className="btn" href="\/">找二手機<\/a>/);
 assert.match(page,/<a href=\{"\/guides\/"\+g\.slug\}>\{g\.title\}<\/a>/);
 assert.match(page,/relatedNews\(n,news\)/);
 const guide=read('app/guides/[slug]/page.tsx');
 assert.match(guide,/relatedGuides\(slug,\[\.\.\.knowledge,\.\.\.guides\]\)/);
 assert.match(guide,/<a href=\{'\/guides\/'\+x\.slug\}>\{x\.title\}<\/a>/);
});

test('used-phone buying answer links directly to the store directory',()=>{
 const page=read('app/used-phones/page.tsx');
 assert.match(page,/\["二手機哪裡買？",[^\n]+"\/stores", "查看店家地址與聯絡方式"\]/);
 assert.match(page,/<h2 id="buying-channels">中古手機哪裡買？先比較購買管道<\/h2>/);
});

test('used-phone recommendation answer preserves q02 and a comparison path',()=>{
 const page=read('app/used-phones/page.tsx');
 assert.match(page,/\["二手機推薦怎麼選？","先訂出包含已確認電池、配件或維修支出的總預算[^\n]+"\/guides\/compare-used-phone-prices", "建立同條件比較表"\]/);
 assert.match(page,/熱門、保值或 CP 值標籤不能代替實機核對/);
});

test('used-phone platform answer links directly to current listings',()=>{
 const page=read('app/used-phones/page.tsx');
 assert.match(page,/\["二手手機推薦平台怎麼選？",[^\n]+"\/market", "查看店家刊登商品"\]/);
 assert.match(page,/平台被推薦、商品數量多或有搜尋功能，不代表每件手機都由平台檢測/);
});

test('used iPhone buying answer links directly to Apple listings',()=>{
 const page=read('app/used-phones/page.tsx');
 assert.match(page,/\["二手 iPhone 哪裡買？","先從可篩選 Apple 品牌的實際刊登建立候選清單[^\n]+"\/brands\/Apple", "查看二手 iPhone 刊登"\]/);
});

test('used iPhone price answer links directly to the comparison guide',()=>{
 const page=read('app/used-phones/page.tsx');
 assert.match(page,/\["二手 iPhone 價格怎麼比較？",[^\n]+"\/guides\/compare-used-phone-prices", "閱讀 iPhone 價格比較方法"\]/);
 assert.match(page,/店家刊登價、個人賣價、回收／舊換新價和實際成交價用途不同，不能混在一起/);
});

test('Samsung buying answer links directly to Samsung listings',()=>{
 const page=read('app/used-phones/page.tsx');
 assert.match(page,/\["Samsung 二手機哪裡買？",[^\n]+"\/brands\/Samsung", "查看 Samsung 二手機刊登"\]/);
 assert.match(page,/若為 Z 系列，再檢查摺疊處與轉軸/);
 assert.match(page,/確認 Google、Samsung 帳號與裝置管理已解除/);
});

test('used-phone selection answer links directly to the inspection checklist',()=>{
 const page=read('app/used-phones/page.tsx');
 assert.match(page,/\["二手機怎麼挑？",[^\n]+"\/guides\/used-phone-checklist", "開啟二手機挑選與驗機清單"\]/);
 assert.match(page,/確認前機主已解除 iCloud 或 Google 帳號且手機可正常重置/);
});

test('used-phone buying precautions use the fixed query and link to the checklist',()=>{
 const page=read('app/used-phones/page.tsx');
 assert.match(page,/\["買二手機注意事項",[^\n]+"\/guides\/used-phone-checklist", "開啟購買注意事項與驗機清單"\]/);
 assert.match(page,/請賣方解除 iCloud、Google 帳號及裝置管理並確認可正常重置/);
 assert.doesNotMatch(page,/買二手機有哪些注意事項？/);
});

test('used-phone inspection checklist uses the fixed query and links to the full guide',()=>{
 const page=read('app/used-phones/page.tsx');
 assert.match(page,/\["二手機驗機清單",[^\n]+"\/guides\/used-phone-checklist", "查看完整二手機驗機清單"\]/);
 assert.match(page,/請賣方解除 iCloud、Google 帳號及裝置管理，確認手機可以重置與重新啟用/);
 assert.match(page,/記下已測、未測與異常項目/);
});

test('used-phone battery answer uses the fixed query and links to the condition guide',()=>{
 const page=read('app/used-phones/page.tsx');
 assert.match(page,/\["二手機電池健康度怎麼看",[^\n]+"\/guides\/battery-and-condition", "查看電池與機況檢查方法"\]/);
 assert.match(page,/找不到百分比時不要自行推定/);
 assert.match(page,/現場測試充電、耗電、發熱、突然關機與機身是否膨脹/);
 assert.match(page,/未提供或無法驗證的資訊標示待確認/);
});

test('used-phone warranty answer uses the fixed query and links to the warranty guide',()=>{
 const page=read('app/used-phones/page.tsx');
 assert.match(page,/\["二手機保固要注意什麼",[^\n]+"\/guides\/store-warranty", "查看保固確認清單"\]/);
 assert.match(page,/先分清楚由原廠、賣家或第三方維修商負責/);
 assert.match(page,/檢測、人工、零件、運送是否另收費/);
 assert.match(page,/未提供的期限或項目標示待確認/);
});

test('used-phone grade answer uses the fixed query and separates grade from condition',()=>{
 const page=read('app/used-phones/page.tsx');
 assert.match(page,/\["二手機 A 級 B 級差在哪",[^\n]+"\/guides\/battery-and-condition", "查看成色、電池與機況核對方法"\]/);
 assert.match(page,/沒有全市場一致的成色、功能或電池門檻/);
 assert.match(page,/不能因為標示 A 級就推定電池較好或從未維修/);
 assert.match(page,/未提供的項目標示待確認/);
});

test('store-versus-private answer uses the fixed query and preserves decision evidence',()=>{
 const page=read('app/used-phones/page.tsx');
 assert.match(page,/\["二手機店家跟個人賣家怎麼選",[^\n]+"\/guides\/store-vs-private-seller", "比較店家與個人賣家"\]/);
 assert.doesNotMatch(page,/二手機店家跟個人賣家怎麼選？/);
 assert.match(page,/店家不代表每件商品都經過相同檢測或有統一保障/);
 assert.match(page,/把賣家的機況與售後承諾留在可保存的文字紀錄/);
});

test('onsite inspection store answer uses the fixed query and links to current stores',()=>{
 const page=read('app/used-phones/page.tsx');
 assert.match(page,/\["如何找可以現場驗機的二手機店",[^\n]+"\/stores", "查看店家地址與聯絡方式"\]/);
 assert.match(page,/先約定驗機在付款前完成/);
 assert.match(page,/地址與店家頁只代表聯絡線索，不等於商品在店或店家已同意完整驗機/);
 const stores=read('app/stores/page.tsx');
 assert.match(stores,/是否需預約、能否查看刊登照片中的實機、付款前可測試哪些功能/);
 assert.match(stores,/有門市地址不等於每件商品都在現場，也不代表店家已同意完整驗機/);
 assert.match(stores,/href="\/guides\/used-phone-checklist"/);
});

test('free listing answer uses the fixed query and states the current scope',()=>{
 const page=read('app/used-phones/page.tsx');
 assert.match(page,/\["二手機免費刊登平台",[^\n]+"\/join", "了解店家免費刊登方案"\]/);
 assert.match(page,/本站不是個人賣家的刊登方案/);
 assert.match(page,/免費是指目前的刊登費/);
 assert.match(page,/成交或金流費、提領、運送與加值曝光/);
 assert.doesNotMatch(page,/通訊行可以免費刊登二手機嗎？/);
});

test('store listing guide uses the fixed merchant query and links to the seller dashboard',()=>{
 const page=read('app/join/page.tsx');
 assert.match(page,/<h2>通訊行如何刊登二手機<\/h2>/);
 assert.doesNotMatch(page,/通訊行如何刊登二手機？依後台完成三步驟/);
 assert.match(page,/依店家後台完成三步驟；刊登前先準備門市公開資料、單支手機的真實機況與實拍照片/);
 assert.match(page,/<a href="\/seller">店家後台<\/a>/);
 assert.match(page,/電池健康度不知道可留空，不要填猜測數字/);
});

test('store exposure guide uses the fixed query and verifiable sharing links',()=>{
 const page=read('app/join/page.tsx');
 assert.match(page,/<h2>二手機店家如何增加網路曝光<\/h2>/);
 assert.doesNotMatch(page,/二手機店家如何增加網路曝光？先整理真實資料與分享入口/);
 assert.match(page,/先整理真實資料與分享入口。先刊登有現貨、資訊完整的商品/);
 assert.match(page,/<a href="\/stores">店家列表<\/a>/);
 assert.match(page,/不把曝光、點擊、詢問或到店其中一項直接當成成交/);
 assert.match(page,/href="https:\/\/support\.google\.com\/business\/answer\/3474122\?hl=zh-Hant"/);
});

test('store warranty comparison answer uses the fixed query and safe fields',()=>{
 const page=read('app/used-phones/page.tsx');
 assert.match(page,/\["哪裡可以比較二手機店家保固",[^\n]+"\/guides\/store-warranty", "建立店家保固比較表"\]/);
 assert.match(page,/保固提供者、起算日與期限、承保項目、排除條件、檢測／人工／零件／運送費/);
 assert.match(page,/沒有提供的欄位標示待確認/);
 assert.match(page,/不是全市場保固排名，也不替所有店家提供統一保固/);
});

test('seller question answer uses the fixed query and preserves safe verification fields',()=>{
 const page=read('app/used-phones/page.tsx');
 assert.match(page,/\["二手機購買前要問賣家什麼",[^\n]+"\/guides\/used-phone-checklist", "查看提問與驗機清單"\]/);
 assert.match(page,/手機來源與購買證明/);
 assert.match(page,/完整識別碼留到面交或交機時核對，避免公開傳送/);
 assert.match(page,/電池、摔落或進水、維修與零件更換、各項功能、帳號或裝置管理限制/);
 assert.match(page,/沒有提供的資料標示待確認/);
 assert.match(page,/口頭說明請留在可保存的商品或交易紀錄/);
});


test('keyboard navigation bypasses the shared header and focuses a unique main landmark',()=>{
 const layout=read('app/layout.tsx');
 assert.match(layout, /<body><a className="skip-link" href="#main-content">跳至主要內容<\/a><header>/);
 assert.match(layout, /<main id="main-content" tabIndex=\{-1\} className="wrap">/);
 assert.equal((layout.match(/id="main-content"/g)||[]).length,1);
 const css=read('app/globals.css');
 assert.match(css,/\.skip-link:focus\{transform:translateY\(0\)/);
});

test('search exposes selection and result changes and offers buyers a filter recovery action',()=>{
 const market=read('app/marketplace.tsx');
 assert.match(market,/aria-pressed=\{brand===b\}/);
 assert.match(market,/role="status" aria-live="polite" aria-atomic="true"/);
 assert.match(market,/const clearFilters=\(\)=>\{setBrand\('全部品牌'\);setCity\('全部地區'\);setBudget\('不限預算'\);setQuery\(''\)\}/);
 assert.equal((market.match(/onClick=\{clearFilters\}/g)||[]).length,2);
 assert.match(market,/rows.length\?<button type="button" className="btn light" onClick=\{clearFilters\}>清除篩選，查看全部商品/);
 assert.doesNotMatch(market,/rows.length\?'我要刊登商品'/);
});
