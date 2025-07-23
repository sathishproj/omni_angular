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
  blogsPerPage: number = 12;
  totalPages: number = 0;
  allCategoriesBlogs: any[] = [];
  selectedCategory: any = '';
  filteredCategories: any[] = [];
  q = '';
  blogs: any = [
    // **************** Gastroenterology ***********
    {
      image: 'assets/blogs_main/gi_bleeding_.jpg',
      category_name: 'Gastroenterology',
      title: 'Managing Gastrointestinal Bleeding: Surgical & Non-Surgical Approaches',
      description: 'Gastrointestinal (GI) bleeding is a serious medical condition that can occur anywhere along the digestive tract, from the mouth to the anus. It can be caused by a wide range of conditions, from peptic ulcers to cancers, and may manifest as either upper GI bleeding (bleeding from the esophagus, stomach, or duodenum) or lower GI',
      date: 'April 30, 2025',
      link: '2-page'
    },
    {
      image: 'assets/blogs_main/pancreatic_surgery.jpg',
      category_name: 'Gastroenterology',
      title: 'Pancreatic Surgery for Chronic Pancreatitis: A Step-by-Step Guide',
      description: 'Chronic pancreatitis is a long-term inflammation of the pancreas that can cause severe pain, digestive problems, and complications such as diabetes and malnutrition. When medications and lifestyle changes fail to provide relief, pancreatic surgery becomes a necessary option to alleviate symptoms and improve the patient’s quality of life. This comprehensive guide will walk you through',
      date: 'April 25, 2025',
      link: '2-page'
    },
    {
      image: 'assets/blogs_main/healthy_eating habits_prevent_diarrhoea.jpg',
      category_name: 'Gastroenterology',
      title: 'Healthy Eating Habits to Prevent Diarrhoea',
      description: 'Diarrhoea is a common issue experienced by people of all age groups. In most cases, it can bring an individual a lot of discomfort and inconvenience. At the same time, if not well handled in other circumstances, it results in different health challenges, such as dehydration. Whether you have diarrhoea due to allergic reactions or',
      date: 'August 13, 2024',
      link: '6-page'
    },
    {
      image: 'assets/blogs_main/common_causes_stomach_infections_monsoon.jpg',
      category_name: 'Gastroenterology',
      title: 'Common Causes of Stomach Infections in Monsoon',
      description: 'Monsoons cool things down but also bring in various health-related issues, including stomach infections. Stomach infections during this season are quite common, owing to the ideal condition of humidity that helps bacteria, viruses, and parasites grow. Your chances of catching more viruses, bacteria, and other infections are twice as high in monsoons than in other',
      date: 'August 9, 2024',
      link: ''
    },
    {
      image: 'assets/blogs_main/hepatitis_min.jpg',
      category_name: 'Gastroenterology',
      title: 'Raising Awareness on World Hepatitis Day 2024: Fighting Hepatitis Together',
      description: 'World Hepatitis Day is celebrated on 28th July every year to create awareness among people against a group of infectious diseases: Hepatitis A, B, C, D, and E. This day creates awareness about these diseases, the need for an early diagnosis, the need for treatment, and prevention. The theme for World Hepatitis Day 2024 is',
      date: 'July 26, 2024',
      link: '6-page'
    },
    {
      image: "assets/blogs_main/world_liver_day.jpg",
      category_name: "Gastroenterology",
      title: "World Liver Day 2024: Key Facts about Liver Health",
      description: "World Liver Day Overview World Liver Day 2024 is celebrated on April 19 annually to spread awareness about the various diseases of the liver. This day is celebrated annually to bring together communities, medical professionals, and lawmakers to address the growing cases of liver diseases worldwide and promote preventive measures for liver diseases. This year’s",
      date: "April 12, 2024",
      link: "9-page"
    },
    {
      image: "assets/blogs_main/antacids_effectiveness.jpg",
      category_name: "Gastroenterology",
      title: "Are Antacids Effective in Relieving Acidity and Gas?",
      description: "Millions of people worldwide experience the pain and distress that comes with common gastrointestinal problems, including acidity and gas. Antacids are a popular means of treating these medical problems, providing relief from symptoms such as heartburn, indigestion, and bloating. However, do antacids actually work to reduce gas and acidity? It’s essential to investigate antacids’ components,",
      date: "April 9, 2024",
      link: "9-page"
    },
    {
      image: "assets/blogs_main/budget_cost_saving_options.jpg",
      category_name: "Gastroenterology",
      title: "Endoscopy on a Budget: Affordable Options and Cost-Saving Strategies for Your Procedure",
      description: "Introduction Several medical procedures can come with substantial financial implications for many, and an endoscopy is no different. Endoscopy is a widely used diagnostic and therapeutic procedure employed by healthcare providers to visualise various internal structures in the body, as well as for the treatment of a wide range of conditions.  While endoscopic procedures are",
      date: "February 23, 2024",
      link: "11-page"
    },
    {
      image: "assets/blogs_main/unhealthy_gut_signs.jpg",
      category_name: "Gastroenterology",
      title: "Improve Gut Health: Recognise the Signs of an Unhealthy Gut",
      description: "Our gut is essential for maintaining overall body health by promoting nutrition absorption from food, but we often ignore the cries for help from our gut. Millions of people suffer from gut-related problems such as irritable bowel syndrome (IBS) and gastroesophageal reflux disease (GERD). Gut health can be influenced by a number of factors, ranging",
      date: "November 1, 2023",
      link: "13-page"
    },
    // new added
    {
      image: "assets/blogs_main/tips_improve_your_digestion_during_the_winter.jpg",
      category_name: "Gastroenterology",
      title: "Tips To Improve Your Digestion In The Winters",
      description: "The winter season relieves long summers and presents us with fantastic, pleasant weather. As the winter settles in, we need to stay indoors and snuggle up and enjoy the comfort of our blankets. It is the best time to enjoy winter dishes, but our metabolism slows down in winter. Our bodies, being continuously exposed to",
      date: "February 2, 2023",
      link: "16-page"
    },
    {
      image: "assets/blogs_main/hepatitis_awareness.jpg",
      category_name: "Gastroenterology",
      title: "Stay Aware Because “Hepatitis Can’t Wait!",
      description: "Hepatitis is a liver infection that causes inflammation. It is caused by a viral infection, but there can be multiple reasons for the same disease, hepatitis can be caused by drugs, narcotics, poisons, or alcohol are examples of these. Autoimmune hepatitis is a condition in which your body produces antibodies that attack your liver tissue.",
      date: "July 26, 2021",
      link: "21-page"  // page num added
    },
    {
      image: "assets/blogs_main/crohns_disease.jpg",
      category_name: "Gastroenterology",
      title: "Know more about Crohn’s Disease",
      description: "Know more about Crohn’s Disease Crohn’s disease is a type of inflammatory bowel disease. It mostly occurs in the small intestine and the colon. It can affect any part of your gastrointestinal (GI) tract, from your mouth to your anal canal. Symptoms of Crohn’s Disease Long-lasting diarrhea Weight loss Fever Belly pain and tenderness Rectal",
      date: "December 29, 2020",
      link: "22-page"
    },
    {
      image: "assets/blogs_main/improve_gut_health_covid.jpg",
      category_name: "Gastroenterology",
      title: "Improve Gut Health During COVID-19",
      description: "The COVID-19 pandemic has put us to face a lot of challenges both socially and in respect to health. We have been experiencing an extraordinary challenge from the novel coronavirus pandemic. Healthcare systems and governments all over the world have been fighting against COVID-19 and there is still a massive surge in the number of",
      date: "October 7, 2020",
      link: "27-page" // page num added
    },

    // ************ Neurology ******************

    {
      image: 'assets/blogs_main/the_science_behind.jpg',
      category_name: 'Neurology',
      title: 'The Science Behind Sleep and Brain Health',
      description: 'Sleep is not just time for the body to rest, it is actually a vital aspect of brain health. When considering the multitude of areas sleep impacts: memory, cognitive functioning, emotional regulation, and brain functioning in general; it is not surprising sleep is so closely related to brain health. When you sleep well, your brain',
      date: 'January 20, 2025',
      link: '1-page'
    },
    {
      image: 'assets/blogs_main/neurology_specialists_hyderabad.jpg',
      category_name: 'Neurology',
      title: 'Best Neurology Specialists in Hyderabad for Specialized Treatment',
      description: 'The human nervous system is an incredible network that controls and coordinates the body’s functions. It consists of the brain, spinal cord, and nerves, which work together to regulate movement, sensation, cognition, and emotions. When something goes wrong in this system, it can lead to serious neurological disorders, affecting not only physical health but also',
      date: 'February 3, 2025',
      link: '3-page'
    },
    {
      image: 'assets/blogs_main/headache_types_causes_treatment.jpg',
      category_name: 'Neurology',
      title: 'Different Types of Headaches, Their Causes, and Effective Treatments',
      description: 'What are the Types of Headaches? Headaches are nearly universal complaints, affecting millions of people around the world. A number of factors can cause headaches, which range in intensity from minor to severe. While the majority of headaches are only an inconvenience, others may indicate a serious illness. Having a headache sometimes is normal. Normally,',
      date: 'November 7, 2024',
      link: '4-page'
    },
    {
      image: 'assets/blogs_main/parkinsons_treatment_progress.jpg',
      category_name: 'Neurology',
      title: "Neurology Progress in the Diagnosis and Treatment of Parkinson's Disease",
      description: 'Parkinson’s disease is a degenerative condition that mostly affects the neurological system and has a significant impact on movement. It frequently starts out slowly, gets worse over time, and can cause symptoms including stiffness, tremors, and delayed movement. Even though the exact aetiology of this medical condition is still unknown, we know that it arises',
      date: 'October 23, 2024',
      link: '4-page'
    },
    {
      image: 'assets/blogs_main/key_factors_stroke_recovery_time.jpg',
      category_name: 'Neurology',
      title: 'Key Factors that are Responsible for Your Healing Time in Stroke Recovery',
      description: 'Stroke Recovery: Stroke rehabilitation is a program comprising different treatments aimed at helping one relearn what they have lost because of the stroke. The early beginning of the process significantly increases the possibility of regaining the brain and body functions affected by stroke. Factors that can determine your time of healing and restoring normal function',
      date: 'August 23, 2024',
      link: '5-page'
    },
    {
      image: 'assets/blogs_main/world_brain_day.jpg',
      category_name: 'Neurology',
      title: 'Advancements in Neuroscience: World Brain Day 2024 and Research Highlights',
      description: 'Neurological disorders represent a significant health challenge today, spanning across continents. With hundreds of millions of people affected and millions of lives claimed every year, the burden of neurological disorders borne by people cannot be overstated. However, advances in medical science promise a new horizon of neurological care that aims to target existing neurological disorders',
      date: 'July 15, 2024',
      link: '7-page'
    },
    // new Neurology 21-07-25
    {
      image: "assets/blogs_main/acute_stroke_cause.jpg",
      category_name: "Neurology",
      title: "What is the Most Common Cause of Acute Stroke?",
      description: "When a blood vessel in the brain bursts or the blood flow to a specific part of the brain is suddenly disrupted, this marks the onset of an acute stroke. As a result of this disruption in blood flow, brain cells die due to lack of oxygen and nutrients. Early recognition of stroke is essential",
      date: "May 31, 2024",
      link: "7-page"
    },
    {
      image: "assets/blogs_main/epilepsy_surgery_treatment_success_rate_cost.jpg",
      category_name: "Neurology",
      title: "Epilepsy Surgery Types: Treatment, Success Rate, & Cost in India",
      description: "Surgery for epilepsy involves excising a part of the brain where seizures are most common. The best candidates for epilepsy surgery are those whose seizures consistently happen in one area of the brain. If at least two anti-seizure medications have failed to reduce seizures, it may be a possibility. With epilepsy surgery, seizures can be",
      date: "May 27, 2024",
      link: "7-page"
    },
    {
      image: "assets/blogs_main/role_of_er_brain_stroke.jpg",
      category_name: "Neurology",
      title: "The Role of ER in Brain Stroke",
      description: "Emergency Response (ER): Timely medical intervention is crucial for saving lives in cases of emergency conditions, such as an accident, heart attack, or brain stroke. However, the biggest challenge posed in such situations is understanding the type of emergency and reaching out to a hospital that is well-equipped with emergency medical facilities for tending to",
      date: "March 25, 2024",
      link: "9-page"
    },
    {
      image: "assets/blogs_main/neurological_disorders.jpg",
      category_name: "Neurology",
      title: "Everything You Need to Know About Neurological Disorders",
      description: "The human brain is quite extraordinary. Its astounding functions, which are composed of very intricate systems, have even surprised scientists and doctors. However, this intricate organ is as prone as any other organ to damage, and various factors can lead to disruptions in its normal functioning. Neurological disorders, a broad category encompassing a range of",
      date: "February 16, 2024",
      link: "11-page"
    },
    {
      image: "assets/blogs_main/migraine_headache_relief.jpg",
      category_name: "Neurology",
      title: "Migraines: Simple Steps to Head Off the Pain",
      description: "A migraine can be incredibly painful and may cause the affected individual serious agony. It starts with a pulsating pain deep within your head. It may feel as though your brain is throbbing with every heartbeat. This pain further extends from the area behind one eye to the other. Simultaneously, a feeling of nausea starts",
      date: "November 18, 2023",
      link: "13-page"
    },
    {
      image: "assets/blogs_main/dementia_alzheimers.jpg",
      category_name: "Neurology",
      title: "Dementia & Alzheimer’s – 10 Early Signs and Symptoms",
      description: "Catching dementia early and promptly starting treatment can significantly slow its progression, helping preserve cognitive abilities longer. Witnessing a loved one’s mental decline is undoubtedly difficult, but the early and middle stages still present opportunities for better outcomes through patience and compassion. In this article, we’ll explore subtle signs of dementia to monitor and when",
      date: "November 8, 2023",
      link: "13-page"
    },
    // new added 22-07-25
    {
      image: "assets/blogs_main/busting_myths_around_skincare.jpg",
      category_name: "Neurology",
      title: "Stroke Signs, Prevention & Awareness",
      description: "When the blood supply to the brain is disrupted and decreased, then brain stroke occurs. When the blood supply to some part of your brain is interrupted, then someone experiences a stroke. This happens primarily when clots or other obstructions block the flow of blood to the brain Types of Strokes: Ischemic Stroke – This",
      date: "November 15, 2021",
      link: "21-page"
    },
    {
      image: "assets/blogs_main/women_epilepsy_pregnancy.jpg",
      category_name: "Neurology",
      title: "Women with Epilepsy & Pregnancy",
      description: "Epilepsy throughout pregnancy raises concern, but most women who have epilepsy deliver healthy babies though they need special care during pregnancy.  Here is an excerpt from an interview by Dr G Pavan Kumar Reddy, Consultant Neurologist at OMNI Hospitals, Kurnool on women with epilepsy and pregnancy and its management.   Woman is known to be",
      date: "December 5, 2020",
      link: "24-page"
    },
    {
      image: "assets/blogs_main/epilepsy_seizures.jpg",
      category_name: "Neurology",
      title: "Know about Epilepsy (Seizures)",
      description: "Epilepsy is a neurological disorder in which a nerve cell activity is disturbed leading to a seizure or periods of unusual behaviour and sometimes loss of awareness. Epilepsy is the fourth common neurological disorder in the world. Both males or females can suffer from epilepsy irrespective of ethnicity or age. Anyone including children can develop",
      date: "November 21, 2020",
      link: "26-page"
    },
    {
      image: "assets/blogs_main/know_about_migraine.jpg",
      category_name: "Neurology",
      title: "ALL YOU NEED TO KNOW ABOUT MIGRAINE",
      description: "What is Migraine?  A migraine is a type of headache which is accompanied by nausea, vomiting and sensitivity to light. Migraines can last from 4 hours to 3 days and sometimes longer than that. In most people migraine headaches are common between ages 10 and 40.  What are causes of migraine?  The exact cause of",
      date: "September 15, 2020",
      link: "27-page"
    },
    {
      image: "assets/blogs_main/headaches_causes_treatment.jpg",
      category_name: "Neurology",
      title: "Headaches - Causes and Treatment",
      description: "What are the Reasons for Headaches? Headaches are a very common health problem that most people come across in their day-to-day lives due to severe stress. There are several reasons behind causing a headache frequently. When people get a headache due to stress, it can be cured by taking some rest for an adequate amount",
      date: "February 19, 2020",
      link: "29-page"
    },
    {
      image: "assets/blogs_main/neurological_issues_urban_lifestyle.jpg",
      category_name: "Neurology",
      title: "Neurological issues that arise due to leading an urban lifestyle",
      description: "The term “neurological disorder” applies to any condition that is caused by a dysfunction in part of the brain or nervous system, resulting in physical and/or psychological symptoms. All neurological disorders involve the brain, spinal column or nerves. Symptoms depend on where damage occurs. Areas that control movement, communication, vision, hearing or thinking can be",
      date: "September 10, 2019",
      link: "31-page"
    },


    // ***************** Orthopedic ***********
    {
      image: 'assets/blogs_main/total_knee_replacement_banner_blog.jpg',
      category_name: 'Orthopedics',
      title: 'How Total Knee Replacement Surgery Improves Quality of Life',
      description: 'Constant knee pain can make daily life feel like a struggle. Every day tasks like walking, climbing stairs, or even just standing for a while can become difficult. For many people, total knee replacement surgery is life-changing, they often say it gives them their life back. In this blog, we’ll break down how total knee',
      date: 'June 4, 2025',
      link: '1-page'
    },
    {
      image: "assets/blogs_main/total_knee.jpg",
      category_name: "Orthopedics",
      title: "Total Knee Replacement: A Step-by-step Guide to the Procedure & Recovery",
      description: "Knee issues can have a profound effect on daily living and comfort, whether it’s caused by Arthritis, injury or the natural wear and tear that comes with aging, chronic knee pain can limit mobility, making even everyday activities like walking, climbing stairs or getting out of a chair incredibly difficult. When non-surgical treatments no longer",
      date: "February 21, 2025",
      link: "3-page"
    },
    {
      image: 'assets/blogs_main/spinal_fusion_surgery.jpg',
      category_name: 'Orthopedics',
      title: 'A Step-by-Step Guide to Spinal Fusion Surgery: What to Expect Before, During & After',
      description: 'Spinal fusion surgery is a procedure aimed at joining two or more vertebrae in the spine, ultimately  preventing movement between them. It is commonly recommended for patients suffering from severe  back pain due to conditions such as degenerative disc disease, facet arthropathy, slippage of one vertebra  over the other, scoliosis, spinal fractures or herniated discs.',
      date: 'February 18, 2025',
      link: '3-page'
    },
    {
      image: 'assets/blogs_main/orthopedic_vizag.jpg',
      category_name: 'Orthopedics',
      title: 'Best Orthopedic Surgeon in Vizag: Your Ultimate Guide to Expert Care',
      description: 'Introduction : Orthopedic health is essential for maintaining mobility, flexibility, and an active lifestyle. Whether you’re experiencing joint pain, fractures, arthritis, or sports injuries, consulting the best orthopedic surgeon in Vizag can help you regain strength and improve your quality of life. Vizag (Visakhapatnam) is home to some of the most renowned orthopedic specialists and',
      date: 'February 7, 2025',
      link: '3-page'
    },
    {
      image: 'assets/blogs_main/orthopedic_care_vizag.jpg',
      category_name: 'Orthopedics',
      title: 'Advanced Orthopedic Care in Vizag: Joint Replacements and Sports Injury Treatments at OMNI RK Hospital',
      description: 'Orthopedic Care in Vizag Joint pain or a sports injury can disrupt your daily routine and hinder your quality of life. At OMNI RK Hospital in Vizag, our expert orthopedic surgeons are dedicated to providing comprehensive care to help you regain mobility and live pain-free. From advanced joint replacement surgeries to specialized sports injury treatments,',
      date: 'January 7, 2025',
      link: '3-page'
    },
    {
      image: 'assets/blogs_main/world_spine_day.jpg',
      category_name: 'Orthopedics',
      title: 'World Spine Day 2024: How to Prevent Back Pain Through Lifestyle Changes',
      description: 'World Spine Day 2024 Overview: World Spine Day is celebrated on 16 October every year to raise awareness of the importance of healthy spines. The primary objective of this worldwide campaign is to educate people about how they can maintain and improve their spines’ health. For World Spine Day 2024, the theme is “Support Your',
      date: 'October 16, 2024',
      link: '5-page'
    },
    {
      image: 'assets/blogs_main/minimally_invasive_spine_surgery.jpg',
      category_name: 'Orthopedics',
      title: 'Insights into Common Minimally Invasive Spine Surgery Procedures',
      description: 'Most spinal disorders can be treated non-surgically, with only a few requiring surgical intervention. In the realm of surgery, advancements worldwide focus on maximizing benefits while minimizing collateral damage. In this regard, minimally invasive spine surgery emerges as the preferred approach. One of the first questions patients often ask is, “Doctor, how long will the',
      date: 'October 14, 2024',
      link: '5-page'
    },
    {
      image: 'assets/blogs_main/treatments_ankle_ligament_injuries.jpg',
      category_name: 'Orthopedics',
      title: 'Effective Orthopaedic Treatments for Ankle Ligament Injuries',
      description: 'Overview of Sprained Ankle Ankle ligament injuries, such as a torn ligament, are common among people of all ages. These injuries can significantly impact physical activity, often leading to missed opportunities for athletes to participate in tournaments. A sprained ankle occurs when you twist or roll your ankle more awkwardly than its ordinary course of',
      date: 'August 27, 2024',
      link: '5-page'
    },
    {
      image: 'assets/blogs_main/expert_insights_preventing_injuries.jpg',
      category_name: 'Orthopedics',
      title: 'National Bone and Joint Day 2024: Expert Insights on Preventing Injuries',
      description: 'National Bone and Joint Day is observed on 4th August every year in India. This is a nationwide health campaign initiated by the Indian Orthopaedic Association (IOA) in 2021 to highlight the importance of strong bones and joints in people of all ages. The day is celebrated to raise awareness about the necessity of preserving',
      date: 'August 2, 2024',
      link: '6-page'
    },
    // new Orthopedics
    {
      image: "assets/blogs_main/common_sports_injuries.jpg",
      category_name: "Orthopedics",
      title: "Common Sports Injuries and How to Avoid Them",
      description: "Sports have always been important in encouraging people to be physically active, mentally healthy, and socially connected. Whether you’re a professional athlete or simply someone who enjoys an active lifestyle, sports injuries can be a significant setback. The term “sports injury” describes the many types of injuries that are often sustained when engaging in sports",
      date: "November 15, 2023",
      link: "13-page"
    },
    {
      image: "assets/blogs_main/joint_pain_winter_tips.jpg",
      category_name: "Orthopedics",
      title: "5 Ways to Reduce Joint Pain and Stiffness this Winter Season",
      description: "Introduction on Joint Pains The winter season brings good health to most people, but it can be particularly challenging for those with arthritis and chronic joint pain. Stiffness and pain in the joints can be caused by various factors, yet more people tend to complain about reduced mobility, joint pain, and stiffness during the winter.",
      date: "October 25, 2023",
      link: "13-page"
    },
    {
      image: "assets/blogs_main/joint_replacement.jpg",
      category_name: "Orthopedics",
      title: "How Joint Replacement Can Transform Your Daily Activities?",
      description: "With the increase in old age, people experience joint injuries which are due to conditions like arthritis, fractures, and joint abnormalities. These conditions might cause hindrances in the quality of life of the patient. Thus, doctors suggest and perform joint replacement surgery. Metals, ceramics, or robust plastics can be used to make the artificial joint",
      date: "September 26, 2023",
      link: "14-page"
    },
    // new added 22-07-25
    {
      image: "assets/blogs_main/prevent_sports_injuries.jpg",
      category_name: "Orthopedics",
      title: "8 Ways to Prevent Sports Injuries",
      description: "Sports injuries are becoming increasingly common and account for many injuries in children and adolescents. With more active children participating in sports and various kinds of activities, parents need to provide them with the right protective gear and minimise the occurrence of injuries as much as possible. While minor cuts and scratches are inevitable, the",
      date: "August 28, 2023",
      link: "14-page"
    },
    {
      image: "assets/blogs_main/spine_back_pain_treatment.jpg",
      category_name: "Orthopedics",
      title: "A Pain in the Back: When to Seek Medical Help for Spine Issues",
      description: "Lower back pain is a highly prevalent condition. At some point in their lives, most individuals have experienced back pain. It remains an ongoing issue for many people and is the leading cause of work absences and disability globally. Back pain can manifest in various ways, from mild discomfort lasting a few days to excruciating",
      date: "August 21, 2023",
      link: "14-page"
    },
    {
      image: "assets/blogs_main/maintaining_healthy_spine_tips_strong.jpg",
      category_name: "Orthopedics",
      title: "Maintaining a Healthy Spine: Tips for a Strong and Flexible Back",
      description: "Introduction of healthy spine A healthy spine posture is crucial for controlling the body’s vital functions. It provides structural support and maintains an upright posture, enabling us to move and protect the spinal cord and nerve roots. This, in turn, helps us perform everyday tasks with ease. Additionally, the spine plays a crucial role in",
      date: "August 14, 2023",
      link: "15-page"
    },
    {
      image: "assets/blogs_main/tennis_elbow_symptoms_treatment.jpg",
      category_name: "Orthopedics",
      title: "Tennis Elbow And Its Symptoms And Treatment",
      description: "What is a Tennis Elbow?  Tennis elbow or medically known as lateral epicondylitis, is a repetitive strain injury that impacts the outside of the elbow, specifically, the tendons that attach to the lateral epicondyle of the humerus bone. It is characterized by pain and a bony bump on the outside of the elbow, and soreness",
      date: "May 2, 2023",
      link: "15-page"
    },
    {
      image: "",
      category_name: "Orthopedics",
      title: "All You Need To Know About Shoulder Impingement",
      description: "Shoulder impingement is usually a reason for shoulder pain. A rotator cuff connects the upper arm bone and shoulder along with tendons. The acromion, present at the top of the shoulder, is where the rotator cuff is. If there is a shoulder impingement, your rotator cuff will snag or rub on the acromion. The area",
      date: "April 17, 2023",
      link: "16-page"
    },
    {
      image: "assets/blogs_main/all_u_need_know_about_shoulder_dislocation.jpg",
      category_name: "Orthopedics",
      title: "All You Need To Know About Shoulder Dislocation",
      description: "Known as the most mobile joint in the human body, the shoulder joint is characterized by a ball-and-socket mechanism where the head of the humerus bone fits into the glenoid cavity of the scapula. The shoulder’s ball-and-socket structure allows it to rotate in multiple directions, making it highly mobile. Though it’s attached to muscles, tendons,",
      date: "April 13, 2023",
      link: "16-page"
    },
    {
      image: "assets/blogs_main/robotic_surgeries_hip_knee_replacement.jpg",
      category_name: "Orthopedics",
      title: "What are Robotic Surgeries? How are they used for Hip and Knee replacement?",
      description: "Robotic Surgeries: The field of medicine is ever-evolving with advancements that were not even imaginable. The latest research & development in medical science aims to increase the success rates of complex procedures and ease things for patients. Robotic surgery or Robot-Assisted Surgery (RAS) is one such procedure that aims to perform complex surgeries with great",
      date: "January 11, 2023",
      link: "16-page"
    },
    {
      image: "assets/blogs_main/sports_injuries_treatments.jpg",
      category_name: "Orthopedics",
      title: "Sports Injuries & Treatments",
      description: "Sports could be played as an individual activity for fitness and fun or even as an athletic skill. Either way, sports are vital in various aspects of life. Sports activities have various benefits ranging from health to a healthy competitive culture amongst various geographical regions. Amidst sports comes along an inevitable part which is injuries.",
      date: "November 15, 2022",
      link: "17-page"
    },
    {
      image: "assets/blogs_main/orthopaedic_trauma.jpg",
      category_name: "Orthopedics",
      title: "Treatment & Management of Orthopaedic Trauma",
      description: "Trauma to the orthopaedic system refers to any serious injury to the bones, joints, and/or soft tissues caused by an external force. A car accident or fall, for instance, can cause these types of injuries, but not always. Besides trauma, overuse can also result in tibial stress fractures, which are reportedly caused by running long",
      date: "January 19, 2022",
      link: "20-page"
    },
    {
      image: "assets/blogs_main/knee_replacement.jpg",
      category_name: "Orthopedics",
      title: "Importance of Joint Replacement",
      description: "A joint replacement surgery relieves pain and restores near-normal range of motion and function in the affected joint. It involves removing the damaged cartilage and bone at the end of long bones and replacing them with an artificial metal joint. Hip, knee, and shoulder replacements are the most common among joint replacement surgeries. However, fingers,",
      date: "January 4, 2022",
      link: "20-page"
    },
    {
      image: "assets/blogs_main/spine_health_workfromhome.jpg",
      category_name: "Orthopedics",
      title: "Spine Health: How to take care of your spine while working from home",
      description: "Spine Problem Causes: Affected backs and spine problems are often the results of poor ergonomics and comfort zones when working from home. Sedentary lifestyles and poor sitting posture are among the leading sub-factors. Backaches during WFH are most often caused by staying physically inactive. The long-term effects of sitting or lying down with no exercise",
      date: "October 21, 2021",
      link: "21-page"
    },
    {
      image: "assets/blogs_main/common_sports_injuries_prevention.jpg",
      category_name: "Orthopedics",
      title: "Common Sports Injuries: Symptoms, Prevention & Treatment",
      description: "Sports are a fun alternative to keep ourselves fit & active. But it’s equally important to be aware of some of the sports injuries that can strike while playing a sport. Depending on how intense the injury is, we can treat some minor injuries at home while others require physical therapy and surgery. However, staying",
      date: "July 26, 2021",
      link: "22-page"
    },
    {
      image: "assets/blogs_main/winter_healthy_bones.jpg",
      category_name: "Orthopedics",
      title: "Winter and Healthy Bones",
      description: "Winter Bone Health Problems Our bone health is important to keep the body active and fit. The physical activity of people contracts during the winter season. Some common bone issues during winter are stiff muscles and joint pain are common problems faced during the winter season. Many people face these problems during this time of",
      date: "December 30, 2020",
      link: "22-page"
    },
    {
      image: "assets/blogs_main/healthy_spine.jpg",
      category_name: "Orthopedics",
      title: "Healthy Spine and a Strong Back",
      description: "The spine consists of 26 bones called vertebrae, which protect and support the spinal cord and nerves. A number of conditions and injuries can affect the spine, which can damage the vertebrae, cause pain, and limit mobility. Numerous conditions can affect the spine anywhere from the neck to the lower back. Some of the many",
      date: "December 11, 2020",
      link: "23-page"
    },
    {
      image: "assets/blogs_main/arthroscopy_blog.jpg",
      category_name: "Orthopedics",
      title: "Know more about Arthroscopy",
      description: "Arthroscopy is studying inside of a joint with a small size telescope with rod-lens system. It allows minimally invasive surgical treatment of joint problems. Over the last three decades like in other fields of medicine, minimally invasive surgery is done to solve joint problems and it has become a very popular treatment modality. Injuries of",
      date: "November 3, 2020",
      link: "26-page"
    },
    {
      image: "assets/blogs_main/non_union_long_bone_fractures.jpg",
      category_name: "Orthopedics",
      title: "An Insight Into Non-Union of Adult Long Bone Fractures",
      description: "Long bone fractures are the commonly encountered cases in orthopaedic practice. The working age groups (25-55 years) are the most affected and unless fracture heals (union) optimally restoring the normal function patients may have significant disability. Fractures when treated either by nonsurgical or surgical methods sometimes end up in non-union (bone does not heal). The",
      date: "September 29, 2020",
      link: "27-page"
    },
    {
      image: "assets/blogs_main/metastatic_pathological_fractures.jpg",
      category_name: "Orthopedics",
      title: "ROLE OF ORTHOPAEDICS IN METASTATIC PATHOLOGICAL FRACTURES",
      description: "Advancements in oncological and medical therapies mean that the life expectancy of the patients with Metastatic Bone Disease (MBD) is usually measured in years. Complications of Metastatic Bone Disease (MBD) can affect the patient’s quality of life, so making careful assessment and appropriate management of those patients is essential.  The roles of orthopaedic and spinal",
      date: "September 22, 2020",
      link: "27-page"
    },
    {
      image: "assets/blogs_main/hip_replacement_knee-replacement_surgery.jpg",
      category_name: "Orthopedics",
      title: "Hip Replacement and Knee Replacement Surgery",
      description: "Hip Joint and Knee Joint pain is one of the serious problems that usually affect aged and adult people. We witness this problem in just less number of children and young folks. However, if the knee and hit joint pain are too severe, there are few medications and other treatment options that help relieving the",
      date: "January 16, 2020",
      link: "30-page"
    },
    {
      image: "assets/blogs_main/metastatic_bone_tumors.jpg",
      category_name: "Orthopedics",
      title: "A scientific session on ‘Dealing with Metastatic bone tumors & its pain management’ being conducted by Dr. Kishore B. Reddy.",
      description: "Dr. Kishore B. Reddy conducted a scientific session on ‘Dealing with Metastatic bone tumors & its pain management’ on 4th August, 2018 at Hotel Green Park, Ameerpet,Hyderabad.",
      date: "October 22, 2019",
      link: "31-page"
    },
    {
      image: "assets/blogs_main/bone_tumours_symptoms_treatment.jpg",
      category_name: "Orthopedics",
      title: "Bone Tumours - Symptoms & Treatment",
      description: "What is a Bone Tumour? When the cells start to grow indefinitely in an abnormal pattern they form a lump of tissues. When these lumps form in your bone, it is known as bone tumors. Bone tumors are of two types: Benign and Malignant. Generally, there are 6 types of Benign Tumours: Osteochondromas Nonossifying fibroma",
      date: "May 24, 2018",
      link: "33-page"
    },
    {
      image: "assets/blogs_main/Joint Replacement Surgery – Hip & Knee",
      category_name: "Orthopedics",
      title: "Joint Replacement Surgery – Hip & Knee",
      description: "By Dr. Udai Prakash Dr.Udai Prakash is a consultant orthopedic and joint replacement surgeon at Udai Clinic Orthopedic Centre,Hyderabad.He holds",
      date: "November 24, 2015",
      link: "35-page"
    },
    {
      image: "assets/blogs_main/oh_my_back.jpg",
      category_name: "Orthopedics",
      title: "Oh My Back!",
      description: "By Dr. Raghava Dutt Mulukutla Dr.Raghava Dutt Mulukutla is a consultant orthopaedic and spine surgeon at Udai Omni Hospital, Hyderabad.He",
      date: "November 24, 2015",
      link: "35-page"
    },
    {
      image: "assets/blogs_main/total_compartmental.jpg",
      category_name: "Orthopedics",
      title: "Total Knee Replacement versus Partial Knee Replacement",
      description: "If you have been recommended a knee replacement then you may be a candidate for a partial (unicompartmental) knee replacement.You",
      date: "February 1, 2014",
      link: "36-page"
    },


    // ****************** */ Pulmonology ********************
    {
      image: 'assets/blogs_main/new_covid_variant.jpg',
      category_name: 'Pulmonology',
      title: 'New COVID Variants: What You Need to Know Now',
      description: 'The COVID-19 virus continues to generate variants and change considerably. The amount of overall risk to public health remains in a manageable place due to individuals who are immune due to vaccination, immunity due to infection, or reports of non-mastering signals. It is necessary to remain cognizant of the current variant and its symptoms for',
      date: 'May 29, 2025',
      link: '1-page'
    },
    {
      image: 'assets/blogs_main/impact_air_pollution_on.jpg',
      category_name: 'Pulmonology',
      title: 'The Impact of Air Pollution on Lung Health',
      description: 'Air pollution isn’t just an environmental concern, it’s a serious threat to your health, especially your lungs. As the air we breathe becomes increasingly contaminated with harmful particles and gases, the risks to our respiratory system continue to rise. Understanding the effects of air pollution on lung health is essential for prevention, early detection, and',
      date: 'May 27, 2025',
      link: '1-page'
    },
    {
      image: 'assets/blogs_main/pulmonologist_hyderabad.jpg',
      category_name: 'Pulmonology',
      title: 'Top Pulmonologists in Hyderabad: Your Guide to the Best Lung Specialists',
      description: 'Pulmonology is a specialized branch of medicine that focuses on diagnosing and treating diseases related to the respiratory system, including the lungs and airways. If you are experiencing persistent respiratory issues such as asthma, chronic cough, COPD, or lung infections, seeking expert medical attention from a top pulmonologist is crucial. Hyderabad, being a hub of',
      date: 'February 12, 2025',
      link: '3-page'
    },
    {
      image: 'assets/blogs_main/hmpv_symptoms_treatment.jpg',
      category_name: 'Pulmonology',
      title: 'Human Metapneumovirus (HMPV): Symptoms, Treatment, and Impact on Adults and Children',
      description: 'Human Metapneumovirus (HMPV) symptoms , part of the Pneumoviridae family, is a respiratory virus responsible for illnesses ranging from mild colds to severe lung infections like pneumonia and bronchiolitis. Despite being less recognized than influenza or Respiratory Syncytial Virus (RSV), HMPV respiratory virus is a significant contributor to respiratory illnesses globally, particularly during winter and',
      date: 'January 10, 2025',
      link: '3-page'
    },
    {
      image: "assets/blogs_main/acute_respiratory_failure.jpg",
      category_name: "Pulmonology",
      title: "The Impact of Acute Respiratory Failure on Lung Health",
      description: "Acute respiratory failure is a serious health condition that makes breathing difficult. It happens when the lungs can’t bring enough oxygen into the blood or eliminate enough carbon dioxide. This can harm organs and requires immediate medical care. It might happen suddenly or through ongoing breathing issues, often called acute and chronic respiratory failure.  What",
      date: "June 13, 2024",
      link: "7-page"
    },
    {
      image: "assets/blogs_main/tuberculosis_tb_treatment.jpg",
      category_name: "Pulmonology",
      title: "Tuberculosis TB: Symptoms, Causes, & Treatment",
      description: "Tuberculosis (TB) is an infectious disease caused by the bacterium Mycobacterium tuberculosis. These bacteria primarily target the lungs and other body parts. The disease traces back thousands of years and has caused havoc across continents, leading to widespread morbidity and mortality. Though there are major medical advancements and efforts to combat the disease, tuberculosis (TB)",
      date: "March 19, 2024",
      link: "10-page"
    },
    {
      image: "assets/blogs_main/tuberculosis_tb_treatment.jpg",
      category_name: "Pulmonology",
      title: "Bronchoscopy: Procedure, Benefits, Risk & Recovery",
      description: "Introduction Getting a clear view inside the lungs is important for doctors to catch and treat problems early. One way they do this is through a medical test called a bronchoscopy. Let’s discuss what this procedure involves.   Bronchoscopy – What is it? A bronchoscopy involves carefully inserting a long, thin tube equipped with a",
      date: "March 15, 2024",
      link: "10-page"
    },
    {
      image: "assets/blogs_main/lung_health_check_ups.jpg",
      category_name: "Pulmonology",
      title: "The Importance of Lung Health Check-ups",
      description: "Maintaining good health involves a holistic approach that encompasses various aspects of well-being, among which lung health stands as a crucial pillar. Our lungs, often overlooked in routine health evaluations, play a pivotal role in our overall vitality. Although most individuals don’t consider their lung health until a problem starts to show symptoms, it’s crucial",
      date: "January 8, 2024",
      link: "12-page"
    },
    {
      image: "assets/blogs_main/pneumonia_causes_symptoms.jpg",
      category_name: "Pulmonology",
      title: "Pneumonia: Causes, Symptoms, and Treatment",
      description: "Pneumonia Overview Pneumonia is a serious lung infection that affects people across age groups. Being well-informed can help people seek timely care when required and also take preventive measures. Therefore, we have provided a comprehensive guide to pneumonia by exploring its causes, risk factors, types, symptoms, diagnosis, and treatment options.  What is Pneumonia? Pneumonia is",
      date: "January 5, 2024",
      link: "12-page"
    },
    {
      image: "assets/blogs_main/chronic_obstructive_pulmonary_disease_awareness.jpg",
      category_name: "Pulmonology",
      title: "Chronic Obstructive Pulmonary Disease (COPD) Awareness",
      description: "Chronic obstructive pulmonary disease (COPD) is an umbrella term for a group of lung conditions, including emphysema, non reversible asthma, chronic bronchitis and certain types of bronchiectasis. These conditions can occur in combination. According to research conducted by the World Health Organization COPD affects a varying percentage of adults ranging from 4% to 20%. The",
      date: "January 3, 2024",
      link: "12-page"
    },
    {
      image: "assets/blogs_main/bronchitis_types_differences.jpg",
      category_name: "Pulmonology",
      title: "Understanding Acute vs. Chronic Bronchitis: What You Need to Know",
      description: "",
      date: "",
      link: "-page"
    },
    {
      image: "assets/blogs_main/impact_smoking_body_tips_how_quit.jpg",
      category_name: "Pulmonology",
      title: "Impact Of Smoking On The Body And Tips On How To Quit",
      description: "",
      date: "",
      link: "-page"
    },
    {
      image: "assets/blogs_main/summer_pulmonology.jpg",
      category_name: "Pulmonology",
      title: "Most Common Pulmonology Issues in Summers",
      description: "",
      date: "",
      link: "-page"
    },
    {
      image: "assets/blogs_main/asthma.jpg",
      category_name: "Pulmonology",
      title: "All About Asthma",
      description: "",
      date: "",
      link: "-page"
    },

    {
      image: "assets/blogs_main/winter_pulmonology.jpg",
      category_name: "Pulmonology",
      title: "Pulmonology & Treatment of Winter Related Diseases",
      description: "",
      date: "",
      link: "-page"
    },
    {
      image: "assets/blogs_main/about_influenza.jpg",
      category_name: "Pulmonology",
      title: "Know more about Influenza",
      description: "",
      date: "",
      link: "-page"
    },
    {
      image: "assets/blblogs_mainogs/smoking_covid_ninteen.jpg",
      category_name: "Pulmonology",
      title: "Smoking & COVID-19",
      description: "",
      date: "",
      link: "-page"
    },

    {
      image: "assets/blogs_main/copd_covid.jpg",
      category_name: "Pulmonology",
      title: "Know more about COPD & COVID-19",
      description: "",
      date: "",
      link: "-page"
    },
    {
      image: "assets/blogs_main/indoor_air_pollution.jpg",
      category_name: "Pulmonology",
      title: "Causes and Effects of Indoor Air Pollution",
      description: "",
      date: "",
      link: "-page"
    },
    {
      image: "assets/blogs_main/asthma_myths_facts.jpg",
      category_name: "Pulmonology",
      title: "7 Common Myths and Facts of Asthma",
      description: "",
      date: "",
      link: "-page"
    },


    // **************** Cardiologist ****************
    {
      image: 'assets/blogs_main/heart_health.jpg',
      category_name: 'Cardiology',
      title: 'Understanding the Impact of High Blood Pressure on Heart Health',
      description: 'Hypertension is often called a “silent killer” because you often will not have a physical experience that makes you aware of having high blood pressure. But just because you do not feel anything at the moment, does not mean this hypertensive process is not out there destroying you and your body, and your heart. We',
      date: 'May 16, 2025',
      link: '1-page'
    },
    {
      image: 'assets/blogs_main/Stress-and-Heart-Health.jpg',
      category_name: 'Cardiology',
      title: 'Stress and Heart Health: Understanding the Connection and How to Manage It',
      description: 'Stress is a common part of normal life, it is something that you cannot inherently remove from your daily life. Chronic stress can affect your body and specifically your heart. By understanding your heart, stress and how it applies to your heart health, as well as identifying ways to measure and manage stress, we hope',
      date: 'May 13, 2025',
      link: '1-page'
    },
    {
      image: 'assets/blogs_main/advanced_heart_treatment.jpg',
      category_name: 'Cardiology',
      title: 'Get Advanced Heart Treatment from the Best Cardiologist in Vizag',
      description: 'A Cardiology is a doctor who focuses on treating conditions affecting the heart and blood vessels. Cardiologists address any issues relating to the heart and assist in maintaining its health. They diagnose cardiac issues, treat them, and, if necessary, perform surgery to manage them. They also provide cardiac care and work to avoid cardiovascular problems.',
      date: 'November 21, 2024',
      link: '4-page'
    },
    {
      image: 'assets/blogs_main/world_heart_day.jpg',
      category_name: 'Cardiology',
      title: 'World Heart Day 2024: Expert Insights on Heart Health',
      description: 'Cardiovascular diseases have been one of the leading causes of death in the past few decades. World Heart Day is a global movement that aims to create awareness about cardiovascular diseases and promote the importance of adopting a healthy and heart-friendly lifestyle. It’s a worldwide campaign, and millions participate annually in raising heart health awareness.',
      date: 'September 25, 2024',
      link: ''
    },
    {
      image: 'assets/blogs_main/understanding_cardiac_emergencies.jpg',
      category_name: 'Cardiology',
      title: 'Understanding Cardiac Emergencies: Symptoms and Types',
      description: 'Our heart is a valuable organ, but do we really take proper care of it? As a result, cardiac emergencies have become common. Many dangerous conditions that might suddenly put a person’s life at risk are classified as cardiac crises. Heart attacks and sudden cardiac arrest are among the most severe and critical situations that',
      date: 'September 20, 2024',
      link: ''
    },
    {
      image: 'assets/blogs_main/living_with_ardiac_pacemaker.jpg',
      category_name: 'Cardiology',
      title: 'Living with a Cardiac Pacemaker: Tips for a Healthy Lifestyle',
      description: 'A pacemaker is an implantable device to regulate the heart’s rhythm. Its primary function is to ensure the correctness or to correct cardiac arrhythmia. Pacemaker procedures can be lifesaving, especially for patients with cardiac problems or patients with heart failure. After the cardiac pacemaker is inserted in your body, a normal beat of the heart',
      date: 'September 12, 2024',
      link: ''
    },
    {
      image: 'assets/blogs_main/treadmill_testing_helps_diagnose_heart_conditions.jpg',
      category_name: 'Cardiology',
      title: 'Treadmill Testing: How It Helps Diagnose Heart Conditions',
      description: 'Heart health is of great importance. A treadmill Test (TMT), also known as a stress test,  is one of the most effective methods to assess cardiac activity and the presence of any heart-related problems. It involves walking or running on the treadmill. A treadmill test for the heart is used to find out how well the',
      date: 'July 18, 2024',
      link: ''
    },
    {
      image: 'assets/blogs_main/cardiac_catheterization_benefits.jpg',
      category_name: 'Cardiology',
      title: 'Benefits of Cardiac Catheterization: Insights from Our Medical Team',
      description: 'Myocardial infarction, or heart attack, is a potentially life-threatening medical condition that must be dealt with immediately to avoid significant consequences or even death. Cardiac catheterization, as a diagnostic and therapeutic measure, is usually advised for patients with symptoms of a heart attack or other heart conditions. The test gives information regarding the condition of',
      date: 'July 5, 2024',
      link: ''
    },
    {
      image: 'assets/blogs_main/pacemaker_surgeon_selection.jpg',
      category_name: 'Cardiology',
      title: 'Choosing the Right Surgeon for Pacemaker Implantation Surgery',
      description: 'It is critical to ensure optimal cardiac health and to choose the best surgeon for pacemaker placement surgery. A pacemaker is a medical device that is implanted to keep the heart beating in a consistent and safe rhythm. Pacemakers can be used to treat a range of medical disorders, including bradycardia, heart failure, and hypertrophic',
      date: 'May 6, 2024',
      link: ''
    },
    {
      image: 'assets/blogs_main/cardiac_arrest_treatment.jpg',
      category_name: 'Cardiology',
      title: 'Cardiac Arrest: Causes, Symptoms & Treatment Options',
      description: 'Cardiac arrest refers to a sudden, unexpected loss of hearing function. Although it can be lethal, getting treatment as soon as possible can improve your prognosis.  Electrical impulses regulate the rhythm of the heartbeat. The heartbeat becomes irregular when the pattern of these impulses changes – also known as arrhythmia – whose intensity and severity',
      date: 'March 22, 2024',
      link: '9-page'
    },
    {
      image: 'assets/blogs_main/hypertension_awareness_blog.jpg',
      category_name: 'Cardiology',
      title: 'Hypertension: The Silent Killer - Unveiling the Dangers and Protecting Your Health',
      description: 'Overview Hypertension, or high blood pressure, is often called a “silent killer” because there are no obvious symptoms of this condition that may indicate that something is wrong. Thus, it may go unnoticed. When blood flows through the arteries, it puts some pressure against the walls of the arteries. Such pressure can fluctuate throughout the',
      date: 'February 20, 2024',
      link: ''
    },
    {
      image: 'assets/blogs_main/stress_heart_disease.jpg',
      category_name: 'Cardiology',
      title: 'How Does Stress Contribute To Heart Disease Risk?',
      description: 'Feeling stressed? It’s your body’s normal response to challenging situations. When stressed, your brain makes hormones like cortisol and adrenaline. Cortisol provides energy by releasing sugar into your blood, and adrenaline prepares you for ‘fight or flight’ by revving up your heart rate, breathing, and blood flow, preparing you to handle and cope with the',
      date: 'November 4, 2023',
      link: ''
    },
    {
      image: 'assets/blogs_main/heart_disease_prevention_tips.jpg',
      category_name: 'Cardiology',
      title: '8 Things You Can Do to Prevent Heart Disease and Stroke',
      description: 'The main causes of death globally are heart disease, heart attacks, and strokes. However, there is also good news: cardiovascular disease can be prevented in about 80% of instances. While certain risk factors, such as family history, gender, or age, cannot be changed, there are several approaches to minimise one’s risk of heart disease. By',
      date: 'October 10, 2023',
      link: ''
    },
    {
      image: 'assets/blogs_main/raise_low_blood_pressure_naturally.jpg',
      category_name: 'Cardiology',
      title: 'Raise Low Blood Pressure Naturally Through Diet',
      description: 'Low blood pressure, often known as hypotension, is defined as a blood pressure measurement less than 90/60 mm Hg. This medical condition affects a large number of individuals, especially as they get older. Low blood pressure can be triggered by a number of causes, including adverse reactions to medications and medical conditions such as diabetes.',
      date: 'October 3, 2023',
      link: ''
    },
    // new added 22-07-25
    {
      image: "assets/blogs_main/hypertension_causes_symptoms.jpg",
      category_name: "Cardiology",
      title: "High Blood Pressure (Hypertension) - Symptoms & Causes",
      description: "",
      date: "",
      link: "-page"
    },
    {
      image: "assets/blogs_main/heart_attack_warning_signs.jpg",
      category_name: "Cardiology",
      title: "Recognizing the Warning Signs: Symptoms of a Heart Attack",
      description: "",
      date: "",
      link: "-page"
    },
    {
      image: "assets/blogs_main/heart_disease_just_heart_attack.jpg",
      category_name: "Cardiology",
      title: "Heart Disease More Than Heart Attacks",
      description: "",
      date: "",
      link: "-page"
    },
    {
      image: "assets/blogs_main/heart_problems_diagnosis_treatment.jpg",
      category_name: "Cardiology",
      title: "Heart Problems, Diagnosis & Treatment",
      description: "",
      date: "",
      link: "-page"
    },
    {
      image: "assets/blogs_main/cardiac_arrest_young.jpg",
      category_name: "Cardiology",
      title: "Cardiac arrest in Youngsters – Causes & Prevention",
      description: "",
      date: "",
      link: "-page"
    },
    {
      image: "assets/blogs_main/blood_pressure.jpg",
      category_name: "Cardiology",
      title: "Know More about Blood Pressure",
      description: "",
      date: "",
      link: "-page"
    },
    {
      image: "assets/blogs_main/abt_heart_disease.jpg",
      category_name: "Cardiology",
      title: "Everything You Need to Know About Heart Disease",
      description: "",
      date: "",
      link: "-page"
    },
    {
      image: "assets/blogs_main/heart_failure.jpg",
      category_name: "Cardiology",
      title: "Heart Failure",
      description: "",
      date: "",
      link: "-page"
    },
    {
      image: "assets/blogs_main/cardiac_bypass_surgery.jpg",
      category_name: "Cardiology",
      title: "A case report on Minimal Invasive Cardiac Bypass Surgery",
      description: "",
      date: "",
      link: "-page"
    },
    {
      image: "assets/blogs_main/sudden_cardiac_arrest.jpg",
      category_name: "Cardiology",
      title: "Case Of Sudden Cardiac Arrest – The Golden Hour",
      description: "",
      date: "",
      link: "-page"
    },
    {
      image: "assets/blogs_main/cardiovascular_risk_factors.jpg",
      category_name: "Cardiology",
      title: "Cardiovascular Risk Factors",
      description: "",
      date: "",
      link: "-page"
    },
    {
      image: "assets/blogs_main/how_keep_your_heart_healthy.jpg",
      category_name: "Cardiology",
      title: "How To Keep Your Heart Healthy",
      description: "",
      date: "",
      link: "-page"
    },

    // *************** General Medicine ***********
    {
      image: 'assets/blogs_main/summer_heat.jpg',
      category_name: 'General Medicine',
      title: 'The Management of Chronic Illness During Summer Heat',
      description: 'Summer is typically viewed as the season of rest, relaxation, and enjoyment of the great outdoors. However, those with chronic conditions may find that rising temperatures present specific challenges. Managing chronic illness during the heat of the summer takes some extra care and attention. Heat and illness can be a tricky balance, hot weather can',
      date: 'May 9, 2025',
      link: ''
    },
    {
      image: 'assets/blogs_main/diabetes_heart_health.jpg',
      category_name: 'General Medicine',
      title: 'Managing Diabetes to Reverse and Prevent Heart Disease: Essential Tips for Protecting Your Heart',
      description: 'Managing Diabetes and Heart Health Diabetes is a chronic condition that affects millions globally, with its impact extending far beyond blood sugar control. One of the most significant risks associated with diabetes is the increased likelihood of heart disease. People with diabetes are at a higher risk of developing cardiovascular problems, such as heart attacks',
      date: 'January 10, 2025',
      link: ''
    },
    {
      image: 'assets/blogs_main/heat_stroke_summer.jpg',
      category_name: 'General Medicine',
      title: 'Heat Stroke Precautions: Tips to Avoid Dehydration in Summer',
      description: 'With rising temperatures soaring higher than 40°C in some places around India, it becomes imperative for everyone to stay cool, alert and hydrated this summer to avoid heat-related illnesses, such as dehydration, heat exhaustion, and heat stroke/summer stroke. Several heat wave warnings sweeping across the country have arisen, cautioning people to keep themselves safe during',
      date: 'May 2, 2024',
      link: ''
    },
    {
      image: 'assets/blogs_main/neurology_brain_health.jpg',
      category_name: 'General Medicine',
      title: 'Neurology: Latest Findings in Brain Health',
      description: 'Brain Health Overview The human brain is an intricate structure that constitutes billions of neurons, which still stuns scientists with its flexibility and sophistication. The neurological development of recent years has changed the field markedly, making the discovery of cognitive and brain health functions possible. From advances in comprehending neuroplasticity to revealing the processes behind',
      date: 'April 26, 2024',
      link: ''
    },
    {
      image: 'assets/blogs_main/varicose_vein_treatment.jpg',
      category_name: 'General Medicine',
      title: 'Say Goodbye to Varicose Veins with Our Effective Treatment Procedure',
      description: 'Varicose veins can be more than simply a cosmetic concern; if not addressed, they can bring discomfort and health problems. They may lead to discomfort, pain, and insecurity for people who have them. Although some people may seek Varicose vein treatment for cosmetic purposes, it’s important to realize that ignoring varicose veins can have major',
      date: 'April 19, 2024',
      link: '9-page'
    },
    {
      image: 'assets/blogs_main/world_health_day_lifestyle.jpg',
      category_name: 'General Medicine',
      title: 'World Health Day 2024: Healthy Lifestyle & Awareness',
      description: 'In the global effort to promote better lives and increase awareness around significant health concerns, World Health Day 2024 will mark yet another momentous milestone. This day, which falls on April 7th every year, is a powerful reminder of putting our health and well-being first in all aspects of life. World Health Day emphasises the',
      date: 'April 1, 2024',
      link: '9-page'
    },
    // new added 22-07-25
    {
      image: "assets/blogs_main/haemophilia.jpg",
      category_name: "General Medicine",
      title: "Know more about Haemophilia",
      description: "",
      date: "",
      link: "-page"
    },
    {
      image: "assets/blogs_main/thalassemia.jpg",
      category_name: "General Medicine",
      title: "Know more about Thalassemia",
      description: "",
      date: "",
      link: "-page"
    },
    {
      image: "assets/blogs_main/bodypain_syndrome.jpg",
      category_name: "General Medicine",
      title: "Approach to  body pain syndrome",
      description: "",
      date: "",
      link: "-page"
    },
    {
      image: "assets/blogs_main/dizziness_and_vertigo.jpg",
      category_name: "General Medicine",
      title: "Dizziness and Vertigo",
      description: "",
      date: "",
      link: "-page"
    },
    {
      image: "assets/blogs_main/viral_fever.jpg",
      category_name: "General Medicine",
      title: "Types of Viral Fever - Causes & Treatments",
      description: "",
      date: "",
      link: "-page"
    },
    {
      image: "assets/blogs_main/nurseaa.jpg",
      category_name: "General Medicine",
      title: "Nurses are playing a vital role in this pandemic - as always",
      description: "",
      date: "",
      link: "-page"
    },
    // ************** Dermatology ****************
    {
      image: 'assets/blogs_main/common_summer_skin_problems.jpg',
      category_name: 'Dermatology',
      title: 'Common Summer Skin Problems and How to Prevent Them',
      description: 'When the temperature rises, so do the chances of developing skin issues. Summer skin problems are common and can range from mild irritation to more serious reactions that require medical attention. With the combination of heat, sweat, and sun exposure, your skin can be especially vulnerable during the warmer months. Here are some common summer',
      date: 'May 7, 2025',
      link: ''
    },
    {
      image: "assets/blogs_main/winter_skin_hair_care.jpg",
      category_name: "Dermatology",
      title: "Winter Skin & Hair Care Guide",
      description: "",
      date: "",
      link: "-page"
    },
    {
      image: "assets/blogs_main/healthy_hair_tips.jpg",
      category_name: "Dermatology",
      title: "Dos And Don’ts For Healthy Hair",
      description: "",
      date: "",
      link: "-page"
    },
    {
      image: "assets/blogs_main/busting_myths_around_mkincare.jpg",
      category_name: "Dermatology",
      title: "Dermatology: Busting Myths Around Skincare",
      description: "",
      date: "",
      link: "-page"
    },
    {
      image: "assets/blogs_main/ageing_wrinkles.jpg",
      category_name: "Dermatology",
      title: "Ageing and Wrinkles are only an option Now!",
      description: "",
      date: "",
      link: "-page"
    },
    {
      image: "assets/blogs_main/holi_skin_protection.jpg",
      category_name: "Dermatology",
      title: "Protect the Skin",
      description: "",
      date: "",
      link: "-page"
    },


    // ************** Nephrologist ****************

    {
      image: 'assets/blogs_main/',
      category_name: 'Nephrology',
      title: 'Step-by-Step Guide to Managing Chronic Kidney Disease (CKD)',
      description: 'Chronic Kidney Disease (CKD) is a progressive condition where the kidneys gradually lose their ability to function over time. It affects millions of people worldwide and if left unmanaged, CKD can lead to kidney failure, requiring dialysis or a kidney transplant. Early detection and effective management can slow the progression of CKD, improve quality of',
      date: 'March 3, 2025',
      link: ''
    },
    {
      image: 'assets/blogs_main/causes_kidney_stones.jpg',
      category_name: 'Nephrology',
      title: 'Top 5 Causes of Kidney Stones in Young Adults and How to Prevent Them',
      description: 'Kidney stones are hard deposits made up of minerals that form in the kidneys. They can lead to intense pain and suffering, particularly for young people. To resolve this condition, one needs to know how these stones form, their symptoms, and what one can do to treat these stones. Causes of Kidney Stones in Young',
      date: 'December 6, 2024',
      link: ''
    },
    {
      image: 'assets/blogs_main/kidney_health_foods.jpg',
      category_name: 'Nephrology',
      title: 'Foods For Good Kidney Health',
      description: 'Introduction of Kidney Health: If you have kidney disease, you may need to adopt a specific nutritional plan to preserve kidney health as much as possible. A renal diet typically limits sodium, phosphorus, and potassium consumption. This regimen cannot heal your kidneys but may support their capacity. When the kidneys fail to function properly, waste,',
      date: 'March 11, 2024',
      link: ''
    },
    {
      image: 'assets/blogs_main/dark_yellow_urine_causes.jpg',
      category_name: 'Nephrology',
      title: 'Dark Yellow Urine Causes',
      description: 'Dark Yellow Urine: Urine is usually a pale yellow colour, indicating you are well-hydrated. However, sometimes urine can become darker in colour for various reasons. Very dark yellow urine can signify potential health issues that need medical attention.  Let’s explore what factors make urine dark, associated symptoms, how it is diagnosed & treated, prevention methods,',
      date: 'March 1, 2024',
      link: ''
    },
    {
      image: 'assets/blogs_main/health_risks_dehydration_summers.jpg',
      category_name: 'Nephrology',
      title: 'The Health Risks of Dehydration in Summer',
      description: 'Summertime heat waves will hurt our health. One of the most frequent ailments to which a person may be susceptible during the summer season is dehydration. It’s crucial to stay hydrated whilst the temperature rises and to drink lots of water. Dehydration occurs when our body loses more fluids than it can take in, and',
      date: 'February 27, 2024',
      link: ''
    },
    {
      image: 'assets/blogs_main/hemodialysis_vs_peritoneal_dialysis.jpg',
      category_name: 'Nephrology',
      title: 'Comparing Hemodialysis and Peritoneal Dialysis: A Comprehensive Guide',
      description: 'Dialysis is an incredible medical intervention that helps people with impaired kidney function. As the kidneys play a pivotal role in filtering waste and excess fluids from the blood, any dysfunction can lead to a buildup of toxins, posing a serious threat to overall health. Dialysis, a process replicating the kidney’s essential functions, becomes imperative',
      date: 'February 13, 2024',
      link: ''
    },
    {
      image: 'assets/blogs_main/kidney_stone.jpg',
      category_name: 'Nephrology',
      title: 'Most Advanced and Effective Kidney Stones Treatment',
      description: 'Leading the Way: Advanced and High-quality Kidney Stones Treatment Kidney stones, or “Nephrolithiasis” as it is medically known, are the solid minerals and salts that form in the kidneys. It can often lead to a disruption of the normal functioning processes of the body’s urinary system, which may be very painful and might pose many',
      date: 'January 31, 2024',
      link: ''
    },
    // new added 22-07-2025
    {
      image: "assets/blogs_main/nutrition_during_dialysis.jpg",
      category_name: "Nephrology",
      title: "Nutrition During Dialysis",
      description: "",
      date: "",
      link: "-page"
    },
    {
      image: "assets/blogs_main/kidney_diabetes.jpg",
      category_name: "Nephrology",
      title: "Taking Care of Your Kidneys in the Global Capital of Diabetes",
      description: "",
      date: "",
      link: "-page"
    },
    {
      image: "assets/blogs_main/common_kidney_diseases_symptoms_causes_treatment.jpg",
      category_name: "Nephrology",
      title: "Common Kidney Diseases – Symptoms, Causes and Treatment",
      description: "",
      date: "",
      link: "-page"
    },
    {
      image: "assets/blogs_main/chronic_kidney_disease_uddanam.jpg",
      category_name: "Nephrology",
      title: "Chronic kidney disease in Uddanam (Nephropathy)",
      description: "",
      date: "",
      link: "-page"
    },
    {
      image: "assets/blogs_main/common_myths_facts_about_kidney_transplant.jpg",
      category_name: "Nephrology",
      title: "6 Common Myths and Facts About Kidney Transplant",
      description: "",
      date: "",
      link: "-page"
    },
    // *************** General Surgery **********************
    {
      image: 'assets/blogs_main/abscess_drainage_surgery.jpg',
      category_name: 'General Surgery',
      title: 'Abscess Drainage Surgery: A Step-by-Step Procedure & Recovery',
      description: 'An abscess is a painful collection of pus that can form anywhere in the body as a result of infection. When the abscess does not heal on its own, or if it grows larger and causes discomfort or complications, abscess drainage surgery may be necessary. This procedure is designed to relieve pain, prevent the infection',
      date: 'February 24, 2025',
      link: ''
    },
    {
      image: 'assets/blogs_main/hernia_symptoms_treatment.jpg',
      category_name: 'General Surgery',
      title: 'What is Hernia?: Know Symptoms, Causes, Surgery, & Recovery Time',
      description: 'Hernia has become a very typical medical anomaly among people. It can usually be detected with ease as it is mass protruding and causes sharp pain. It might look like an odd bulge, sometimes occurring without any symptoms in the beginning but with discomfort or pain later. Most of the time, hernias may eventually require',
      date: 'May 20, 2024',
      link: ''
    },
    {
      image: 'assets/blogs_main/lap_appendicectomy.jpg',
      category_name: 'General Surgery',
      title: 'Safe and Effective: Lap Appendicectomy for Swift Recovery',
      description: 'Appendicectomy Overview  Appendicectomy: Appendicitis is an inflammatory condition of the appendix. It has become a fairly common disease that most people are familiar with. With a fast-progressing disease like appendicitis, time is of the essence; delaying intervention for appendicitis may even lead to death.  Advancements in research and technology have allowed surgeons to move from',
      date: 'May 14, 2024',
      link: ''
    },
    {
      image: 'assets/blogs_main/laparoscopic_gallstones.jpg',
      category_name: 'General Surgery',
      title: 'Laparoscopic Surgery for Gallstones: Quick and Easy Recovery',
      description: 'Overview The gallbladder is a small, hollow organ that stores bile for digesting fat in the small intestine. Gallbladder removal is a commonly performed surgical procedure for treating various gallbladder diseases. It is possible to live a healthy life after having the gallbladder removed.  With advancements in clinical technology, minimally invasive procedures of treatment have',
      date: 'May 10, 2024',
      link: ''
    },
    {
      image: 'assets/blogs_main/laser_piles_treatment.jpg',
      category_name: 'General Surgery',
      title: 'Laser Piles Treatment: 10 Reasons Why you Should Opt for Surgery',
      description: 'Piles, medically known as haemorrhoids, is a common condition that affects thousands of individuals worldwide and can seriously impact one’s quality of life. Although piles may not threaten life, they should be handled to reduce pain and suffering and the possibility of consequences. Changing particular foods and taking over-the-counter pain relievers are the standard methods',
      date: 'April 22, 2024',
      link: ''
    },
    // new added 22-07-25
    {
      image: "assets/blogs_main/managing_chronic_hemorrhoids.jpg",
      category_name: "General Surgery",
      title: "Managing Chronic Hemorrhoids",
      description: "",
      date: "",
      link: "-page"
    },
    {
      image: "assets/blogs_main/daycare_surgery.jpg",
      category_name: "General Surgery",
      title: "Everything You Need to Know About Daycare Surgeries",
      description: "",
      date: "",
      link: "-page"
    },
    {
      image: "assets/blogs_main/piles_fistula_fissures_treatment.jpg",
      category_name: "General Surgery",
      title: "Piles, Fistula and Fissures - Symptoms and Treatment Methods",
      description: "",
      date: "",
      link: "-page"
    },

    // **************** Surgical Gastroenterology ***********
    {
      image: 'assets/blogs_main/best_treatment_for_files.jpg',
      category_name: 'Surgical Gastroenterology',
      title: 'Best Treatment for Piles Surgery: A Complete Guidance',
      description: 'Piles are swollen and inflamed blood vessels in the anal or rectal area, which can result in various symptoms, including pain, itching, and bleeding. While mild cases can often be managed with lifestyle changes and medication, severe cases may require surgical intervention. If you’re looking for the best treatment for piles surgery, this comprehensive guide',
      date: 'February 14, 2025',
      link: ''
    },
    // new added 22-07-25
    {
      image: "assets/blogs_main/surgical_gastroenterology_know_gallbladder_gallstones.jpg",
      category_name: "Surgical Gastroenterology",
      title: "Surgical Gastroenterology - Know more about Gallbladder and Gallstones",
      description: "",
      date: "",
      link: "-page"
    },

    // ********************** Maternity Care ********************
    {
      image: 'assets/blogs_main/prenatal_care.jpg',
      category_name: 'Maternity Care',
      title: 'The Importance of Prenatal Care: How Regular Check-Ups Benefit You and Your Baby - for Vizag',
      description: 'Prenatal Care in Vizag Pregnancy is an incredible phase of life, brimming with excitement, curiosity, and love. However, it’s also a time that calls for careful attention to health and well-being. Ensuring both you and your baby are in the best possible health throughout this journey is crucial, and that’s where regular Best parental care',
      date: 'February 10, 2025',
      link: ''
    },
    // ********************** Pediatrics ********************
    {
      image: 'assets/blogs_main/pediatric_neonatal_seizures.jpg',
      category_name: 'Pediatrics',
      title: 'Expert Care for Pediatric Seizures & Neonatal Seizures at Omni RK Hospitals',
      description: 'Seizures in children and newborns are critical health concerns that demand prompt and specialized medical attention. At Omni RK Hospitals, we offer comprehensive care for pediatric and neonatal seizures, ensuring your child receives the best possible treatment. Understanding Pediatric Seizures Pediatric seizures are sudden, uncontrolled electrical disturbances in the brain, leading to various symptoms such',
      date: 'January 2, 2025',
      link: ''
    },
    // new added 22-07-25
    {
      image: "assets/blogs_main/down_syndrome_scaled.jpg",
      category_name: "Pediatrics",
      title: "Down Syndrome: Myths & Facts",
      description: "",
      date: "",
      link: "-page"
    },
    {
      image: "assets/blogs_main/acute_gastroenteritis_children.jpg",
      category_name: "Pediatrics",
      title: "KNOW MORE ABOUT ACUTE GASTROENTERITIS IN CHILDREN",
      description: "",
      date: "",
      link: "-page"
    },
    {
      image: "assets/blogs_main/preventive_steps_treat_children_with_ADHD.jpg",
      category_name: "Pediatrics",
      title: "Attention Deficit Hyperactivity Disorder – Preventive Steps to Treat Children with ADHD",
      description: "",
      date: "",
      link: "-page"
    },

    // ********************** Urology ********************

    {
      image: 'assets/blogs_main/when_see_urologist.jpg',
      category_name: 'Urology',
      title: 'When to See a Urologist: Consult Best Urologist in Kukatpally',
      description: 'How Do You Know That You Need to Consult a Urologist? With age, an individual’s health needs change, and the risks posed by specific health issues increase. People should routinely consult a doctor after they turn 40, as they are at higher risk for certain health conditions that were less likely when they were younger.',
      date: 'November 25, 2024',
      link: ''
    },
    {
      image: 'assets/blogs_main/common_urology_conditions_symptoms_treatment.jpg',
      category_name: 'Urology',
      title: 'Identifying Common Urology Conditions, Their Symptoms, and Treatment Methods',
      description: 'In order to regulate, guide, and eliminate waste from our pee, our urinary system works extremely hard. This system consists of several moving parts, such as your bladder, ureters, urethra, and even kidneys. Just like any other organs within our bodies, the urinary system could experience various diseases. These conditions or disorders are commonly known',
      date: 'November 14, 2024',
      link: ''
    },
    // new added 22-07-25
    {
      image: "assets/blogs_main/hydration_uti_prevention.jpg",
      category_name: "Urology",
      title: "Hydration and UTI Prevention: The Importance of Drinking Enough Water",
      description: "",
      date: "",
      link: "-page"
    },
    {
      image: "assets/blogs_main/might_living_with_kidney_stones.jpg",
      category_name: "Urology",
      title: "Signs That You Might Be Living With Kidney Stones",
      description: "",
      date: "",
      link: "-page"
    },

    // ********************** Oncology ********************

    {
      image: 'assets/blogs_main/pinktober_breast_cancer_awareness.jpg',
      category_name: 'Oncology',
      title: 'The Impact of Pinktober: A Historical Overview of Breast Cancer Awareness',
      description: 'Breast Cancer Awareness Month plays a vital role in raising awareness and providing support for women’s breast health. Its impact can be summarised in the following key areas: Global Awareness: What began in the US has grown into a worldwide campaign. Countries participate in Pinktober with unique variations, including international events and lighting famous monuments',
      date: 'October 28, 2024',
      link: ''
    },
    {
      image: 'assets/blogs_main/world_lymphoma_awareness_day.jpg',
      category_name: 'Oncology',
      title: 'World Lymphoma Awareness Day 2024: Its Impact on Improving Patient Outcomes',
      description: 'Cancer organizations across the globe observe the World’s Lymphoma Awareness Day on the 15th of September to let the world know about one of the most advanced forms of cancer that is linked with the Lymphatic system. It is a day dedicated to patient advocacy, raising healthcare awareness about the importance of early diagnosis, exploring',
      date: 'September 15, 2024',
      link: ''
    },
    {
      image: "assets/blogs_main/lung_cancer_day.jpg",
      category_name: "Oncology",
      title: "Important Facts to Know on Lung Cancer Day 2024",
      description: "Introduction Lung cancer remains the leading cause of cancer-related deaths worldwide. Therefore, it is very important to raise awareness around it. World Lung Cancer Day is observed on the first of August every year, and its main aim is to spread awareness about lung cancer, how it can be prevented, and the importance of an",
      date: "August 1, 2024",
      link: ""
    },
    {
      image: "assets/blogs_main/world_cancer_day.jpg",
      category_name: "Oncology",
      title: "World Cancer Day",
      description: "Introduction World Cancer Day celebrated every year on February 4th, is a significant day that unites people from across the globe in their collective efforts to battle cancer and spread awareness around it. This day serves to educate on preventative actions and also helps in building a sense of unity in overcoming one of the",
      date: "February 3, 2024",
      link: "11-page"
    },
    {
      image: "assets/blogs_main/breast_cancer_lifestyle_tips.jpg",
      category_name: "Oncology",
      title: "8 Lifestyle Changes to Help Reduce Breast Cancer Risk",
      description: "Breast Cancer is the second most common cause of cancer-related mortality in women. The diagnosis has a profound impact on the patient’s life and those around them as well. An increasing amount of evidence indicates that lifestyle decisions can significantly reduce the chance of developing breast cancer, even considering hereditary and environmental variables that can",
      date: "October 28, 2023",
      link: "13-page"
    },
    // new added 22-07-25
    {
      image: "assets/blogs_main/cancer_an_endemic.jpg",
      category_name: "Oncology",
      title: "Cancer An Endemic",
      description: "",
      date: "",
      link: "-page"
    },
    {
      image: "assets/blogs_main/positivity_breast_cancer.jpg",
      category_name: "Oncology",
      title: "5 Reasons Why Positivity is Essential During Breast Cancer Treatment",
      description: "",
      date: "",
      link: "-page"
    },
    {
      image: "assets/blogs_main/cancer_myths_facts.jpg",
      category_name: "Oncology",
      title: "Cancer Myths & Facts",
      description: "",
      date: "",
      link: "-page"
    },
    {
      image: "assets/blogs_main/breast_cancer_awareness.jpg",
      category_name: "Oncology",
      title: "Breast Cancer: All You Need To Know",
      description: "",
      date: "",
      link: "-page"
    },


    // ********************* Infectious Diseases *******************
    {
      image: "assets/blogs_main/flu_prevention_guide.jpg",
      category_name: "Infectious Diseases",
      title: "How to Prevent the Flu After Exposure",
      description: "The flu is also known as INFLUENZA, and it is a contagious respiratory illness caused by influenza viruses. It can easily spread from one person to another, especially in crowded areas. It has the potential to be fatal and cause hospital stays, complications including pneumonia, and even death. In case you have been exposed to",
      date: "October 25, 2024",
      link: "4-page"
    },
    {
      image: "assets/blogs_main/world_malaria_day.jpg",
      category_name: "Infectious Diseases",
      title: "World Malaria Day 2024: Global Initiatives for Malaria Eradication",
      description: "Every year on April 25th, the world observes World Malaria Day to mark the critical nature of the ongoing fight against one of the most fatal and oldest diseases. Once more, in 2024, people will be focusing on this global health problem and considering the work that needs to be done to combat malaria and",
      date: "April 15, 2024",
      link: "9-page"
    },
    {
      // new web -page-12
      image: "assets/blogs_main/tropical_malaria.jpg",
      category_name: "Infectious Diseases",
      title: "Tropical Malaria: Early Signs & Effective Treatments",
      description: "Overview Malaria is an infectious disease caused by a parasitic infection that is spread to humans through the bite of infected mosquitos. It is manifested by fever along with chills & rigours. Malaria can be prevented by taking a malaria vaccine and proper precautions to avoid getting bit by a mosquito. Timely malaria tropical disease",
      date: "June 26, 2024",
      link: "7-page"
    },
    {
      image: "assets/blogs_main/monsoon_diseases.jpg",
      category_name: "Infectious Diseases",
      title: "Preventing Monsoon Diseases: Tips for a Healthy Rainy Season",
      description: "Monsoon Diseases Overview With its cool weather and soothing showers, the monsoon season provides much-needed respite from the extreme temperatures of summer. However, this season, characterised by heavy rainfall and increased humidity, also brings many health challenges. Infections are more common during this season because the warm, humid climate is ideal for the growth of",
      date: "June 17, 2024",
      link: "7-page"
    },
    {
      image: "assets/blogs_main/covid_variant.jpg",
      category_name: "Infectious Diseases",
      title: "Precautions, Symptoms, and Treatment for the New Covid Variant JN.1",
      description: "New Covid JN.1 Variant: Precautions, Symptoms, and Treatment Covid JN.1 Variant Symptoms, Treatment and Precautions: All you need to know. A Comprehensive Guide to Precautions, Symptoms, & Treatment for the New Covid JN.1 Variant Introduction of JN.1 Variant The emergence of new variants of the coronavirus continues to pose challenges in the ongoing battle against",
      date: "January 24, 2024",
      link: "12-page"
    },
    // new added 22-07-25
    {
      image: "assets/blogs_main/essential_healthy_lifestyle.jpg",
      category_name: "Infectious Diseases",
      title: "Typhoid Prevention: Essential Tips for a Healthy Lifestyle",
      description: "",
      date: "",
      link: "-page"
    },
    {
      image: "assets/blogs_main/omicron_prevention.jpg",
      category_name: "Infectious Diseases",
      title: "Understanding OMICRON: Preventive Measures",
      description: "",
      date: "",
      link: "-page"
    },
    {
      image: "assets/blogs_main/second_wave_covid.jpg",
      category_name: "Infectious Diseases",
      title: "All You Need to Know About the Second Wave of COVID-19",
      description: "",
      date: "",
      link: "-page"
    },
    {
      image: "assets/blogs_main/people_with_HIV_AIDS.jpg",
      category_name: "Infectious Diseases",
      title: "COVID-19 & People with HIV/AIDS",
      description: "",
      date: "",
      link: "-page"
    },
    {
      image: "assets/blogs_main/stay_safe_monsoon.jpg",
      category_name: "Infectious Diseases",
      title: "Stay Safe and Healthy This Monsoon",
      description: "",
      date: "",
      link: "-page"
    },
    {
      image: "assets/blogs_main/panic_blog_image.jpg",
      category_name: "Infectious Diseases",
      title: "Do Not Panic",
      description: "",
      date: "",
      link: "-page"
    },
    {
      image: "assets/blogs_main/coronavirus_info.jpg",
      category_name: "Infectious Diseases",
      title: "Everything you need to know about Coronavirus",
      description: "",
      date: "",
      link: "-page"
    },
    {
      image: "assets/blogs_main/dengue_causes_symptoms_treatment_precautions.jpg",
      category_name: "Infectious Diseases",
      title: "Dengue - Causes, Symptoms, Treatment and Precautions",
      description: "",
      date: "",
      link: "-page"
    },


    // **************** Neurosurgery **********************
    {
      image: "assets/blogs_main/brain_tumours.jpg",
      category_name: "Neurosurgery",
      title: "Early Warning Signs of Brain Tumours and Treatment Importance",
      description: "Brain tumours are severe medical conditions that can affect anybody at any stage of life. Primary brain tumours begin their growth in the brain. Cancer can also spread directly to the brain from other areas of the body; these are commonly referred to as secondary brain tumours or metastatic brain tumours. Therefore, it is essential",
      date: "August 20, 2024",
      link: "6-page"
    },
    // **************** ENT **********************
    {
      image: "assets/blogs_main/comprehensive_overview_min.jpg",
      category_name: "ENT",
      title: "Which Procedure for Snoring is Right for You?",
      description: "Snoring is often associated with sleeping or deep slumber, and may not seem like a problem to many people. But it can become troublesome for those sleeping around the one snoring. Aside from this inconvenience to a good night’s sleep, it obstructs airflow through the nose and mouth. This obstruction is what leads to vibration",
      date: "July 22, 2024",
      link: "6-page"
    },
    {
      image: "assets/blogs_main/hearing_loss_types_causes.jpg",
      category_name: "ENT",
      title: "Hearing Loss: Types, Causes, Symptoms & Treatment",
      description: "One of our most vital senses is hearing, which helps us successfully communicate with each other, interact with the environment and perceive all sorts of sounds. It is also true that the quality of life of a person may be notably affected when their hearing ability worsens. Hearing impairment affects millions of people all around",
      date: "March 2, 2024",
      link: "10-page"
    },
    {
      image: "assets/blogs_main/sinusitis_symptoms_causes_treatment.jpg",
      category_name: "ENT",
      title: "Sinusitis: Symptoms, Causes & Treatment",
      description: "Sinusitis Introduction Sinusitis are air-filled spaces in the forehead, nose, and cheeks, which can get inflamed. As a result of inflammation, affected individuals experience facial pain or localised pain depending on the area that is stuffed, a stuffy or runny nose, and even fever or other symptoms. This inflammation is medically known as sinusitis.  Symptoms",
      date: "January 29, 2024",
      link: "11-page"
    },
    {
      image: "assets/blogs_main/adenoids_treatment.jpg",
      category_name: "ENT",
      title: "Understanding Adenoids — Its Causes, Symptoms, and Treatment",
      description: "What are Adenoids? Adenoids are glands located just behind the nasal passage which form a part of the body’s immune system. These are a patch of tissues which, along with the tonsils, form a part of the lymphatic system. Together, they work to clear away infections and keep the balance of body fluids. They also",
      date: "September 30, 2023",
      link: "14-page"
    },
    // new added 22-07-25
    {
      image: "assets/blogs_main/chronic_sinusitis_causes_symptoms_treatment.jpg",
      category_name: "ENT",
      title: "Understanding Chronic Sinusitis: Causes, Symptoms, and Treatment Options",
      description: "",
      date: "",
      link: "-page"
    },
    {
      image: "assets/blogs_main/hearing_problems_in_children.jpg",
      category_name: "ENT",
      title: "Hearing Problems in Children",
      description: "",
      date: "",
      link: "-page"
    },

    // ***************** Gynecology ***************
    {
      image: "assets/blogs_main/post_c_section_back_pain.jpg",
      category_name: "Gynecology",
      title: "Post-C-Section Recovery: When to Worry About Back Pain",
      description: "Post C-section: After delivering your baby, you’d probably feel elated and overwhelmed holding your little bundle of joy. If you have given birth via cesarean section or C-section, you’re also undergoing recovery from a major abdominal surgery while dealing with postpartum issues, like mood swings, postpartum bleeding, and swollen breasts. Back pain is among the",
      date: "July 1, 2024",
      link: "7-page"
    },
    {
      image: "assets/blogs_main/womens_health_awareness.jpg",
      category_name: "Gynecology",
      title: "Women’s Health Awareness",
      description: "Introduction of Women’s Health There has been a growing concern over women’s health in recent times, as lifestyle changes have led to an increase in women’s health issues. Adopting prevention strategies like early diagnosis and timely treatment is the key to healthy and happy lives.  Therefore, let’s explore the major women’s health concerns faced by",
      date: "March 7, 2024",
      link: "10-page"
    },
    {
      image: "assets/blogs/cervical_cancer.webp",
      category_name: "Gynecology",
      title: "A Comprehensive Guide to Cervical Cancer Care",
      description: "All you need to know about Cervical Cancer A Comprehensive Guide to Cervical Cancer Care What Every Woman Should Know About Cervical Cancer: Causes, Symptoms & Treatment. The reproductive health of women is incredibly vital to their overall well-being. Yet several women keep these issues affecting their reproductive health shrouded in secrecy, misinformation, and stigma.",
      date: "January 19, 2024",
      link: "12-page"
    },
    {
      image: "assets/blogs_main/endometriosis_fertility.jpg",
      category_name: "Gynecology",
      title: "Endometriosis - Its Role in Female Fertility",
      description: "",
      date: "",
      link: "-page"
    },
    {
      image: "assets/blogs_main/laparoscopic_surgery.jpg",
      category_name: "Gynecology",
      title: "Everything you need to know about Laparoscopic Surgery",
      description: "",
      date: "",
      link: "-page"
    },
    {
      image: "assets/blogs_main/managing_pregnancy_during_coronavirus_disease.jpg",
      category_name: "Gynecology",
      title: "Managing Pregnancy during the Coronavirus Disease by Dr MNV Pallavi",
      description: "",
      date: "",
      link: "-page"
    },
    {
      image: "assets/blogs_main/pcos_how_can_treated.jpg",
      category_name: "Gynecology",
      title: "PCOS Symptoms, Causes, and Treatment",
      description: "",
      date: "",
      link: "-page"
    },
    {
      image: "assets/blogs_main/heavy_menstrual_bleeding.jpg",
      category_name: "Gynecology",
      title: "Heavy Menstrual Bleeding",
      description: "",
      date: "",
      link: "-page"
    },
    // ********** Surgical Oncology ***************
    // new added 22-07-25
    {
      image: "assets/blogs_main/whipple_surgery.jpg",
      category_name: "Surgical Oncology",
      title: "Whipple Surgery Explained: Purpose, Risks, and Treatment Process",
      description: "",
      date: "",
      link: "-page"
    },
    // ****************** Vascular Surgery *********************
    {
      image: "assets/blogs_main/vascular_surgery.jpg",
      category_name: "Vascular Surgery",
      title: "What is Vascular Surgery? Early Detection and Treatment Options",
      description: "Introduction Vascular surgery refers to a particular subset of surgical procedures that focus on treating conditions and disorders related to the blood vessels in the body. It is an intricate surgery that targets the arteries, veins, and lymphatic vessels to restore blood flow and function, thus enhancing the patient’s quality of life. Vascular surgery may",
      date: "April 5, 2024",
      link: "9-page"
    },
    // new added 22-07-25
    {
      image: "assets/blogs_main/know_about_varicose_veins.jpg",
      category_name: "Vascular Surgery",
      title: "What You Must Know About Varicose Veins",
      description: "",
      date: "",
      link: "-page"
    },
    {
      image: "assets/blogs_main/pad_symptoms_causes_treatment.jpg",
      category_name: "Vascular Surgery",
      title: "Peripheral Artery Disease (PAD): Symptoms, Causes and Treatment",
      description: "",
      date: "",
      link: "-page"
    },
    // ****************** Endocrinology *********************
    {
      image: "assets/blogs_main/obesity_symptoms_causes.jpg",
      category_name: "Endocrinology",
      title: "Obesity – Symptoms & Causes",
      description: "Obesity Overview Obesity is a common condition characterized by excessive body mass. It is often a long-term or chronic health condition that progresses over time. Having excessive body fat may deteriorate health greatly and increase the risk of many health conditions, including high blood sugar and pressure, heart diseases, etc. It is possible to improve",
      date: "March 4, 2024",
      link: "10-page"
    }, {
      image: "assets/blogs_main/thyroid_what_types_causes_symptoms.jpg",
      category_name: "Endocrinology",
      title: "Thyroid: What it is, Types, Causes & Symptoms",
      description: "Introduction The thyroid gland is an essential endocrine gland in the body that produces and secretes hormones responsible for many crucial functions in the body, particularly the metabolism and energy utilisation aspects. Having more or less than the normal amount of thyroid hormones can disrupt such processes in the body, leading to appearance of adverse",
      date: "January 17, 2024",
      link: "12-page"
    },
    // new added 22-07-25
    {
      image: "assets/blogs_main/diabetes_info.jpg",
      category_name: "Endocrinology",
      title: "Diabetes: Everything you need to know",
      description: "",
      date: "",
      link: "-page"
    },
    {
      image: "assets/blogs_main/diabetic_foot_care.jpg",
      category_name: "Endocrinology",
      title: "Diabetic Foot Care",
      description: "",
      date: "",
      link: "-page"
    },
    // ****************** General Health *********************
    {
      image: "assets/blogs_main/importance_regular_checkups.jpg",
      category_name: "General Health",
      title: "The Importance of Regular Health Check-ups",
      description: "In this fast-moving world, it is normal to be caught up in the whirlwind of life and forget about health. However, regular health checkups are important in maintaining good health and preventing potential health issues early enough. This blog delves into the significance of standard medical examinations, individuals who require them, what these examinations involve,",
      date: "February 6, 2024",
      link: "11-page"
    },
    // new added 22-07-25
    {
      image: "assets/blogs_main/stress_its_impact_health.jpg",
      category_name: "General Health",
      title: "Stress And Its Impact on Health",
      description: "",
      date: "",
      link: "-page"
    },
    {
      image: "assets/blogs_main/obesity_health_risks.jpg",
      category_name: "General Health",
      title: "Obesity Health Risks: Things to Know",
      description: "",
      date: "",
      link: "-page"
    },
    {
      image: "assets/blogs_main/telemedici_new_leap.jpg",
      category_name: "General Health",
      title: "TELEMEDICINE – NEW LEAP IN HEALTHCARE",
      description: "",
      date: "",
      link: "-page"
    },
    // ****************** Psychiatry *********************
    {
      image: "assets/blogs_main/mental_health_awareness.jpg",
      category_name: "Psychiatry",
      title: "Mental Health Awareness",
      description: "What is Mental Health Awareness? Mental health awareness refers to efforts focused on building collective understanding regarding emotional, psychological, and social well-being in human beings. It involves disseminating helpful information to dispel myths and stereotypes surrounding mental health conditions. The goal is to create more compassionate, supportive communities for those managing mental health concerns. Ideally,",
      date: "December 22, 2023",
      link: "12-page"
    },
    // new added 22-07-25
    {
      image: "assets/blogs_main/stress_anxiety.jpg",
      category_name: "Psychiatry",
      title: "Tips for Stress and Anxiety Management",
      description: "",
      date: "",
      link: "-page"
    },
    {
      image: "assets/blogs_main/causes_depression_treatment.jpg",
      category_name: "Psychiatry",
      title: "Depression - How is it caused and how can it be treated?",
      description: "",
      date: "",
      link: "-page"
    },


    // ****************** General Health & Wellness *********************
    {
      image: "assets/blogs_main/healthy_living_nutrition.jpg",
      category_name: "General Health & Wellness",
      title: "Healthy Living and Nutrition",
      description: "Introduction of Healthy Lifestyle: Living a healthy life remains essential for everyone who seeks a high quality of life. Eating right, being active, and managing stress positively affect our health. We can significantly minimise the risks for various chronic diseases, keep fit, feel fresher and live longer if we are smart about our choices and",
      date: "December 20, 2023",
      link: "12-page"
    },
    // new added 22-07-25
    {
      image: "assets/blogs_main/all_you_need_know_about.jpg",
      category_name: "General Health & Wellness",
      title: "All You Need To Know About H3N2 Virus",
      description: "",
      date: "",
      link: "-page"
    },
    {
      image: "assets/blogs_main/how_much_water_do_you_need.jpg",
      category_name: "General Health & Wellness",
      title: "How Much Water (fluid) Does Your Body Actually Need",
      description: "",
      date: "",
      link: "-page"
    },
    {
      image: "assets/blogs_main/winter_health_issues_watch_out.jpg",
      category_name: "General Health & Wellness",
      title: "Winter Health Issues to Watch Out For",
      description: "",
      date: "",
      link: "-page"
    },
    {
      image: "assets/blogs_main/location_your_headache_telling.jpg",
      category_name: "General Health & Wellness",
      title: "What Is The Location Of Your Headache Telling You?",
      description: "",
      date: "",
      link: "-page"
    },
    {
      image: "assets/blogs_main/summer_ailments.jpg",
      category_name: "General Health & Wellness",
      title: "Summer Ailments",
      description: "",
      date: "",
      link: "-page"
    },
    {
      image: "assets/blogs_main/summer_superfoods.jpg",
      category_name: "General Health & Wellness",
      title: "Summer Superfoods",
      description: "",
      date: "",
      link: "-page"
    },

    {
      image: "assets/blogs_main/choose_hospital_finance.jpg",
      category_name: "General Health & Wellness",
      title: "Criteria on How to Choose a Hospital Based on Your Needs & How to Manage Your Finances",
      description: "",
      date: "",
      link: "-page"
    }, {
      image: "assets/blogs_main/prevent_winter_allergies.jpg",
      category_name: "General Health & Wellness",
      title: "Simple Tips to Prevent Common Allergies in Winter",
      description: "",
      date: "",
      link: "-page"
    },
    {
      image: "assets/blogs_main/cricket_dehydration.jpg",
      category_name: "General Health & Wellness",
      title: "5 Ways In Which Your Favourite Cricket Players Are Beating Dehydration!",
      description: "",
      date: "",
      link: "-page"
    },
    // ****************** Rheumatology *********************
    {
      image: "assets/blogs_main/rheumatoid_arthritis.jpg",
      category_name: "Rheumatology",
      title: "Rheumatoid Arthritis: Symptoms, Diagnosis, and Treatment",
      description: "Rheumatoid Arthritis (RA) is a complex and debilitating autoimmune disease that affects millions of people worldwide. The main characteristic of rheumatoid arthritis is the body’s immune system accidentally attacking healthy cells, leading to inflammation (painful swelling) in the areas of the body affected. This chronic inflammatory condition can result in severe joint damage, pain, and",
      date: "November 11, 2023",
      link: "13-page"
    },

    // ****************** Nutritional Health *********************
    {
      image: "assets/blogs_main/signs_symptoms_copper_deficiency.jpg",
      category_name: "Nutritional Health",
      title: "9 Signs and Symptoms of Copper Deficiency",
      description: "Copper is an important mineral that promotes skeletal health, as well as nerve and bone function. However, a shortage of copper content in the human body can lead to severe discomfort and health issues. Copper plays a crucial role in the production of haemoglobin and red blood cells, in addition to aiding the efficient utilisation",
      date: "September 23, 2023",
      link: "14-page"
    },
    {
      image: "assets/blogs_main/diet_for_dengue.jpg",
      category_name: "Diabetology",
      title: "Diet for Dengue",
      description: "",
      date: "",
      link: "-page"
    },
    // ****************** Diabetology *********************
    // new added 22-07-25
    {
      image: "assets/blogs_main/diabetic_foot_infections.jpg",
      category_name: "Diabetology",
      title: "Diabetic Foot Infections: Causes, Symptoms, and Treatment",
      description: "",
      date: "",
      link: "-page"
    },
    {
      image: "assets/blogs_main/impact_diabetes_covid.jpg",
      category_name: "Diabetology",
      title: "IMPACT OF COVID-19 ON DIABETES",
      description: "",
      date: "",
      link: "-page"
    },
    {
      image: "assets/blogs_main/framework_diabetes_symptoms_causes_treatment.jpg",
      category_name: "Diabetology",
      title: "Diabetes – Symptoms and Causes, Complications and Treatment",
      description: "",
      date: "",
      link: "-page"
    },
    // ****************** News & Updates *********************
    // new added 22-07-25
    {
      image: "assets/blogs_main/affordplan_swasth_launch.jpg",
      category_name: "News & Updates",
      title: "OMNI Hospitals, Vizag partners with Affordplan Swasth Card To Give Their Patients A Seamless Payment Method And A Host Of Reward Benefits",
      description: "",
      date: "",
      link: "-page"
    },
    // ****************** Nutrition & Kidney Health *********************
    // new added 22-07-25
    // {
    //   image: "assets/blogs/weight_loss_diets_affect_your_kidneys.jpg",
    //   category_name: "Nutrition & Kidney Health",
    //   title: "OMNI Hospitals, Vizag partners with Affordplan Swasth Card To Give Their Patients A Seamless Payment Method And A Host Of Reward Benefits",
    //   description: "",
    //   date: "",
    //   link: "-page"
    // },
    // ****************** Health Checkups *********************
    // new added 22-07-25
    {
      image: "assets/blogs_main/essential_get_regular_health_checks.jpg",
      category_name: "Health Checkups",
      title: "Why It Is Essential To Get Regular Health Checks In Your 30s",
      description: "",
      date: "",
      link: "-page"
    },
    // ****************** Cosmetic Surgery *********************
    // new added 22-07-25
    // {
    //   image: "assets/blogs/myths_facts_plastic_surgery.jpg",
    //   category_name: "Cosmetic Surgery",
    //   title: "Why It Is Essential To Get Regular Health Checks In Your 30s",
    //   description: "",
    //   date: "",
    //   link: "-page"
    // },
    // ****************** Geriatrics *********************
    // new added 22-07-25
    {
      image: "assets/blogs_main/preventive_senior_care.jpg",
      category_name: "Geriatrics",
      title: "Importance of Preventative Medicine and Healthy Living for Senior Citizens",
      description: "",
      date: "",
      link: "-page"
    },
    // ****************** Healthcare Technology *********************
    // new added 22-07-25
    {
      image: "assets/blogs_main/telemedicine_digitization.jpg",
      category_name: "Healthcare Technology",
      title: "Creating Better Patient Experiences With Anytime Anywhere Telemedicine and Error Free, Paper Free Digitization",
      description: "",
      date: "",
      link: "-page"
    },
    // ****************** Self-Development *********************
    // new added 22-07-25
    // {
    //   image: "assets/blogs/continuous_improvement_success.jpg",
    //   category_name: "Self-Development",
    //   title: "Creating Better Patient Experiences With Anytime Anywhere Telemedicine and Error Free, Paper Free Digitization",
    //   description: "",
    //   date: "",
    //   link: "-page"
    // },
    // ****************** Nutrition & Dietetics *********************
    // new added 22-07-25
    {
      image: "assets/blogs_main/winter_diet_tips.jpg",
      category_name: "Nutrition & Dietetics",
      title: "Winter Diet: Tips to Stay Warm Naturally During Winters",
      description: "",
      date: "",
      link: "-page"
    },
    {
      image: "assets/blogs_main/weight_loss.jpg",
      category_name: "Nutrition & Dietetics",
      title: "Weight Loss",
      description: "",
      date: "",
      link: "-page"
    },
    {
      image: "assets/blogs_main/healthy_eating.jpg",
      category_name: "Nutrition & Dietetics",
      title: "Healthy Eating in the New Year",
      description: "",
      date: "",
      link: "-page"
    },
    // ****************** Healthcare Management *********************
    // new added 22-07-25
    {
      image: "assets/blogs_main/hr_healthcare.jpg",
      category_name: "Healthcare Management",
      title: "Importance of Human Resources in Healthcare Industry",
      description: "",
      date: "",
      link: "-page"
    },
    // ****************** Critical Care *********************
    // new added 22-07-25
    {
      image: "assets/blogs_main/infection_control_icu.jpg",
      category_name: "Critical Care",
      title: "Infection Control in the ICU",
      description: "",
      date: "",
      link: "-page"
    },
    // ****************** Anaesthesiology *********************
    // new added 22-07-25
    {
      image: "assets/blogs_main/airway_management_covid.jpg",
      category_name: "Anaesthesiology",
      title: "Airway Management and Infection Control in Known or Suspected COVID-19 - An Anaesthesiologist Perspective",
      description: "",
      date: "",
      link: "-page"
    },
    {
      image: "assets/blogs_main/importance_anaesthesiologist.jpg",
      category_name: "Anaesthesiology",
      title: "Importance of an Anaesthesiologist",
      description: "",
      date: "",
      link: "-page"
    },
    // ****************** Mental Health *********************
    // new added 22-07-25
    {
      image: "assets/blogs_main/working_together_prevent_suicide.jpg",
      category_name: "Mental Health",
      title: "Working Together to Prevent Suicide",
      description: "",
      date: "",
      link: "-page"
    },
    // ****************** Health Informatics *********************
    // new added 22-07-25
    {
      image: "assets/blogs_main/emr_Implementation_adoption_barriers.jpg",
      category_name: "Health Informatics",
      title: "EMR - Implementation and Adoption Barriers",
      description: "",
      date: "",
      link: "-page"
    },
    // ****************** Neonatologist *********************
    // new added 22-07-25
    {
      image: "assets/blogs_main/jaundice_newborn.jpg",
      category_name: "Neonatologist",
      title: "JAUNDICE IN NEW BORN BABIES - Frequently Asked Questions By Parents",
      description: "",
      date: "",
      link: "-page"
    },
    // ****************** Maxillofacial Surgery *********************
    // new added 22-07-25
    {
      image: "assets/blogs_main/orthognathic_surgery.jpg",
      category_name: "Maxillofacial Surgery",
      title: "ORTHOGNATHIC SURGERY: CHANGING FACES AND BRIGHTENING SMILES",
      description: "",
      date: "",
      link: "-page"
    },
    // ****************** Psychology *********************
    // new added 22-07-25
    {
      image: "assets/blogs_main/how_stay_positive_productive_during_lockdown.jpg",
      category_name: "Psychology",
      title: "How to stay positive and productive during the lockdown",
      description: "",
      date: "",
      link: "-page"
    },
    // ****************** Dentistry *********************
    // new added 22-07-25
    {
      image: "assets/blogs_main/preventive_dentistry.jpg",
      category_name: "Dentistry",
      title: "Preventive & Oral Hygiene Measures in Dentistry",
      description: "",
      date: "",
      link: "-page"
    },
    // ****************** General & Laparoscopic Surgery *********************
    // new added 22-07-25
    {
      image: "assets/blogs_main/causes_symptoms_hernia.jpg",
      category_name: "General & Laparoscopic Surgery",
      title: "Hernia - Facts, Symptoms and Treatment",
      description: "",
      date: "",
      link: "-page"
    },
    // ****************** Paediatric Surgery *********************
    // new added 22-07-25
    {
      image: "assets/blogs_main/keyhole_surgery_newborns.jpg",
      category_name: "Paediatric Surgery",
      title: "Keyhole surgery in newborns",
      description: "",
      date: "",
      link: "-page"
    },
    {
      image: "assets/blogs_main/laproscopic_nephrectomy_done.jpg",
      category_name: "Paediatric Surgery",
      title: "Laproscopic Nephrectomy Done to 11 yr Old Girl",
      description: "",
      date: "",
      link: "-page"
    },
    // ****************** Paediatrics *********************
    // new added 22-07-25
    {
      image: "assets/blogs_main/epilepsy_children.jpg",
      category_name: "Paediatrics",
      title: "Epilepsy in Children and Ways to Manage it",
      description: "",
      date: "",
      link: "-page"
    },
    {
      image: "assets/blogs_main/hyperactive_child.jpg",
      category_name: "Paediatrics",
      title: "Your Child’s Hyper Activeness could be a sign of ADHD",
      description: "",
      date: "",
      link: "-page"
    },
    {
      image: "assets/blogs_main/baby_awake.jpg",
      category_name: "Paediatrics",
      title: "It is okay if your Baby is Wide Awake at Night",
      description: "",
      date: "",
      link: "-page"
    },
    {
      image: "assets/blogs_main/holi_sunglasses.jpg",
      category_name: "Paediatrics",
      title: "Wear Sunglasses",
      description: "",
      date: "",
      link: "-page"
    },
    {
      image: "assets/blogs_main/holi_stranger_danger.jpg",
      category_name: "Paediatrics",
      title: "Stranger Danger",
      description: "",
      date: "",
      link: "-page"
    },
    {
      image: "assets/blogs_main/holi_animal_cruelty.jpg",
      category_name: "Paediatrics",
      title: "Say No to Animal Cruelty",
      description: "",
      date: "",
      link: "-page"
    },
    {
      image: "assets/blogs_main/holi_water_balloons.jpg",
      category_name: "Paediatrics",
      title: "Avoid Water Balloons",
      description: "",
      date: "",
      link: "-page"
    },


    // ****************** Surgical Gastroenterology *********************Car

    {
      image: "assets/blogs_main/best_treatment_for_files.jpg",
      category_name: "Surgical Gastroenterology",
      title: "Best Treatment for Piles Surgery: A Complete Guidance",
      description: "Piles are swollen and inflamed blood vessels in the anal or rectal area, which can result in various symptoms, including pain, itching, and bleeding. While mild cases can often be managed with lifestyle changes and medication, severe cases may require surgical intervention. If you’re looking for the best treatment for piles surgery, this comprehensive guide",
      date: "February 14, 2025",
      link: "2-page"
    },

    // ****************** Others *********************
    // new added 22-07-25
    {
      image: "assets/blogs_main/automatic_hand_sanitiser.jpg",
      category_name: "Others",
      title: "Automatic Hand Sanitiser",
      description: "",
      date: "",
      link: "-page"
    },
    {
      image: "assets/blogs_main/slow_yoga_toning.jpg",
      category_name: "Others",
      title: "How does a slow-paced workout like yoga tone the body?",
      description: "",
      date: "",
      link: "-page"
    },
    {
      image: "assets/blogs_main/management_diet_during_covid.jpg",
      category_name: "Others",
      title: "MANAGEMENT OF DIET DURING COVID-19 PANDEMIC",
      description: "",
      date: "",
      link: "-page"
    },
    {
      image: "assets/blogs_main/learning_life_skills_during_lockdown.jpg",
      category_name: "Others",
      title: "Learning Life Skills During Lockdown",
      description: "",
      date: "",
      link: "-page"
    },
    {
      image: "assets/blogs_main/icu_inside_panic.jpg",
      category_name: "Others",
      title: "Inside an Intensive Care Unit (ICU)",
      description: "",
      date: "",
      link: "-page"
    },
    {
      image: "assets/blogs_main/importance_people_process_technology.jpg",
      category_name: "Others",
      title: "Importance of People, Process and Technology (PPT) Framework in EMR Implementation",
      description: "",
      date: "",
      link: "-page"
    },
    {
      image: "assets/blogs_main/healthcare_technology.jpg",
      category_name: "Others",
      title: "Healthcare Technology 2025",
      description: "",
      date: "",
      link: "-page"
    },
    {
      image: "assets/blogs_main/omni_kukatpally_hospital.jpg",
      category_name: "Others",
      title: "The Neighbourhood Hospital - Treating patients with compassion",
      description: "",
      date: "",
      link: "-page"
    },
    {
      image: "assets/blogs_main/body_pain_syndrome_blog.jpg",
      category_name: "Others",
      title: "Body Pain Syndrome: Causes and Management",
      description: "",
      date: "",
      link: "-page"
    },

    {
      image: "assets/blogs_main/vivekananda_health_talk.jpg",
      category_name: "Others",
      title: "WHAT IS SPONDYLOLISTHESIS?",
      description: "",
      date: "",
      link: "-page"
    },
    {
      image: "assets/blogs_main/health_talk__vivekananda_recreation_club.jpg",
      category_name: "Others",
      title: "Health talk at Vivekananda Recreation Club",
      description: "",
      date: "",
      link: "-page"
    },
    {
      image: "assets/blogs_main/health_camp_kukatpally.jpg",
      category_name: "Others",
      title: "Health Camp conducted in Kukatpally",
      description: "",
      date: "",
      link: "-page"
    },
    {
      image: "assets/blogs_main/health_camp_vivek_nagar.jpg",
      category_name: "Others",
      title: "Health Camp at Vivek Nagar Community Hall",
      description: "",
      date: "",
      link: "-page"
    },
    {
      image: "assets/blogs_main/partial_knee_replacement_testimonial.jpg",
      category_name: "Others",
      title: "Mrs Christabel Monteiro after Partial Knee Replacement Surgery",
      description: "",
      date: "",
      link: "-page"
    },
    {
      image: "assets/blogs_main/recurrent_fibro_sarcoma_surgery.jpg",
      category_name: "Others",
      title: "OMNI Kukatpally operates on Recurrent Fibro Sarcoma",
      description: "",
      date: "",
      link: "-page"
    },
    {
      image: "assets/blogs_main/computer_assisted_surgery_launch.jpg",
      category_name: "Others",
      title: "Computer Assisted Surgery Launch",
      description: "",
      date: "",
      link: "-page"
    },
    {
      image: "assets/blogs_main/spine_problems_treated_at_udai_omni.jpg",
      category_name: "Others",
      title: "Spine Problems Treated at Udai Omni",
      description: "",
      date: "",
      link: "-page"
    },
    {
      image: "assets/blogs/cme_kurnool_ima.jpg",
      category_name: "Others",
      title: "Dr Udai Prakash at the Intermediate Instructional Course on Total Hip Replacement, Oct 2015",
      description: "",
      date: "",
      link: "-page"
    },

    {
      image: "assets/blogs_main/cme_omni_hospitals_kurnool_ima.jpg",
      category_name: "Others",
      title: "CME Held at OMNI Hospitals Kurnool by IMA",
      description: "",
      date: "",
      link: "-page"
    },
    {
      image: "assets/blogs_main/young_adults_raghava_dutt.jpg",
      category_name: "Others",
      title: "Dr Raghava Dutt addresses various issues related to relieving back pain in children and young adults",
      description: "",
      date: "",
      link: "-page"
    },
    {
      image: "assets/blogs_main/ten_ways_get_rid_your_back_ache.jpg",
      category_name: "Others",
      title: "10 Ways to Get Rid of Your Back Ache",
      description: "",
      date: "",
      link: "-page"
    },
    {
      image: "assets/blogs_main/knee_joint_pains_remedies.jpg",
      category_name: "Others",
      title: "Dr. Udai Prakash of UDAI OMNI talks about Knee Joint Pains and Remedies – 1",
      description: "",
      date: "",
      link: "-page"
    },
    {
      image: "assets/blogs_main/high_blood_pressure_awareness.jpg",
      category_name: "Others",
      title: "Dr. M.H.K. Rajeev talks about High Blood Pressure and Awareness",
      description: "",
      date: "",
      link: "-page"
    },

    {
      image: "assets/blogs_main/omni_rk_session_brahmapur_cme.jpg",
      category_name: "Others",
      title: "OMNI RK Session at Brahmapur CME",
      description: "",
      date: "",
      link: "-page"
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
