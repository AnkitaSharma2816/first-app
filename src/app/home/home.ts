import { Component, inject, Inject, OnDestroy } from '@angular/core';
import { HousingLocation } from '../housing-location/housing-location';
import { HousinglocationInfo } from '../housinglocation';
import { Housing } from '../housing';
import { RouterLink } from '@angular/router';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-home',
  imports: [HousingLocation, AsyncPipe],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnDestroy {
  housingLocationList: Promise<HousinglocationInfo[]>;
  housingService: Housing = inject(Housing);
  filterLocationList!: HousinglocationInfo[];
  constructor() {
    this.housingLocationList = this.housingService.getHousingList();
  }
  filterList(text: string) {
    if (!text) {
      this.housingLocationList.then((list) => (this.filterLocationList = list));
    } else {
      this.housingLocationList.then((locationData) => {
        this.filterLocationList = locationData.filter((dd) =>
          dd.city.toLowerCase().includes(text.toLowerCase())
        );
        console.log(this.filterLocationList);
      });
      
      //.filter(item => item.city.toLowerCase().includes(text.toLowerCase())));
    }
  }
  ngOnDestroy(): void {
    // this.filterLocationList = []
  }
}
