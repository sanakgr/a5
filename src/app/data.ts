import { Injectable, signal } from '@angular/core';
export interface Place { id:number; name:string; region:string; country:string; lat:number; lon:number; mood:string; }
export interface Day { date:string; high:number; low:number; rain:number; wind:number; code:number; sunrise:string; sunset:string; }
export interface PackingItem { name:string; checked:boolean; }
export interface Trip { id:string; place:Place; date:string; activity:string; notes:string; done:boolean; packing?:PackingItem[]; packingSource?:string; }
export const ACTIVITIES = [{id:'general',label:'Any outdoor activity',target:72,tolerance:8,wind:12},{id:'hike',label:'Hiking',target:64,tolerance:9,wind:15},{id:'beach',label:'Beach day',target:80,tolerance:5,wind:10},{id:'city',label:'Sightseeing',target:70,tolerance:9,wind:15},{id:'picnic',label:'Picnic',target:74,tolerance:6,wind:9}];
export function packingItems(activity:string,day?:Day):string[] {
 const a=activity.toLowerCase();const items=['Water bottle','Charged phone','Snacks','Sunscreen'];
 if(/hik|trail|walk|climb/.test(a))items.push('Trail shoes','Offline trail map','First-aid kit');
 if(/beach|swim|surf/.test(a))items.push('Beach towel','Swimwear');
 if(/picnic/.test(a))items.push('Picnic blanket','Reusable utensils');
 if(/sight|museum|city/.test(a))items.push('Comfortable walking shoes');
 if(!day)items.push('Check the weather before leaving','Extra layer');
 else {if(day.low<55)items.push('Warm layer');if(day.low<35)items.push('Gloves and warm hat');if(day.high>=80)items.push('Sun hat','Extra drinking water');if(day.rain>=30)items.push('Rain jacket');if(day.wind>=18)items.push('Windbreaker');}
 return [...new Set(items)];
}
export const PLACES:Place[]=[
 {id:5322737,name:'Big Bear Lake',region:'California',country:'United States',lat:34.2439,lon:-116.9114,mood:'Mountain retreat'},
 {id:5364329,name:'Laguna Beach',region:'California',country:'United States',lat:33.5427,lon:-117.7854,mood:'Coastal escape'},
 {id:5360909,name:'Joshua Tree',region:'California',country:'United States',lat:34.1347,lon:-116.3131,mood:'Desert adventure'},
 {id:5391959,name:'San Diego',region:'California',country:'United States',lat:32.7157,lon:-117.1611,mood:'City & coast'},
 {id:5380668,name:'Palm Springs',region:'California',country:'United States',lat:33.8303,lon:-116.5453,mood:'Desert escape'},
 {id:5392952,name:'Santa Barbara',region:'California',country:'United States',lat:34.4208,lon:-119.6982,mood:'Coastal retreat'}];
