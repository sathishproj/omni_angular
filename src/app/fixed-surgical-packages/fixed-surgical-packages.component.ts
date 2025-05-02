import { HttpClient } from '@angular/common/http';
import { ChangeDetectorRef, Component, Renderer2 } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { Router } from '@angular/router';

@Component({
  selector: 'app-fixed-surgical-packages',
  templateUrl: './fixed-surgical-packages.component.html',
  styleUrls: ['./fixed-surgical-packages.component.css']
})
export class FixedSurgicalPackagesComponent {
  locations: string[] = ['All Packages', 'Kothapet', 'Kukatpally', 'Nampally', 'Vizag', 'Kurnool'];
  selected: string = 'All Packages';
  surgicalPackages: { [key: string]: any[] } = {};
  packages: any[] = [];

  constructor(private http: HttpClient, private sanitizer: DomSanitizer,private router: Router, private renderer: Renderer2, private cdr: ChangeDetectorRef) {

  }

ngOnInit(): void {
  this.getFixedSurgicalJsonData();
}

getFixedSurgicalJsonData(){
  this.http.get('assets/json_data_files/fixed_surgical_packages.json').subscribe((res: any) => {
    console.log(res,'res...');
    this.surgicalPackages = res;
    this.updatePackages();
  });
}
updatePackages(): void {
  if (this.selected === 'All Packages') {
    this.packages = Object.values(this.surgicalPackages).flat();
    console.log(this.packages,'packages..');
    
  } else {
    this.packages = this.surgicalPackages[this.selected] || [];
  }
}
  selectLocation(location: string) {
    this.selected = location
    this.updatePackages();    
  }
  
  viewPackageDetails(){
    this.router.navigate(['/fixed-surgery-details'], {
      queryParams: {
        location:this.selected
      }
    });
    // fixed-surgery-details
  }
}
