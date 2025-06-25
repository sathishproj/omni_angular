import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-technologies-details',
  templateUrl: './technologies-details.component.html',
  styleUrls: ['./technologies-details.component.css']
})
export class TechnologiesDetailsComponent {
  locations = [
    { id: 'kukkatpally', name: 'Kukkatpally' },
    { id: 'Nampally', name: 'UDAI OMNI - Nampally' },
    { id: 'kothapet', name: 'Kothapet' },
    { id: 'vizag', name: 'Vizag' },
    { id: 'Giggles-vizag', name: 'Giggles Vizag' },
    { id: 'kurnool', name: 'Kurnool' }
  ];
  gettingTechnologies: any = null;
  constructor(private activated_routes: ActivatedRoute) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    this.activatedRoutesData()
  }

  activatedRoutesData() {
    this.activated_routes.queryParams.subscribe(params => {
      if (params['selected_tech']) {
        this.gettingTechnologies = JSON.parse(params['selected_tech']);
      }
    });
  }
}