export function weather(code:number):{icon:string;label:string} { if(code===0)return {icon:'☀',label:'Clear skies'};if(code<=2)return {icon:'⛅',label:'Partly cloudy'};if(code===3)return {icon:'☁',label:'Overcast'};if(code<=48)return {icon:'≋',label:'Fog'};if(code<=57)return {icon:'☂',label:'Drizzle'};if(code<=67)return {icon:'☂',label:'Rain'};if(code<=77)return {icon:'❄',label:'Snow'};if(code<=82)return {icon:'☂',label:'Showers'};if(code<=86)return {icon:'❄',label:'Snow showers'};return {icon:'ϟ',label:'Thunderstorms'}; }
export function score(d:Day,activity='general'):number { const p=ACTIVITIES.find(x=>x.id===activity)??ACTIVITIES[0];return Math.max(0,Math.min(100,Math.round(100-d.rain*.60-Math.max(0,Math.abs(d.high-p.target)-p.tolerance)*1.6-Math.max(0,d.wind-p.wind)*1.8-(d.code>=95?30:0)-(d.code>=71&&d.code<=77?20:0)))); }
export function best(days:Day[],activity='general'):Day { return [...days].sort((a,b)=>score(b,activity)-score(a,activity))[0]; }
export function localDate(offset=0):string {const d=new Date();d.setDate(d.getDate()+offset);return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;}
function read<T>(key:string,fallback:T):T {try {const value=localStorage.getItem(key);return value?JSON.parse(value):fallback;}catch{return fallback;}}
@Injectable({providedIn:'root'})
export class Store {
 readonly saved=signal<Place[]>(read('daytrip.saved.v1',[])); readonly trips=signal<Trip[]>(read('daytrip.trips.v1',[])); readonly celsius=signal<boolean>(read('daytrip.celsius.v1',false)); readonly contrast=signal<boolean>(read('daytrip.contrast.v1',false)); readonly sample=signal<boolean>(read('daytrip.sample.v1',false)); readonly notice=signal(''); readonly activity=signal<string>(read('daytrip.activity.v1','general')); readonly activities=ACTIVITIES;
 setActivity(value:string){if(!ACTIVITIES.some(a=>a.id===value))return;this.activity.set(value);this.persist('daytrip.activity.v1',value);}
 get activityLabel(){return ACTIVITIES.find(a=>a.id===this.activity())?.label??ACTIVITIES[0].label;}
 private persist<T>(key:string,value:T){try{localStorage.setItem(key,JSON.stringify(value));}catch{this.notice.set('Browser storage is unavailable. Changes will last only for this session.');}}
 toggleSaved(p:Place){const exists=this.isSaved(p);const next=exists?this.saved().filter(x=>x.id!==p.id):[...this.saved(),p];this.saved.set(next);this.notice.set(exists?`${p.name} removed from saved places.`:`${p.name} saved.`);this.persist('daytrip.saved.v1',next);}
 isSaved(p:Place){return this.saved().some(x=>x.id===p.id);}
 saveTrip(t:Trip){const exists=this.trips().some(x=>x.id===t.id);const next=exists?this.trips().map(x=>x.id===t.id?t:x):[...this.trips(),t];this.trips.set(next);this.notice.set(exists?'Trip updated.':'Trip added to your planner.');this.persist('daytrip.trips.v1',next);}
 deleteTrip(id:string){const next=this.trips().filter(t=>t.id!==id);this.trips.set(next);this.notice.set('Trip removed.');this.persist('daytrip.trips.v1',next);}
 toggleSample(){this.sample.update(x=>!x);this.persist('daytrip.sample.v1',this.sample());}
 toggleUnits(){this.celsius.update(x=>!x);this.persist('daytrip.celsius.v1',this.celsius());}
 toggleContrast(){this.contrast.update(x=>!x);this.persist('daytrip.contrast.v1',this.contrast());}
 temp(f:number){return `${Math.round(this.celsius()?(f-32)*5/9:f)}°${this.celsius()?'C':'F'}`;}
}
@Injectable({providedIn:'root'})
export class WeatherApi {
 private cache=new Map<string,{at:number;days:Day[]}>();
 private pending=new Map<string,Promise<Day[]>>();
 private async request(url:URL):Promise<Response>{
  let last:unknown;
  for(let attempt=0;attempt<3;attempt++){
   try {const r=await fetch(url,{signal:AbortSignal.timeout(10000)});if(r.ok)return r;if(r.status!==429&&r.status<500)throw new Error('HTTP '+r.status);last=new Error('HTTP '+r.status);}
   catch(e){last=e;if(e instanceof Error&&/^HTTP 4/.test(e.message)&&!e.message.includes('429'))throw e;}
   if(attempt<2)await new Promise<void>(resolve=>setTimeout(resolve,650*(attempt+1)));
  }
  throw last??new Error('Network unavailable');
 }
 async search(q:string):Promise<Place[]> {const url=new URL('https://geocoding-api.open-meteo.com/v1/search');url.search=new URLSearchParams({name:q,count:'8',language:'en',format:'json'}).toString();const r=await this.request(url);const data=await r.json();return (data.results??[]).map((x:any)=>({id:x.id,name:x.name,region:x.admin1??'',country:x.country??'',lat:x.latitude,lon:x.longitude,mood:'Explore somewhere new'}));}
 async forecast(p:Place,sample=false,force=false):Promise<Day[]> {if(sample)return this.example(p);const key=`${p.lat},${p.lon}`;const cached=this.cache.get(key);if(!force&&cached&&Date.now()-cached.at<300000)return cached.days;const running=this.pending.get(key);if(running)return running;const task=this.fetchForecast(p,key);this.pending.set(key,task);try{return await task;}finally{this.pending.delete(key);}}
 private async fetchForecast(p:Place,key:string):Promise<Day[]> {const url=new URL('https://api.open-meteo.com/v1/forecast');url.search=new URLSearchParams({latitude:String(p.lat),longitude:String(p.lon),daily:'weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,wind_speed_10m_max,sunrise,sunset',temperature_unit:'fahrenheit',wind_speed_unit:'mph',timezone:'auto',forecast_days:'7'}).toString();const r=await this.request(url);const data=await r.json();const d=data.daily;if(!d?.time?.length)throw Error('No forecast returned');const days:Day[]=d.time.map((date:string,i:number)=>({date,high:d.temperature_2m_max[i],low:d.temperature_2m_min[i],rain:d.precipitation_probability_max[i],wind:d.wind_speed_10m_max[i],code:d.weather_code[i],sunrise:d.sunrise[i],sunset:d.sunset[i]})).filter((x:Day)=>[x.high,x.low,x.rain,x.wind,x.code].every(Number.isFinite));if(!days.length)throw Error('Incomplete forecast');this.cache.set(key,{at:Date.now(),days});return days;}
 // Explicitly fictional data for offline demonstrations, never presented as live.
 private example(p:Place):Day[]{const base=p.name==='Big Bear Lake'?47:p.name==='Joshua Tree'?68:66;return Array.from({length:7},(_,i)=>({date:localDate(i),high:base+[0,3,5,2,-2,4,6][i],low:base-17+i%3,rain:[10,5,0,35,65,15,5][i],wind:[8,10,7,16,21,11,6][i],code:[2,0,0,3,61,2,0][i],sunrise:localDate(i)+'T06:45',sunset:localDate(i)+'T16:45'}));}
}
