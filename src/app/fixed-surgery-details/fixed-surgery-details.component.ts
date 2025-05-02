import { ChangeDetectorRef, Component, Renderer2, AfterViewInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { ActivatedRoute } from '@angular/router';
declare var $: any;

@Component({
  selector: 'app-fixed-surgery-details',
  templateUrl: './fixed-surgery-details.component.html',
  styleUrls: ['./fixed-surgery-details.component.css']
})
export class FixedSurgeryDetailsComponent implements AfterViewInit {
  selected_map_location = "";
  mapUrl: SafeResourceUrl | null = null;
  appointmentForm!: FormGroup;
  modalInstance: any;
  surgeryPackages = Array(6).fill(0); // Replace with actual data if needed
  carouselInitialized = false;


  BRANCH_LOCATIONS: any = [
    {
      key: 'kukatpally',
      name: 'OMNI Hospitals, Kukatpally',
      lat: 17.485269683418686,
      lng: 78.4083654749371,
      address: 'Mumbai Hwy, opp. BIG BAZAR, Balaji Nagar, Kukatpally, Hyderabad, Telangana 500072',
      phone: '1234567889',
      img: "omni_kukkatpally_contact_us.svg"
    },
    {
      key: 'udai',
      name: 'Udai Omni Hospital - Orthopedics | Multispeciality | Trauma',
      lat: 17.3969257,
      lng: 78.472412,
      address: '5-9-92/A/1, Chapel Rd, near Fateh Maidan, Fateh Maidan, Abids, Hyderabad, Telangana 500001',
      phone: '1234567889',
      img: "udai_omni.svg"
    },
    {
      key: 'kothapet',
      name: 'OMNI Hospitals',
      lat: 17.3686691,
      lng: 78.538822,
      address: 'Plot No.W-11,B-9, Sy. No.9/1/A Near SVC Cinema Theatre opp PVT Market Building Kothapet, Dilsukhnagar, Hyderabad, Telangana 500036',
      phone: '1234567889',
      img: "kothapet_location_image.svg"
    },
    {
      key: 'kurnool',
      name: 'OMNI Hospitals Kurnool',
      lat: 15.823561600000001,
      lng: 78.0415378,
      address: '46/679-C, NH40, Budhawara Peta, Alluri Sitarama Raju Nagar, Kurnool, Andhra Pradesh 518002',
      phone: '1234567889',
      img: "kurnool_location_image.svg"
    },
    {
      key: 'vizag',
      name: 'OMNI RK Multi Specialty Hospital',
      lat: 17.7183946,
      lng: 83.3111361,
      address: 'RK Beach Rd, Pandurangapuram, Visakhapatnam, Andhra Pradesh 530003',
      phone: '1234567890',
      img: "vizag_location_image.svg"
    },
    {
      key: 'giggles',
      name: 'Giggles by Omni RK',
      lat: 17.718362979950925,
      lng: 83.31482030053034,
      address: 'Beside Omni Hospitals, Waltair Main Rd, Opp Lions Club Of, Ram Nagar, Visakhapatnam, Andhra Pradesh 530002',
      phone: '1234567889',
      img: "giggles_vizag_location.svg"
    }
  ]

  dummy_packages = [
    {
      image: 'assets/health_checkup/health_checkup_package_dummy_assets.png',
      title: 'Whole Body Check-Up',
      originalPrice: '₹7666/-',
      discountedPrice: '₹1999/-',
      discount: '60%'
    },
    {
      image: 'assets/health_checkup/health_checkup_package_dummy_assets.png',
      title: 'Whole Body Check-Up',
      originalPrice: '₹7666/-',
      discountedPrice: '₹1999/-',
      discount: '60%'
    },
    {
      image: 'assets/health_checkup/health_checkup_package_dummy_assets.png',
      title: 'Whole Body Check-Up',
      originalPrice: '₹7666/-',
      discountedPrice: '₹1999/-',
      discount: '60%'
    },
    {
      image: 'assets/health_checkup/health_checkup_package_dummy_assets.png',
      title: 'Whole Body Check-Up',
      originalPrice: '₹7666/-',
      discountedPrice: '₹1999/-',
      discount: '60%'
    },
    {
      image: 'assets/health_checkup/health_checkup_package_dummy_assets.png',
      title: 'Whole Body Check-Up',
      originalPrice: '₹7666/-',
      discountedPrice: '₹1999/-',
      discount: '60%'
    },
    {
      image: 'assets/health_checkup/health_checkup_package_dummy_assets.png',
      title: 'Whole Body Check-Up',
      originalPrice: '₹7666/-',
      discountedPrice: '₹1999/-',
      discount: '60%'
    },
    {
      image: 'assets/health_checkup/health_checkup_package_dummy_assets.png',
      title: 'Whole Body Check-Up',
      originalPrice: '₹7666/-',
      discountedPrice: '₹1999/-',
      discount: '60%'
    }
  ];
  constructor(
    private renderer: Renderer2,
    private activated_routes: ActivatedRoute,
    private fb: FormBuilder,
    private sanitizer: DomSanitizer,
    private cdr: ChangeDetectorRef
  ) {
  }

  ngOnInit() {
    this.activatedRoutesData();
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(position => {
        const nearestBranch = this.BRANCH_LOCATIONS[0];
        const url = `https://maps.google.com/maps?q=${nearestBranch.lat},${nearestBranch.lng}&z=15&output=embed`;
        this.mapUrl = this.sanitizer.bypassSecurityTrustResourceUrl(url);
      });
    }
  }

  ngAfterViewInit(): void {
    this.cdr.detectChanges();
    setTimeout(() => {
      this.surgicalSlide();
    }, 0);
  }


  ngAfterViewChecked(): void {
    if (!this.carouselInitialized) {
      this.carouselInitialized = true;
      setTimeout(() => this.surgicalSlide(), 0);
    }
  }



  surgicalSlide() {
    if ($('.owl-carousel').length) {
      $('.owl-carousel').owlCarousel({
        loop: true,
        margin: 20,
        nav: false,
        dots: false,
        autoplay: true,
        autoplayTimeout: 3000,
        autoplayHoverPause: true,
        responsive: {
          0: { items: 1 },
          768: { items: 1 },
          992: { items: 2 },
          1200: { items: 3 }
        }
      });
    } else {
      console.warn("Owl carousel element not found in DOM");
    }
  }


  activatedRoutesData() {
    this.activated_routes.queryParams.subscribe(params => {
      const loc = (params['location'] || '').toLowerCase();
      this.selected_map_location = loc === 'nampally' ? 'udai' : loc;

      // this.selectedPackageId = Number(params['selected_Id']);
      // if (this.selectedPackageId) {
      //   this.selectedPackage = this.packages.find(pkg => pkg.id === this.selectedPackageId);
      // }
    });
  }
  submitForm() {
    if (this.appointmentForm.valid) {
      alert('Appointment Booked Successfully!');
      console.log(this.appointmentForm.value, 'values..');
      this.modalInstance.hide();
      setTimeout(() => {
        this.appointmentForm.reset();
      }, 300);
    } else {
      alert('Please fill in all required fields correctly.');
    }
  }
  capitalizeText(text: string): string {
    return text
      .toLowerCase()
      .split(' ')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  }

  bookAppointment(id: number, package_type: any) {
    this.appointmentForm.patchValue({ packageType: this.capitalizeText(package_type) });
    const modalElement = document.getElementById('appointmentModal');
    if (modalElement) {
      modalElement.removeAttribute('inert');
      this.modalInstance = (window as any).bootstrap.Modal.getOrCreateInstance(modalElement);
      this.modalInstance.show();
      setTimeout(() => {
        document.querySelector('.modal-backdrop')?.setAttribute('style', 'background-color: rgba(0, 0, 0, 0.8) !important;');
      }, 100);
    }
  }
}
