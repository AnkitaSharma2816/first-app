import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Housing } from '../housing';
import { HousinglocationInfo } from '../housinglocation';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { email } from '@angular/forms/signals';

@Component({
  selector: 'app-details',
  imports: [ReactiveFormsModule],
  templateUrl: './details.html',
  styleUrl: './details.css',
})
export class Details {
  route: ActivatedRoute = inject(ActivatedRoute);
  housingLocationId = -1;
  housingService: Housing = inject(Housing);
  housingLocation?: HousinglocationInfo | null;
  constructor() {
   const housingLocationId = parseInt(this.route.snapshot.params['id'], 10);
    this.housingService.getHousingLocationById(housingLocationId).then((housingLocation) => {
      this.housingLocation = Array.isArray(housingLocation) ? housingLocation[0] : housingLocation;
      //this.changeDetectorRef.markForCheck();
    });
  }
  applyForm : FormGroup = new FormGroup({
    firstName: new FormControl(''),
    lastName: new FormControl(''),
    email: new FormControl('')
  })

  submitApplication() {
    if(this.applyForm.invalid){
      console.log('error')
    } else {
      this.housingService.submitForm(this.applyForm.controls['firstName'].value,this.applyForm.controls['firstName'].value,
        this.applyForm.controls['email'].value
      )
    }
  }
}
