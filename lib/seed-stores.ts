import data from "@/content/seed-stores.json";
// 預建未認領店家頁種子資料。認領核對完成後的操作方式：把該店 claimed 改為 true，並在 claimedStoreId 填入店家認領後建立的店家頁 id（/stores/<id> 的 id）；未認領頁會 301 轉址到認領後頁面並從目錄與 sitemap 移除，避免重複頁。若認領後頁面尚未建立，claimedStoreId 留空，頁面改顯示「已認領」並移除認領按鈕。
export type SeedStore={id:string;name:string;city:string;district:string;address:string;phone:string;hours:string;services:string[];source:string;claimed?:boolean;claimedStoreId?:string};
export const seedStores=data as SeedStore[];
export const unclaimedSeedStores=seedStores.filter(s=>!s.claimed);
export const seedStore=(id:string)=>seedStores.find(s=>s.id===id);
