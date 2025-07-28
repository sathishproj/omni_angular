import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { DoctordetailsService } from '../doctordetails.service';

@Component({
  selector: 'app-our-doctors',
  templateUrl: './our-doctors.component.html',
  styleUrls: ['./our-doctors.component.css']
})
export class OurDoctorsComponent {
  allDoctorData: any[] = [];
  doctors: any[] = [];
  selectedLocation = '';
  selectedSpeciality = '';
  searchTerm = ''; // ✅ NEW for doctor name input
  specialities: string[] = [];
  locations: string[] = [];

  constructor(private router: Router, private doctorservice: DoctordetailsService) { }

  ngOnInit() {
    this.getDoctorDetails();
  }

getDoctorDetails() {
  this.doctorservice.getDoctors().subscribe((data: any) => {
    this.allDoctorData = data.data || [];
    this.doctors = this.allDoctorData.flatMap(loc => loc.doctors);

    // Extract unique doctor_location values
    this.locations = [...new Set(this.doctors.map(d => d.location?.[0]?.trim()).filter(Boolean))];

    // Extract unique doctor_designation values
    this.specialities = [...new Set(this.doctors.map(d => d.doctor_designation?.trim()).filter(Boolean))];
  });
}

applyFilters() {
  const name = this.searchTerm?.toLowerCase().trim() || '';
  const location = this.selectedLocation?.toLowerCase().trim() || '';
  const speciality = this.selectedSpeciality?.toLowerCase().trim() || '';

  // Get all doctors from all locations
  const allDoctors = this.allDoctorData.flatMap(loc => loc.doctors);

  // Filter by all 3 conditions
  this.doctors = allDoctors.filter(doc => {
    const matchesName = !name || doc.doctor_name?.toLowerCase().includes(name);
    const matchesLocation = !location || doc.doctor_location?.toLowerCase().trim() === location;
    const matchesSpeciality = !speciality || doc.doctor_designation?.toLowerCase().includes(speciality);
    return matchesName && matchesLocation && matchesSpeciality;
  });
}




  goToDoctorDetails(doctor_name:string) {
    console.log(doctor_name,'doctor_name...');
    this.router.navigate(['/doctor-details'], {
      queryParams: {
        selected_doctor: doctor_name
      }
    });
  }

  goToBookAppointment() {
    this.router.navigate(['/book-an-appointment']);
  }
}
