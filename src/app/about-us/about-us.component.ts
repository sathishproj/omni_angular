import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-about-us',
  templateUrl: './about-us.component.html',
  styleUrls: ['./about-us.component.css']
})
export class AboutUsComponent {
  activeSection = 'aboutOmni'; // Default
  showModal = false;
  selectedLeader: any = null;
  sections = [
    // { id: 'visionMission', name: 'Vision & Mission' },
    { id: 'aboutOmni', name: 'About OMNI Hospitals' },
    { id: 'ourChairman', name: 'Our Chairman' },
    { id: 'boardMembers', name: 'Board Members' },
    { id: 'leadershipTeam', name: 'Leadership Team' },
  ];

  boardMembers = [
    { name: 'Dr M Goutham Reddy', image: 'assets/about_us/dr_goutham_reddy.jpg', label: 'Medical Director' },
    { name: 'Dr E Venkat Ramana Reddy', image: 'assets/about_us/dr_venkat_ramana_reddy.jpg', label: 'Medical Director' },
    { name: 'Dr y Sandeep Reddy', image: 'assets/about_us/dr.y.sandeep_reddy.jpg', label: 'Medical Director' },
    { name: 'Dr Radha Krishna', image: 'assets/about_us/dr_radha_krishna.jpg', label: 'Medical Director' },
    { name: 'Dr Ved Prakash', image: 'assets/about_us/dr_ved_prakash.jpg', label: 'Medical Director' },
    { name: 'Dr Raghava Dutt M', image: 'assets/about_us/dr_raghava_dutt_mulukutla.jpg', label: 'Medical Director' },
    { name: 'Dr Udai Prakash', image: 'assets/about_us/dr_udai_prakash.jpg', label: 'Medical Director' }
  ];

  leadershipTeam = [
    { name: 'Dr. Durgesh Shiva', title: 'Group Chief Executive Officer', image: 'assets/about_us/our_ceo_message.svg' },
    { name: 'Dr. Aloke Chandra Mullick', title: 'Group Chief Growth Officer', image: 'assets/about_us/dr.aloke_mullick.jpg' },
    { name: 'Ankit Shah', title: 'Group Chief Financial Officer', image: 'assets/about_us/ankit_group_cfo.jpg' }
    // { name: 'MR ANKIT', title: 'CFO', image: 'assets/images/leadership.png' }
  ];
  constructor(private route: ActivatedRoute,private router: Router) {

  }
  ngOnInit() {
    this.route.queryParams.subscribe((res) => {
       const sectionId = res['id'];
        if (sectionId) {
          this.activeSection = sectionId;
        }
    })
  }
  setActiveSection(sectionId: string) {
    this.activeSection = sectionId;
  }

  goToDetails() {
    this.router.navigate(['/board-members'], {
      queryParams: {
      }
    });
  }

  openProfileModal(leader: any) {
    this.selectedLeader = leader;
    this.showModal = true;
    document.body.classList.add('modal-open');
  }

  closeModal() {
    this.showModal = false;
    this.selectedLeader = null;
    document.body.classList.remove('modal-open');
  }

}


