import { ChangeDetectorRef, Component, Renderer2 } from '@angular/core';
import { HealthPackageService } from '../health-package.service';
import { ActivatedRoute } from '@angular/router';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
declare var $: any;

@Component({
  selector: 'app-package-details',
  templateUrl: './package-details.component.html',
  styleUrls: ['./package-details.component.css']
})
export class PackageDetailsComponent {
  packages: any[] = [];
  selected_map_location = "";
  appointmentForm!: FormGroup;
  modalInstance: any;
  nearestBranch: any = {};
  selectedPackageId: any;
  selectedPackage: any;
  mapUrl: SafeResourceUrl | null = null;

  // packageDetails = [
  //   { id: 1, name: "Complete blood picture with ESR" },
  //   { id: 2, name: "Blood grouping & RH typing" },
  //   { id: 3, name: "Fasting blood sugar (FBS)" },
  //   { id: 4, name: "Post lunch blood sugar (PLBS)" },
  //   { id: 5, name: "Serum urea, Serum creatinine" },
  //   { id: 6, name: "Serum calcium, Serum uric acid" },
  //   { id: 7, name: "Lipid profile, Liver function test (LFT)" },
  //   { id: 8, name: "Thyroid Stimulating hormone (TSH)" },
  //   { id: 9, name: "Prostate specific antigen (PSA) for male" },
  //   { id: 10, name: "HBSAG, HIV, HCV, Pap smear (for female)" },
  //   { id: 11, name: "X-ray chest" },
  //   { id: 12, name: "Ultrasound scan whole abdomen" },
  //   { id: 13, name: "CT scan brain (plain)" },
  //   { id: 14, name: "Complete urine examination (CUE)" },
  //   { id: 15, name: "Stool routine analysis" },
  //   { id: 16, name: "ECG" },
  //   { id: 17, name: "2D ECHO" },
  //   { id: 18, name: "Treadmill test (Stress test)" },
  //   { id: 19, name: "Pulmonary function test (PFT)" },
  //   { id: 20, name: "Clinical examination" },
  //   { id: 21, name: "Consultation by Gen.Physician" },
  //   { id: 22, name: "Dietician consultation" }
  // ];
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
    private health_packages: HealthPackageService,
    private activated_routes: ActivatedRoute,
    private fb: FormBuilder,
    private sanitizer: DomSanitizer,
    private cdr: ChangeDetectorRef
  ) {
    this.valiDations()
  }
  ngOnInit() {
    this.renderer.setStyle(document.body, 'background-color', 'white');
    this.getPackageDetails()
    this.healthPackageSlides();
    this.activatedRoutesData();
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(position => {
        const nearestBranch = this.BRANCH_LOCATIONS[0]; // Assuming it's an object
        // this.selected_map_location = nearestBranch.name.toLowerCase(); // ✅ extract name string
        const url = `https://maps.google.com/maps?q=${nearestBranch.lat},${nearestBranch.lng}&z=15&output=embed`;
        this.mapUrl = this.sanitizer.bypassSecurityTrustResourceUrl(url);
      });
    }
  }

  ngOnDestroy() {
    this.renderer.setStyle(document.body, 'background-color', 'rgb(234, 232, 232)');
  }
  activatedRoutesData() {
    this.activated_routes.queryParams.subscribe(params => {
      const raw = params['selected_obj'];
      try {
        const parsed = typeof raw === 'string' ? JSON.parse(raw) : raw;
        this.packages = Array.isArray(parsed) ? parsed : [parsed];
      } catch (e) {
        console.error('Failed to parse selected_obj', e);
        this.packages = [];
      }

      // const loc = (params['selected_loc'] || '').toLowerCase();
      // this.selected_map_location = loc === 'nampally' ? 'udai' : loc;
      // this.selectedPackageId = Number(params['selected_Id']);
      // if (this.selectedPackageId) {
      //   this.selectedPackage = this.packages.find(pkg => pkg.id === this.selectedPackageId);
      //   console.log(this.selectedPackage,'selectedPackage...//');
      // }

      // // Parse selected_obj if available
      // if (params['selected_obj']) {
      //   try {
      //     const selectedObj = JSON.parse(params['selected_obj']);
      //     console.log(selectedObj, 'Parsed selected_obj');
      //     this.selectedPackage = selectedObj;  // or handle however you need
      //   } catch (e) {
      //     console.error('Failed to parse selected_obj', e);
      //   }
      // }
    });
  }



  ngAfterViewInit(): void {
    setTimeout(() => {
      this.healthPackageSlides();
    }, 0);
  }

  healthPackageSlides() {
    $('.owl-carousel').owlCarousel({
      loop: true,
      margin: 16,
      nav: false,
      dots: false,
      autoplay: true,
      autoplayTimeout: 3000,
      autoplayHoverPause: true,
      responsive: {
        0: { items: 1 },
        576: { items: 2 },
        768: { items: 3 },
        992: { items: 4 },
        1200: { items: 5 }
      }
    });
  }


  getPackageDetails() {
    this.health_packages.getAllHealthPackagesDetails().subscribe((data: any) => {
      console.log(data, 'data...');
      this.packages = data;
      console.log(this.packages, 'packagesyyy');
    });
  }

  selectPackage(): any {
    return this.packages.find(pkg => pkg.id === this.selectedPackageId);
  }

  valiDations() {
    this.appointmentForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      mobile: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]],
      packageType: new FormControl('', Validators.required)

    });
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
}