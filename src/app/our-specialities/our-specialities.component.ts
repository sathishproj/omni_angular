import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { OurSpecialitiesService } from './our-specialities.service';

@Component({
  selector: 'app-our-specialities',
  templateUrl: './our-specialities.component.html',
  styleUrls: ['./our-specialities.component.css']
})
export class OurSpecialitiesComponent {
  selectedLocation: string = 'All';
  locations: string[] = ['Kothapet', 'Kukatpally', 'Nampally', 'Vizag', 'Kurnool'];


  specialties: any[] = [];


  // specialties = [
  //   { id: 1, name: 'Cardiology', icon: 'assets/our_specialities/Cardio_gray.svg', blue_icon: 'assets/our_specialities/Cardio_blue.svg', location: ['Kothapet', 'Nampally'] },
  //   { id: 2, name: 'ENT', icon: 'assets/our_specialities/ENT.svg', blue_icon: 'assets/our_specialities/ENT_blue.svg', location: ['Kukatpally', 'Vizag'] },
  //   { id: 3, name: 'General Medicine', icon: 'assets/our_specialities/general_medicine.svg', blue_icon: 'assets/our_specialities/Internal_medic_blue.svg', location: ['Kothapet', 'Kurnool', 'Vizag'] },
  //   { id: 4, name: 'General Surgery', icon: 'assets/our_specialities/General_Surgery.svg', blue_icon: 'assets/our_specialities/General_Surgery_blue.svg', location: ['Nampally', 'Kurnool'] },
  //   { id: 5, name: 'Gastroenterology', icon: 'assets/our_specialities/Gastro.svg', blue_icon: 'assets/our_specialities/Gastro_blue.svg', location: ['Vizag'] },
  //   { id: 6, name: 'Neurology', icon: 'assets/our_specialities/brain.svg', blue_icon: 'assets/our_specialities/brain_blue.svg', location: ['Kukatpally'] },
  //   { id: 7, name: 'Nephrology & Urology', icon: 'assets/our_specialities/Nephrology_Urology.svg', blue_icon: 'assets/our_specialities/Nephrology_Urology_blue.svg', location: ['Kothapet', 'Kurnool'] },
  //   { id: 8, name: 'Obstetrics & Gynaecology', icon: 'assets/our_specialities/Gynaecology.svg', blue_icon: 'assets/our_specialities/Gynaecology_blue.svg', location: ['Vizag', 'Nampally'] },
  //   { id: 9, name: 'Paediatrics', icon: 'assets/our_specialities/Paediatrics.svg', blue_icon: 'assets/our_specialities/Paediatrics_blue.svg', location: ['Kukatpally', 'Kurnool'] },
  //   { id: 10, name: 'Pulmonology', icon: 'assets/our_specialities/Pulmonology.svg', blue_icon: 'assets/our_specialities/Pulmonology_blue.svg', location: ['Kothapet'] },
  //   { id: 11, name: 'Psychiatry', icon: 'assets/our_specialities/Psychiatry.svg', blue_icon: 'assets/our_specialities/Psychiatry_blue.svg', location: ['Vizag'] },
  //   { id: 12, name: 'Osteopaedics & Sports Medicine', icon: 'assets/our_specialities/Orthopedic.svg', blue_icon: 'assets/our_specialities/Orthopedic_blue.svg', location: ['Kukatpally'] },
  //   { id: 13, name: 'Vascular Surgery', icon: 'assets/our_specialities/Vascular_Surgery.svg', blue_icon: 'assets/our_specialities/Vascular-Surgery_blue.svg', location: ['Nampally'] }
  // ];

  filteredSpecialties: any[] = [];


  constructor(private router: Router, private specialitiesService: OurSpecialitiesService) { }

  ngOnInit() {
    this.onGetspecialities()
  }
  onGetspecialities() {
    this.specialitiesService.getAllSpecialities().subscribe(
      res => {
        this.specialties = res?.SpecialtyData || [];
        console.log(this.specialties, 'specialties id checking..');

        console.log('All specialities:', this.specialties);
        this.filterByLocation(this.selectedLocation);
      },
      err => {
        console.error('Error:', err);
      }
    );
  }


  filterByLocation(location: string) {
    this.selectedLocation = location;
    this.filteredSpecialties = location === 'All'
      ? this.specialties
      : this.specialties.filter(s => s.location.includes(location));
  }

  goToDetails(obj: any) {
    console.log('obj..', obj);
    this.router.navigate(['/our-specialities-details'], {
      queryParams: {
        selected_obj: JSON.stringify(obj)
      }
    });

  }
}
