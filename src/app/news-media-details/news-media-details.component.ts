import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { NewsService } from '../services/news.service';

@Component({
  selector: 'app-news-media-details',
  templateUrl: './news-media-details.component.html',
  styleUrls: ['./news-media-details.component.css']
})
export class NewsMediaDetailsComponent {
  getting_media_object: any = null;
  news_details: any[] = [];
  recentnewposts = [
    'assets/images/media_recent_post.svg',
    'assets/images/media_recent_post.svg',
    'assets/images/media_recent_post.svg'
  ];

  constructor(private activated_routes: ActivatedRoute, private newsservice: NewsService) {
    this.activatedRoutesData();
  }

  ngOnInit() {
    this.getNewsDetails();
  }

  activatedRoutesData() {
    this.activated_routes.queryParams.subscribe(params => {
      try {
        this.getting_media_object = JSON.parse(params['selected_obj']);
        console.log(this.getting_media_object, 'parsed media object');
      } catch (error) {
        console.error('Error parsing selected_obj', error);
        this.getting_media_object = null;
      }
    });
  }

  getNewsDetails() {
    this.newsservice.getAllNews().subscribe((response: any) => {
      if (response && response.data && response.data.length > 0) {
        this.news_details = response.data[0].news;
        console.log(this.news_details, 'news_details..');
      } else {
        console.error('No data found in the response');
      }
    }, (error: any) => {
      console.error('Error fetching news details:', error);
    });
  }

  callBack(): void {
    const dum: number[] = [1, 11, 3, 13, 5, 15, 7, 17];
    if (dum && dum.length > 0) {
      const even_numbers = dum.filter((num) => num % 2 == 0);
      console.log(even_numbers, 'even_numbers');
    } else {
      const odd_numbers = dum.filter((data) => data % 2 != 0);
      console.log(odd_numbers, 'odd_numbers');
    }
  }

  categoryData() {
    const categoryData = ["cardio", "ortho", "neuro", "gastro", "urology"];
  }
  newCardsSwap(news:any,index:number) {
    // this.callBack();
    // const temp = this.recentnewposts[0];
    // this.recentnewposts[0] = this.recentnewposts[1];
    // this.recentnewposts[1] = this.recentnewposts[2];
    // this.recentnewposts[2] = temp;
    // console.log(this.recentnewposts, 'recent images after swap');
    this.news_details = this.news_details.filter((item) => item.title !== news.title);
    this.news_details.splice(index,1,this.getting_media_object);
    this.getting_media_object = news;
    
  }

}