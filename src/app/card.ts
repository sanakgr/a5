import { Component, Input, Output, EventEmitter, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Place, Day, Store, best, score, weather } from './data';
@Component({selector:'app-destination',standalone:true,imports:[DatePipe],template:`
<article class="destination panel">
  <div class="landscape" [class.mountain]="place.mood.includes('Mountain')" [class.desert]="place.mood.includes('Desert')" [class.city]="place.mood.includes('City')">
   <svg viewBox="0 0 320 130" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <circle cx="248" cy="30" r="22" fill="#ffe1a2"/>
    @if(place.mood.includes('City')){
      <path d="M0 100H22V51H51V100H65V35H94V100H108V65H141V100H160V43H190V100H209V74H235V130H0Z" fill="currentColor" opacity=".65"/>
      <path d="M0 106Q80 94 160 108T320 102V130H0Z" fill="currentColor"/>
      <path d="M77 47v8m0 8v8m97-17v8m0 8v8" stroke="#fff" stroke-width="4" opacity=".65"/>
      <path d="M257 63v51m-22-30q22-33 44 0" stroke="currentColor" stroke-width="5" fill="none"/>
    }@else if(place.mood.includes('Coastal')){
      <path d="M0 63Q68 48 138 73T320 65V130H0Z" fill="currentColor" opacity=".35"/>
      <path d="M0 89Q77 70 153 92T320 83V130H0Z" fill="currentColor" opacity=".75"/>
      <path d="M0 106Q80 86 150 109T320 100" stroke="#f9f8ec" stroke-width="4" fill="none"/>
      <path d="M0 130L0 76Q73 85 118 130Z" fill="#ead6ad"/>
      <path d="M48 114Q52 90 41 64M41 64q-18-17-30-5m30 5q7-22 27-15m-27 15q18-6 31 8" stroke="#426d59" stroke-width="4" stroke-linecap="round" fill="none"/>
    }@else if(place.mood.includes('Desert')){
      <path d="M0 89L48 55H96L126 89 174 46H224L270 89 320 70V130H0Z" fill="currentColor" opacity=".45"/>
      <path d="M0 109Q70 83 164 108T320 93V130H0Z" fill="currentColor" opacity=".8"/>
      <path d="M65 119V70m0 21H49V78m16 24h18V88M263 117V80m0 18h-15V90" stroke="#56775c" stroke-width="7" stroke-linejoin="round" stroke-linecap="round" fill="none"/>
    }@else{
      <path d="M0 85L75 23 140 78 203 15 320 88V130H0Z" fill="currentColor" opacity=".45"/>
      <path d="M0 101L50 72 113 95 165 52 227 93 320 65V130H0Z" fill="currentColor" opacity=".65"/>
      <path d="M0 114Q100 80 175 111T320 102V130H0Z" fill="currentColor"/>
      <path d="M28 91l15-27 15 27H48v9H38v-9ZM267 91l15-34 15 34h-10v12h-10V91Z" fill="#234b3a"/>
    }
   </svg>
   <span class="mood">{{place.mood}}</span><button class="heart" type="button" [attr.aria-label]="(store.isSaved(place)?'Unsave ':'Save ')+place.name" [attr.aria-pressed]="store.isSaved(place)" (click)="store.toggleSaved(place)">{{store.isSaved(place)?'♥':'♡'}}</button>
  </div>
  <div class="card-body"><div class="row-between"><div><h3>{{place.name}}</h3><p class="muted tiny">{{place.region || place.country}}</p></div>@if(days.length){<span class="weather-icon" aria-hidden="true">{{weather(days[0].code).icon}}</span>}</div>
  @if(days.length){<div class="row-between weather-summary"><span><strong class="temp">{{store.temp(days[0].high)}}</strong><span class="muted tiny"> / {{store.temp(days[0].low)}}</span></span><span class="tiny">{{weather(days[0].code).label}}</span></div><div class="best-strip"><span>Best day: <b>{{best(days).date | date:'EEE, MMM d'}}</b></span><b>{{score(best(days))}}/100</b></div>}
  @else {<p class="muted tiny forecast-placeholder">{{failed?'Forecast unavailable · open to retry': 'Forecast loading…'}}</p>}
  <button class="secondary full" type="button" (click)="open.emit(place)">View 7-day forecast <span aria-hidden="true">↗</span></button></div>
</article>`})
export class DestinationCard { @Input({required:true}) place!:Place; @Input() days:Day[]=[]; @Input() failed=false; @Output() open=new EventEmitter<Place>(); store=inject(Store); weather=weather; best=(days:Day[])=>best(days,this.store.activity()); score=(day:Day)=>score(day,this.store.activity()); }
