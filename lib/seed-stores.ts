import data from "@/content/seed-stores.json";
export type SeedStore={id:string;name:string;city:string;district:string;address:string;phone:string;hours:string;services:string[];source:string};
export const seedStores=data as SeedStore[];
export const seedStore=(id:string)=>seedStores.find(s=>s.id===id);
