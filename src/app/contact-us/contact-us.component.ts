import { Component } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import * as L from 'leaflet';
@Component({
  selector: 'app-contact-us',
  templateUrl: './contact-us.component.html',
  styleUrls: ['./contact-us.component.css']
})
export class ContactUsComponent {
  private map!: L.Map;
  userLat: number | null = null;
  userLng: number | null = null;
  mapUrl: SafeResourceUrl | null = null;
  selectedBranchKey: string = 'kukatpally';
nearestBranch: any = {}; // Set this as needed

  kothapet = false;
  udai:boolean = false;
  vizag = false;
  kurnool = false;
  giggles = false;
  kukatpally = false;

  
  // Hospital coordinates
  locations = [
    { name: 'Omni Hospital Hyderabad', lat: 17.4852696, lng: 78.4083655 },
    { name: 'kothapet', lat: 17.3686691, lng: 78.538822 },
    { name: 'udai', lat: 17.3969257, lng: 78.472412 },
    { name: 'vizag', lat: 17.7183946, lng: 83.3111361 },
    { name: 'kurnool', lat: 15.8235616, lng: 78.0415378 },
    { name: 'giggles', lat: 17.7182292, lng: 83.3110427 }
  ];


  BRANCH_LOCATIONS: any = [
    {
      key: 'hyderabad',
      name: 'Omni Hospital Hyderabad',
      lat: 17.385044,
      lng: 78.486671,
      address: 'Hyderabad, Telangana'
    },
    {
      key: 'kothapet',
      name: 'Omni Hospital Chennai',
      lat: 13.0827,
      lng: 80.2707,
      address: 'Chennai, Tamil Nadu'
    },
    {
      key: 'udai',
      name: 'Udai Omni Hospital - Orthopedics | Multispeciality | Trauma',
      lat:17.3969257,
      lng: 78.472412,
      address: '5-9-92/A/1, Chapel Rd, near Fateh Maidan, Fateh Maidan, Abids, Hyderabad, Telangana 500001'
    },
    {
      key: 'kothapet',
      name: 'OMNI Hospitals',
      lat: 17.3686691,
      lng: 17.3686691,
      address: 'Plot No.W-11,B-9, Sy. No.9/1/A Near SVC Cinema Theatre opp PVT Market Building Kothapet, Dilsukhnagar, Hyderabad, Telangana 500036'
    },
    {
      key: 'kurnool',
      name: 'OMNI Hospitals Kurnool',
      lat: 15.823561600000001,
      lng: 78.0415378,
      address: '46/679-C, NH40, Budhawara Peta, Alluri Sitarama Raju Nagar, Kurnool, Andhra Pradesh 518002'
    },
    {
      key: 'giggles',
      name: 'Giggles by Omni RK',
      lat: 17.718362979950925,
      lng: 83.31482030053034,
      address: 'Beside Omni Hospitals, Waltair Main Rd, Opp Lions Club Of, Ram Nagar, Visakhapatnam, Andhra Pradesh 530002'
    }
  ];

constructor(private sanitizer: DomSanitizer) {}

ngOnInit(){
  // if (navigator.geolocation) {
  //   navigator.geolocation.getCurrentPosition(position => {
  //     const userLat = position.coords.latitude;
  //     const userLng = position.coords.longitude;
  //     let minDistance = Infinity;
  //     let nearest = '';
  //     for (let loc of this.locations) {
  //       const distance = this.getDistance(userLat, userLng, loc.lat, loc.lng);
  //       if (distance < minDistance) {
  //         minDistance = distance;
  //         nearest = loc.name;
  //       }
  //     }
  //     (this as any)[nearest] = true;
  //   });
  // }

  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(position => {
      const userLat = position.coords.latitude;
      const userLng = position.coords.longitude;

      this.userLat = userLat;
      this.userLng = userLng;

      // Determine nearest location from `locations`
      let minDistance = Infinity;
      let nearest = '';
      for (let loc of this.locations) {
        const distance = this.getDistance(userLat, userLng, loc.lat, loc.lng);
        if (distance < minDistance) {
          minDistance = distance;
          nearest = loc.name;
        }
      }

      // Dynamically set the flag to true for ngIf
      (this as any)[nearest] = true;

      // Also find and set the nearestBranch from BRANCH_LOCATIONS
      this.findNearestBranch();
    });
  }
}
showMap(key: string) {
  this.selectedBranchKey = key;
  console.log(this.selectedBranchKey,'selectedBranchKey...');
  
}
selectBranch(branch: any) {
  console.log('Selected branch:', branch.key); // for debugging
  this.selectedBranchKey = branch.key;
}
getDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const toRad = (val: number) => (val * Math.PI) / 180;
  const R = 6371; // Radius of the earth in km
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

findNearestBranch() {
  let minDistance = Number.MAX_VALUE;

  for (const branch of this.BRANCH_LOCATIONS) {
    const distance = this.calculateDistance(this.userLat!, this.userLng!, branch.lat, branch.lng);
    if (distance < minDistance) {
      minDistance = distance;
      this.nearestBranch = branch;
    }
  }
  if (this.nearestBranch) {
    const url = `https://maps.google.com/maps?q=${this.nearestBranch.lat},${this.nearestBranch.lng}&z=15&output=embed`;
    this.mapUrl = this.sanitizer.bypassSecurityTrustResourceUrl(url);
  }
}

calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const toRad = (value: number) => (value * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}
}
