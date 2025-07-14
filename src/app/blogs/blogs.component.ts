import { HttpClient, HttpParams } from '@angular/common/http';
import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-blogs',
  templateUrl: './blogs.component.html',
  styleUrls: ['./blogs.component.css']
})
export class BlogsComponent {
  displayedBlogs: any[] = [];
  currentPage: number = 1;
  blogsPerPage: number = 5;
  totalPages: number = 0;
  allCategoriesBlogs: any[] = [];
  selectedCategory: any = '';
  filteredCategories: any[] = [];
  q= '';
  blogs: any = [
    {
      image: 'assets/blogs/The_Science_Behind_Sleep_Brain_Health_scaled.jpg',
      category_name: 'Neurology',
      title: 'The Science Behind Sleep and Brain Health',
      description: 'Sleep is not just time for the body to rest, it is actually a vital aspect of brain health. When considering the multitude of areas sleep impacts: memory, cognitive functioning, emotional regulation, and brain functioning in general; it is not surprising sleep is so closely related to brain health. When you sleep well, your brain',
      date: 'January 20, 2025',
      link: ''
    },
    {
      image: 'assets/blogs/total-knee-replacement-banner-blog.jpg',
      category_name: 'Knee Replacement',
      title: 'How Total Knee Replacement Surgery Improves Quality of Life',
      description: 'Constant knee pain can make daily life feel like a struggle. Every day tasks like walking, climbing stairs, or even just standing for a while can become difficult. For many people, total knee replacement surgery is life-changing, they often say it gives them their life back. In this blog, we’ll break down how total knee',
      date: 'February 10, 2025',
      link: ''
    },
    {
      image: 'assets/blogs/New-Covid-Variant-1.jpg',
      category_name: 'Infectious Diseases',
      title: 'New COVID Variants: What You Need to Know Now',
      description: 'The COVID-19 virus continues to generate variants and change considerably. The amount of overall risk to public health remains in a manageable place due to individuals who are immune due to vaccination, immunity due to infection, or reports of non-mastering signals. It is necessary to remain cognizant of the current variant and its symptoms for',
      date: 'May 29, 2025',
      link: ''
    },
    {
      image: 'assets/blogs/Lung-Health.jpg',
      category_name: 'Pulmonology',
      title: 'The Impact of Air Pollution on Lung Health',
      description: 'Air pollution isn’t just an environmental concern, it’s a serious threat to your health, especially your lungs. As the air we breathe becomes increasingly contaminated with harmful particles and gases, the risks to our respiratory system continue to rise. Understanding the effects of air pollution on lung health is essential for prevention, early detection, and',
      date: 'May 27, 2025',
      link: ''
    },
    {
      image: 'assets/blogs/Bariatric-Surgery-scaled.jpg',
      category_name: 'Bariatric Surgery ',
      title: 'Taking Control of Obesity with Bariatric Surgery/Weight Loss Surgery',
      description: 'Introduction: Obesity is a growing health concern worldwide, often leading to serious conditions such as diabetes, hypertension, and heart disease. For those who have tried and struggled with traditional methods like dieting and exercise, bariatric surgery for weight loss offers a powerful and effective solution. By helping patients lose excess weight and improve their overall',
      date: 'May 20, 2025',
      link: ''
    },
    {
      image: 'assets/blogs/Heart-Health.jpg',
      category_name: 'Cardiology',
      title: 'Understanding the Impact of High Blood Pressure on Heart Health',
      description: 'Hypertension is often called a “silent killer” because you often will not have a physical experience that makes you aware of having high blood pressure. But just because you do not feel anything at the moment, does not mean this hypertensive process is not out there destroying you and your body, and your heart. We',
      date: 'May 16, 2025',
      link: ''
    },
    {
      image: 'assets/blogs/Stress-and-Heart-Health.jpg',
      category_name: 'Cardiology',
      title: 'Stress and Heart Health: Understanding the Connection and How to Manage It',
      description: 'Stress is a common part of normal life, it is something that you cannot inherently remove from your daily life. Chronic stress can affect your body and specifically your heart. By understanding your heart, stress and how it applies to your heart health, as well as identifying ways to measure and manage stress, we hope',
      date: 'May 13, 2025',
      link: ''
    },
    {
      image: 'assets/blogs/Summer-Heat-1.jpg',
      category_name: 'General Internal Medicine',
      title: 'The Management of Chronic Illness During Summer Heat',
      description: 'Summer is typically viewed as the season of rest, relaxation, and enjoyment of the great outdoors. However, those with chronic conditions may find that rising temperatures present specific challenges. Managing chronic illness during the heat of the summer takes some extra care and attention. Heat and illness can be a tricky balance, hot weather can',
      date: 'May 9, 2025',
      link: ''
    },
    {
      image: 'assets/blogs/Skin-Problems.jpg',
      category_name: 'Dermatology',
      title: 'Common Summer Skin Problems and How to Prevent Them',
      description: 'When the temperature rises, so do the chances of developing skin issues. Summer skin problems are common and can range from mild irritation to more serious reactions that require medical attention. With the combination of heat, sweat, and sun exposure, your skin can be especially vulnerable during the warmer months. Here are some common summer',
      date: 'May 7, 2025',
      link: ''
    },
    {
      image: 'assets/blogs/Tips-for-Protecting-Your-Heart_01.jpg',
      category_name: 'Cardiology',
      title: 'Managing Diabetes to Reverse and Prevent Heart Disease: Essential Tips for Protecting Your Heart',
      description: 'Managing Diabetes and Heart Health Diabetes is a chronic condition that affects millions globally, with its impact extending far beyond blood sugar control. One of the most significant risks associated with diabetes is the increased likelihood of heart disease. People with diabetes are at a higher risk of developing cardiovascular problems, such as heart attacks',
      date: 'January 10, 2025',
      link: ''
    }
  ];

