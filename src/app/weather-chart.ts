import { Component, Input, Output, EventEmitter, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Day, Store } from './data';
@Component({selector:'app-weather-chart',standalone:true,imports:[DatePipe],template:`
<section class="weather-chart" aria-label="Seven-day temperature trend">
 <div class="row-between"><h3>Temperature trend</h3><div class="chart-legend"><span>● High</span><span>○ Low</span></div></div>
 <svg viewBox="0 0 320 100" preserveAspectRatio="none" aria-hidden="true">
  <path d="M16 12H304M16 38H304M16 64H304M16 90H304" class="chart-gridline" fill="none"/>
  @if(days.length){<path [attr.d]="'M'+x(activeIndex)+' 7V94'" class="chart-selection" fill="none"/>
   <polyline [attr.points]="points('high')" fill="none" class="chart-high"/>
   <polyline [attr.points]="points('low')" fill="none" class="chart-low"/>
   @for(d of days;track d.date;let i=$index){<circle [attr.cx]="x(i)" [attr.cy]="y(d.high)" r="3" class="chart-high-dot"/><circle [attr.cx]="x(i)" [attr.cy]="y(d.low)" r="3" class="chart-low-dot"/>}
  }
 </svg>
 <div class="chart-days" [style.grid-template-columns]="'repeat('+days.length+', minmax(0,1fr))'">@for(d of days;track d.date){<button type="button" [class.chart-active]="selected===d.date" [attr.aria-pressed]="selected===d.date" [attr.aria-label]="(d.date|date:'EEEE, MMM d')+', high '+store.temp(d.high)+', low '+store.temp(d.low)" (click)="pick.emit(d)"><span>{{d.date|date:'EEE'}}</span><b>{{store.temp(d.high)}}</b><span>{{store.temp(d.low)}}</span></button>}</div>
</section>`})
export class WeatherChart { @Input() days:Day[]=[]; @Input() selected=''; @Output() pick=new EventEmitter<Day>();store=inject(Store);
 get activeIndex(){return Math.max(0,this.days.findIndex(d=>d.date===this.selected));}
 x(i:number){return 16+i*288/Math.max(1,this.days.length-1);}
 y(value:number){const min=Math.min(...this.days.map(d=>d.low))-3;const max=Math.max(...this.days.map(d=>d.high))+3;return 90-(value-min)*78/Math.max(1,max-min);}
 points(key:'high'|'low'){return this.days.map((d,i)=>this.x(i)+','+this.y(d[key])).join(' ');}
}
