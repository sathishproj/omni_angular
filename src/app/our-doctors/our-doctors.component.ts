import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-our-doctors',
  templateUrl: './our-doctors.component.html',
  styleUrls: ['./our-doctors.component.css']
})
export class OurDoctorsComponent {

  doctor_details = [
    {
      id: 1, doctor_name: 'Naga Sudha Ashok', experience: '10+', specialist: 'Surgical Gastroenterologist', doctor_profile: 'doctor_naga_sudha_ashok.png', timing: '9am to 4pm', location: 'kukkatpally', doctor_details: 'M.S. (Gen. Surgery), DNB (Surgical Gastro), FMAS, Advanced Laparoscopic & Bariatric Surgeon, GI Oncology & Liver Transplant Surgeon'
    },
    {
      id: 2, doctor_name: 'Naga Sudha Ashok', experience: '8+', specialist: 'Surgical Gastroenterologist', doctor_profile: 'doctor_naga_sudha_ashok.png', timing: '9am to 4pm', location: 'kukkatpally', doctor_details: 'M.S. (Gen. Surgery), DNB (Surgical Gastro), FMAS, Advanced Laparoscopic & Bariatric Surgeon, GI Oncology & Liver Transplant Surgeon'
    },
    {
      id: 3, doctor_name: 'Naga Sudha Ashok', experience: '14+', specialist: 'Surgical Gastroenterologist', doctor_profile: 'doctor_naga_sudha_ashok.png', timing: '9am to 4pm', location: 'kukkatpally', doctor_details: 'M.S. (Gen. Surgery), DNB (Surgical Gastro), FMAS, Advanced Laparoscopic & Bariatric Surgeon, GI Oncology & Liver Transplant Surgeon'
    },
    {
      id: 4, doctor_name: 'Naga Sudha Ashok', experience: '16+', specialist: 'Surgical Gastroenterologist', doctor_profile: 'doctor_naga_sudha_ashok.png', timing: '9am to 4pm', location: 'kukkatpally', doctor_details: 'M.S. (Gen. Surgery), DNB (Surgical Gastro), FMAS, Advanced Laparoscopic & Bariatric Surgeon, GI Oncology & Liver Transplant Surgeon'
    },
    {
      id: 5, doctor_name: 'Naga Sudha Ashok', experience: '12+', specialist: 'Surgical Gastroenterologist', doctor_profile: 'doctor_naga_sudha_ashok.png', timing: '9am to 4pm', location: 'kukkatpally', doctor_details: 'M.S. (Gen. Surgery), DNB (Surgical Gastro), FMAS, Advanced Laparoscopic & Bariatric Surgeon, GI Oncology & Liver Transplant Surgeon'
    },
  ]

  constructor(private router: Router) {

  }

  goToDoctorDetails() {
    this.router.navigate(['/doctor-details']).then(success => {
      if (success) {
        console.log('Navigation to Doctor Details successful');
      } else {
        console.log('Navigation failed');
      }
    }).catch(error => console.error('Navigation error:', error));
  }

  goToBookAppointment() {
    this.router.navigate(['/book-an-appointment']).then(success => {
      if (success) {
        console.log('Navigation to Book An Appointment successful');
      } else {
        console.log('Navigation failed');
      }
    }).catch(error => console.error('Navigation error:', error));
  }
}
