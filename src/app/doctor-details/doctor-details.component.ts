import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { DoctordetailsService } from '../doctordetails.service';

@Component({
  selector: 'app-doctor-details',
  templateUrl: './doctor-details.component.html',
  styleUrls: ['./doctor-details.component.css']
})
export class DoctorDetailsComponent {
  doctors: any[] = []
  doctor_name = "";
  constructor(private router: Router, private doctorservice: DoctordetailsService, private activated_routes: ActivatedRoute) {

  }

  ngOnInit(): void {
    this.activated_routes.queryParams.subscribe(params => {
      this.doctor_name = params['selected_doctor']?.trim() || '';
      console.log(this.doctor_name, 'doctor_name..');

      this.getDoctorDetails(); // Only call this after doctor_name is set
    });
  }


  // activatedRoutesData() {
  //   this.activated_routes.queryParams.subscribe(params => {
  //     this.doctor_name = params['selected_doctor']?.trim() || '';
  //   });
  // }

  goToBookAppointment() {
    this.router.navigate(['/book-an-appointment']).then(success => {
      if (success) {
        console.log('Navigation to Book An Appointment successful');
      } else {
        console.log('Navigation failed');
      }
    }).catch(error => console.error('Navigation error:', error));
  }

getDoctorDetails(): void {
  this.doctorservice.getDoctors().subscribe(
    (response: any) => {
      const allDoctors = response?.data?.[0]?.doctors || [];
      console.log('All doctors:', allDoctors);
      console.log('Filtering for doctor name:', this.doctor_name);
      if (!this.doctor_name) {
        console.warn('Doctor name is empty. Skipping filter.');
        this.doctors = [];
        return;
      }
      this.doctors = allDoctors.filter((doctor: any) =>
        doctor.name?.trim().toLowerCase() === this.doctor_name.toLowerCase()
      );
      console.log(this.doctors,'doctors..');
      if (this.doctors.length === 0) {
        console.warn('No doctor matched the given name.');
      }
    },
    (error: any) => {
      console.error('Error fetching doctor details:', error);
      this.doctors = [];
    }
  );
}






}
