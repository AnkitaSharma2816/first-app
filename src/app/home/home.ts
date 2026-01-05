import { Component, inject, Inject, OnDestroy } from '@angular/core';
import { HousingLocation } from "../housing-location/housing-location";
import { HousinglocationInfo } from '../housinglocation';
import { Housing } from '../housing';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [HousingLocation],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnDestroy {
 housingLocationList: HousinglocationInfo[] = [];
housingService: Housing = inject(Housing);
filterLocationList: HousinglocationInfo[] =[];
  constructor() {
    this.housingLocationList = this.housingService.getHousingList();
  }
  filterList(text: string) {
   if(!text){
    this.filterLocationList = this.housingLocationList;
   } 
   else {
    this.filterLocationList = this.housingLocationList.filter(dd=>dd.city.toLowerCase().includes(text.toLowerCase()));
   }
  }
  ngOnDestroy(): void {
   this.filterLocationList = []
  }
}
