import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent {
  direction_icon: boolean = false;
  depertment_icon: boolean = false;
  activeTab = 'home';

  navItems = [
    { key: 'home', label: '',  route: '/home' },
    { key: 'about', label: 'About us', route: '/about-us' },
    { key: 'doctor', label: 'Find a Doctor', route:'/our-doctors' },
    { key: 'specialities', label: 'Our Specialities', route:'/our-specialities' },
    { label: 'Our Branches', key: 'branches', modalTarget: '#branchesModal' },
    { key: 'empanelments', label: 'Our Empanelments', route:'/our-empanelment' },
    { key: 'blogs', label: 'Blogs', route:"/blogs" },
    { key: 'careers', label: 'Careers', route:"/careers" },
    { key: 'contact', label: 'Contact us', route:"/contact-us" },
  ];

  infoItems = [
    {
      icon: 'assets/icons/op_timings.svg',
      title: 'OP Timings',
      subtitle: '9am to 5pm',
    },
    {
      icon: 'assets/icons/ambulance_bulb.svg',
      title: '24/7 Emergency',
    },
    {
      icon: 'assets/icons/book_an_appointment_nav.svg',
      title: 'Book Appointment',
      route:'/book-an-appointment'
    },
    {
      icon: 'assets/icons/call_bttn_nav.svg',
      title: '888 0101 000',
    },
  ];


  locations_details = [
    {
      id: 1, location_name: 'Kothapet', img: 'omni_kothapet.png'
    },
    {
      id: 2, location_name: 'Kukatpally', img: 'omni_kukatpally.png'
    },
    {
      id: 3, location_name: 'UDAI OMNI - Nampally', img: 'udai_omni.png'
    },
    {
      id: 4, location_name: 'Vizag', img: 'omni_vizag.png'
    },
    {
      id: 5, location_name: 'Giggles Vizag', img: 'giggles_vizag_building.png'
    },
    {
      id: 6, location_name: 'Kurnool', img: 'kurnool_location.png'
    }
  ]
  locationToggle(num:number){

  }

  constructor(private router: Router){

  }

  routeToLocation(location:string, selected_image:string){
    const modalElement = document.getElementById('branchesModal');
  const modalInstance = bootstrap.Modal.getInstance(modalElement);
  if (modalInstance) {
    modalInstance.hide();
  }

  setTimeout(() => {
    this.router.navigate(['/our-branches'], {
      queryParams: {
        selected_location: location,
        selected_image:selected_image
      }
    });
  }, 300); // optional delay for smoother transition
  }

  setActive(tab: string) {
    this.activeTab = tab;
  }

  isModalRouteActive(modalRoutePrefix: string): boolean {
    return this.router.url.startsWith(modalRoutePrefix);
  }

  goToBookAnAppointment(){
    this.router.navigate(['/book-an-appointment']).then(success => {
      if (success) {
        console.log('Navigation to Book An Appointment successful');
      } else {
        console.log('Navigation failed');
      }
    }).catch(error => console.error('Navigation error:', error));
  }
}
