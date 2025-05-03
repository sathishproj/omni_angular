import { Component } from '@angular/core';

@Component({
  selector: 'app-our-empanelment',
  templateUrl: './our-empanelment.component.html',
  styleUrls: ['./our-empanelment.component.css']
})
export class OurEmpanelmentComponent {
  logos = [
    'health_insurence.svg', 'aditya_general.png', 'aditya_general.png', 'aditya_general.png',
    'aditya_general.png', 'aditya_general.png', 'aditya_general.png', 'aditya_general.png',
    'health_insurence.svg', 'aditya_general.png', 'aditya_general.png', 'aditya_general.png',
    'aditya_general.png', 'aditya_general.png', 'aditya_general.png', 'aditya_general.png',
    'health_insurence.svg', 'aditya_general.png', 'aditya_general.png', 'aditya_general.png',
    'aditya_general.png', 'aditya_general.png', 'aditya_general.png', 'aditya_general.png',
    'health_insurence.svg', 'aditya_general.png', 'aditya_general.png', 'aditya_general.png',
    'aditya_general.png', 'aditya_general.png', 'aditya_general.png', 'aditya_general.png'
  ];
  // directions = ['left', 'right', 'left', 'left'];


  // ngAfterViewInit(): void {
  //   this.directions.forEach((_, i) => {
  //     $(`.carousel-row-${i}`).owlCarousel({
  //       loop: true,
  //       margin: 10,
  //       autoplay: true,
  //       autoplayTimeout: 3000,
  //       autoplayHoverPause: true,
  //       dots: false,
  //       rtl: i % 2 === 1,
  //       responsive: {
  //         0: { items: 2 },
  //         576: { items: 3 },
  //         768: { items: 4 },
  //         992: { items: 5 },
  //         1200: { items: 6 }
  //       }
  //     });
  //   });
  // }
}
