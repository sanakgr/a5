import { Component, Input, Output, EventEmitter, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Place, Day, Store, best, score, weather } from './data';
@Component({selector:'app-destination',standalone:true,imports:[DatePipe],template:`
<article class="destination panel">
  <div class="landscape" [class.mountain]="place.mood.includes('Mountain')" [class.desert]="place.mood.includes('Desert')" [class.city]="place.mood.includes('City')">
   <svg viewBox="0 0 320 130" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><circle cx="248" cy="30" r="22" fill="#ffe1a2"/><path d="M0 85L75 23 140 78 203 15 320 88V130H0Z" fill="currentColor" opacity=".45"/><path d="M0 101L50 72 113 95 165 52 227 93 320 65V130H0Z" fill="currentColor" opacity=".65"/><path d="M0 114Q100 80 175 111T320 102V130H0Z" fill="currentColor"/></svg>
   <span class="mood">{{place.mood}}</span><button class="heart" type="button" [attr.aria-label]="(store.isSaved(place)?'Unsave ':'Save ')+place.name" [attr.aria-pressed]="store.isSaved(place)" (click)="store.toggleSaved(place)">{{store.isSaved(place)?'♥':'♡'}}</button>
  </div>
  <div class="card-body"><div class="row-between"><div><h3>{{place.name}}</h3><p class="muted tiny">{{place.region || place.country}}</p></div>@if(days.length){<span class="weather-icon" aria-hidden="true">{{weather(days[0].code).icon}}</span>}</div>
  @if(days.length){<div class="row-between weather-summary"><span><strong class="temp">{{store.temp(days[0].high)}}</strong><span class="muted tiny"> / {{store.temp(days[0].low)}}</span></span><span class="tiny">{{weather(days[0].code).label}}</span></div><div class="best-strip"><span>Best day: <b>{{best(days).date | date:'EEE, MMM d'}}</b></span><b>{{score(best(days))}}/100</b></div>}
  @else {<p class="muted tiny forecast-placeholder">{{failed?'Forecast unavailable': 'Forecast loading…'}}</p>}
  <button class="secondary full" type="button" (click)="open.emit(place)">View 7-day forecast <span aria-hidden="true">↗</span></button></div>
</article>`})
export class DestinationCard { @Input({required:true}) place!:Place; @Input() days:Day[]=[]; @Input() failed=false; @Output() open=new EventEmitter<Place>(); store=inject(Store); weather=weather; best=best; score=score; }