  constructor(private router: Router, private http: HttpClient,) {

  }
  ngOnInit(): void {
    this.getBlogsDetails();
    
  }

  goToBlogDetails(blog_name: any) {
    console.log(blog_name, 'blog_name...');
    this.router.navigate(['/blogs-details-data'], {
      queryParams: {
        blog_name: blog_name
      }
    });
  }
  getBlogsDetails(): void {
    this.blogs.forEach((blog: any) => {
      if (!this.allCategoriesBlogs.includes(blog.category_name)) {
        this.allCategoriesBlogs.push(blog.category_name);
      }
    })
    this.totalPages = Math.ceil(this.blogs.length / this.blogsPerPage);
    console.log(this.totalPages, 'totalPages...');
    this.updateDisplayedBlogs();

    //  this.totalPages = Math.ceil(this.blogs.length / this.blogsPerPage);
    //     this.http.get<any>('assets/json_data_files/blogs.json').subscribe(data => {
    //       this.blogsData = data.categories.flatMap((category:any) => category.blogs) || [];
    //       console.log(this.blogsData, 'allCategories...');
    //       this.totalPages = Math.ceil(this.blogs.length / this.blogsPerPage);
    //       console.log(this.totalPages, 'totalPages...');

    //       this.updateDisplayedBlogs();

    //     });

  }
  updateDisplayedBlogs(): void {
    const start = (this.currentPage - 1) * this.blogsPerPage;
    const end = start + this.blogsPerPage;
    this.displayedBlogs = this.blogs.slice(start, end);
  }

  goToPage(page: number): void {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
      this.updateDisplayedBlogs();
    }
  }

  selectCategory(categoryName: string): void {
    this.selectedCategory = categoryName;
    this.filteredCategories = this.blogs.filter((c: any) => c.category_name === categoryName);
    this.totalPages = 0;
    this.displayedBlogs = this.filteredCategories.slice(0, this.blogsPerPage);
  }

}
