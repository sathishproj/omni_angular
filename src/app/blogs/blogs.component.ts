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

    // new added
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
    // new Neurology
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
      image: 'assets/blogs/world_spine_day.jpg',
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

    // ****************** */ Pulmonology ********************
    {
      image: 'assets/blogs/New-Covid-Variant-1.jpg',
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
      category_name: "Infectious Diseases",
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
      image: "assets/blogs_main/bronchoscopy_procedure.jpg",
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
      image: 'assets/blogs_main/heart_health.jpg',
      category_name: 'Cardiologist',
      title: 'Understanding the Impact of High Blood Pressure on Heart Health',
      description: 'Hypertension is often called a “silent killer” because you often will not have a physical experience that makes you aware of having high blood pressure. But just because you do not feel anything at the moment, does not mean this hypertensive process is not out there destroying you and your body, and your heart. We',
      date: 'May 16, 2025',
      link: '1-page'
    },
    {
      image: 'assets/blogs_main/Stress-and-Heart-Health.jpg',
      category_name: 'Cardiologist',
      title: 'Stress and Heart Health: Understanding the Connection and How to Manage It',
      description: 'Stress is a common part of normal life, it is something that you cannot inherently remove from your daily life. Chronic stress can affect your body and specifically your heart. By understanding your heart, stress and how it applies to your heart health, as well as identifying ways to measure and manage stress, we hope',
      date: 'May 13, 2025',
      link: '1-page'
    },
    {
      image: 'assets/blogs_main/advanced_heart_treatment.jpg',
      category_name: 'Cardiologist',
      title: 'Get Advanced Heart Treatment from the Best Cardiologist in Vizag',
      description: 'A cardiologist is a doctor who focuses on treating conditions affecting the heart and blood vessels. Cardiologists address any issues relating to the heart and assist in maintaining its health. They diagnose cardiac issues, treat them, and, if necessary, perform surgery to manage them. They also provide cardiac care and work to avoid cardiovascular problems.',
      date: 'November 21, 2024',
      link: '4-page'
    },
    {
      image: 'assets/blogs_main/world_heart_day.jpg',
      category_name: 'Cardiologist',
      title: 'World Heart Day 2024: Expert Insights on Heart Health',
      description: 'Cardiovascular diseases have been one of the leading causes of death in the past few decades. World Heart Day is a global movement that aims to create awareness about cardiovascular diseases and promote the importance of adopting a healthy and heart-friendly lifestyle. It’s a worldwide campaign, and millions participate annually in raising heart health awareness.',
      date: 'September 25, 2024',
      link: ''
    },
    {
      image: 'assets/blogs_main/understanding_cardiac_emergencies.jpg',
      category_name: 'Cardiologist',
      title: 'Understanding Cardiac Emergencies: Symptoms and Types',
      description: 'Our heart is a valuable organ, but do we really take proper care of it? As a result, cardiac emergencies have become common. Many dangerous conditions that might suddenly put a person’s life at risk are classified as cardiac crises. Heart attacks and sudden cardiac arrest are among the most severe and critical situations that',
      date: 'September 20, 2024',
      link: ''
    },
    {
      image: 'assets/blogs_main/living_with_ardiac_pacemaker.jpg',
      category_name: 'Cardiologist',
      title: 'Living with a Cardiac Pacemaker: Tips for a Healthy Lifestyle',
      description: 'A pacemaker is an implantable device to regulate the heart’s rhythm. Its primary function is to ensure the correctness or to correct cardiac arrhythmia. Pacemaker procedures can be lifesaving, especially for patients with cardiac problems or patients with heart failure. After the cardiac pacemaker is inserted in your body, a normal beat of the heart',
      date: 'September 12, 2024',
      link: ''
    },
    {
      image: 'assets/blogs_main/treadmill_testing_helps_diagnose_heart_conditions.jpg',
      category_name: 'Cardiologist',
      title: 'Treadmill Testing: How It Helps Diagnose Heart Conditions',
      description: 'Heart health is of great importance. A treadmill Test (TMT), also known as a stress test,  is one of the most effective methods to assess cardiac activity and the presence of any heart-related problems. It involves walking or running on the treadmill. A treadmill test for the heart is used to find out how well the',
      date: 'July 18, 2024',
      link: ''
    },
    {
      image: 'assets/blogs_main/cardiac_catheterization_benefits.jpg',
      category_name: 'Cardiologist',
      title: 'Benefits of Cardiac Catheterization: Insights from Our Medical Team',
      description: 'Myocardial infarction, or heart attack, is a potentially life-threatening medical condition that must be dealt with immediately to avoid significant consequences or even death. Cardiac catheterization, as a diagnostic and therapeutic measure, is usually advised for patients with symptoms of a heart attack or other heart conditions. The test gives information regarding the condition of',
      date: 'July 5, 2024',
      link: ''
    },
    {
      image: 'assets/blogs_main/pacemaker_surgeon_selection.jpg',
      category_name: 'Cardiologist',
      title: 'Choosing the Right Surgeon for Pacemaker Implantation Surgery',
      description: 'It is critical to ensure optimal cardiac health and to choose the best surgeon for pacemaker placement surgery. A pacemaker is a medical device that is implanted to keep the heart beating in a consistent and safe rhythm. Pacemakers can be used to treat a range of medical disorders, including bradycardia, heart failure, and hypertrophic',
      date: 'May 6, 2024',
      link: ''
    },
    {
      image: 'assets/blogs_main/cardiac_arrest_treatment.jpg',
      category_name: 'Cardiologist',
      title: 'Cardiac Arrest: Causes, Symptoms & Treatment Options',
      description: 'Cardiac arrest refers to a sudden, unexpected loss of hearing function. Although it can be lethal, getting treatment as soon as possible can improve your prognosis.  Electrical impulses regulate the rhythm of the heartbeat. The heartbeat becomes irregular when the pattern of these impulses changes – also known as arrhythmia – whose intensity and severity',
      date: 'March 22, 2024',
      link: '9-page'
    },
    {
      image: 'assets/blogs_main/hypertension_awareness_blog.jpg',
      category_name: 'Cardiologist',
      title: 'Hypertension: The Silent Killer - Unveiling the Dangers and Protecting Your Health',
      description: 'Overview Hypertension, or high blood pressure, is often called a “silent killer” because there are no obvious symptoms of this condition that may indicate that something is wrong. Thus, it may go unnoticed. When blood flows through the arteries, it puts some pressure against the walls of the arteries. Such pressure can fluctuate throughout the',
      date: 'February 20, 2024',
      link: ''
    },
    {
      image: 'assets/blogs_main/stress_heart_disease.jpg',
      category_name: 'Cardiologist',
      title: 'How Does Stress Contribute To Heart Disease Risk?',
      description: 'Feeling stressed? It’s your body’s normal response to challenging situations. When stressed, your brain makes hormones like cortisol and adrenaline. Cortisol provides energy by releasing sugar into your blood, and adrenaline prepares you for ‘fight or flight’ by revving up your heart rate, breathing, and blood flow, preparing you to handle and cope with the',
      date: 'November 4, 2023',
      link: ''
    },
    {
      image: 'assets/blogs_main/heart_disease_prevention_tips.jpg',
      category_name: 'Cardiologist',
      title: '8 Things You Can Do to Prevent Heart Disease and Stroke',
      description: 'The main causes of death globally are heart disease, heart attacks, and strokes. However, there is also good news: cardiovascular disease can be prevented in about 80% of instances. While certain risk factors, such as family history, gender, or age, cannot be changed, there are several approaches to minimise one’s risk of heart disease. By',
      date: 'October 10, 2023',
      link: ''
    },
    {
      image: 'assets/blogs_main/raise_low_blood_pressure_naturally.jpg',
      category_name: 'Cardiologist',
      title: 'Raise Low Blood Pressure Naturally Through Diet',
      description: 'Low blood pressure, often known as hypotension, is defined as a blood pressure measurement less than 90/60 mm Hg. This medical condition affects a large number of individuals, especially as they get older. Low blood pressure can be triggered by a number of causes, including adverse reactions to medications and medical conditions such as diabetes.',
      date: 'October 3, 2023',
      link: ''
    },
    {
      image: 'assets/blogs_main/summer_heat.jpg',
      category_name: 'General Internal Medicine',
      title: 'The Management of Chronic Illness During Summer Heat',
      description: 'Summer is typically viewed as the season of rest, relaxation, and enjoyment of the great outdoors. However, those with chronic conditions may find that rising temperatures present specific challenges. Managing chronic illness during the heat of the summer takes some extra care and attention. Heat and illness can be a tricky balance, hot weather can',
      date: 'May 9, 2025',
      link: ''
    },
    {
      image: 'assets/blogs_main/diabetes_heart_health.jpg',
      category_name: 'General Internal Medicine',
      title: 'Managing Diabetes to Reverse and Prevent Heart Disease: Essential Tips for Protecting Your Heart',
      description: 'Managing Diabetes and Heart Health Diabetes is a chronic condition that affects millions globally, with its impact extending far beyond blood sugar control. One of the most significant risks associated with diabetes is the increased likelihood of heart disease. People with diabetes are at a higher risk of developing cardiovascular problems, such as heart attacks',
      date: 'January 10, 2025',
      link: ''
    },
    {
      image: 'assets/blogs_main/heat_stroke_summer.jpg',
      category_name: 'General Internal Medicine',
      title: 'Heat Stroke Precautions: Tips to Avoid Dehydration in Summer',
      description: 'With rising temperatures soaring higher than 40°C in some places around India, it becomes imperative for everyone to stay cool, alert and hydrated this summer to avoid heat-related illnesses, such as dehydration, heat exhaustion, and heat stroke/summer stroke. Several heat wave warnings sweeping across the country have arisen, cautioning people to keep themselves safe during',
      date: 'May 2, 2024',
      link: ''
    },
    {
      image: 'assets/blogs_main/neurology_brain_health.jpg',
      category_name: 'General Internal Medicine',
      title: 'Neurology: Latest Findings in Brain Health',
      description: 'Brain Health Overview The human brain is an intricate structure that constitutes billions of neurons, which still stuns scientists with its flexibility and sophistication. The neurological development of recent years has changed the field markedly, making the discovery of cognitive and brain health functions possible. From advances in comprehending neuroplasticity to revealing the processes behind',
      date: 'April 26, 2024',
      link: ''
    },
    {
      image: 'assets/blogs_main/varicose_vein_treatment.jpg',
      category_name: 'General Internal Medicine',
      title: 'Say Goodbye to Varicose Veins with Our Effective Treatment Procedure',
      description: 'Varicose veins can be more than simply a cosmetic concern; if not addressed, they can bring discomfort and health problems. They may lead to discomfort, pain, and insecurity for people who have them. Although some people may seek Varicose vein treatment for cosmetic purposes, it’s important to realize that ignoring varicose veins can have major',
      date: 'April 19, 2024',
      link: '9-page'
    },
    {
      image: 'assets/blogs_main/world_health_day_lifestyle.jpg',
      category_name: 'General Internal Medicine',
      title: 'World Health Day 2024: Healthy Lifestyle & Awareness',
      description: 'In the global effort to promote better lives and increase awareness around significant health concerns, World Health Day 2024 will mark yet another momentous milestone. This day, which falls on April 7th every year, is a powerful reminder of putting our health and well-being first in all aspects of life. World Health Day emphasises the',
      date: 'April 1, 2024',
      link: '9-page'
    },
    {
      image: 'assets/blogs_main/common_summer_skin_problems.jpg',
      category_name: 'Dermatology',
      title: 'Common Summer Skin Problems and How to Prevent Them',
      description: 'When the temperature rises, so do the chances of developing skin issues. Summer skin problems are common and can range from mild irritation to more serious reactions that require medical attention. With the combination of heat, sweat, and sun exposure, your skin can be especially vulnerable during the warmer months. Here are some common summer',
      date: 'May 7, 2025',
      link: ''
    },
    {
      image: '',
      category_name: 'Nephrologist',
      title: 'Step-by-Step Guide to Managing Chronic Kidney Disease (CKD)',
      description: 'Chronic Kidney Disease (CKD) is a progressive condition where the kidneys gradually lose their ability to function over time. It affects millions of people worldwide and if left unmanaged, CKD can lead to kidney failure, requiring dialysis or a kidney transplant. Early detection and effective management can slow the progression of CKD, improve quality of',
      date: 'March 3, 2025',
      link: ''
    },
    {
      image: 'assets/blogs_main/causes_kidney_stones.jpg',
      category_name: 'Nephrologist',
      title: 'Top 5 Causes of Kidney Stones in Young Adults and How to Prevent Them',
      description: 'Kidney stones are hard deposits made up of minerals that form in the kidneys. They can lead to intense pain and suffering, particularly for young people. To resolve this condition, one needs to know how these stones form, their symptoms, and what one can do to treat these stones. Causes of Kidney Stones in Young',
      date: 'December 6, 2024',
      link: ''
    },
    {
      image: 'assets/blogs_main/kidney_health_foods.jpg',
      category_name: 'Nephrologist',
      title: 'Foods For Good Kidney Health',
      description: 'Introduction of Kidney Health: If you have kidney disease, you may need to adopt a specific nutritional plan to preserve kidney health as much as possible. A renal diet typically limits sodium, phosphorus, and potassium consumption. This regimen cannot heal your kidneys but may support their capacity. When the kidneys fail to function properly, waste,',
      date: 'March 11, 2024',
      link: ''
    },
    {
      image: 'assets/blogs_main/dark_yellow_urine_causes.jpg',
      category_name: 'Nephrologist',
      title: 'Dark Yellow Urine Causes',
      description: 'Dark Yellow Urine: Urine is usually a pale yellow colour, indicating you are well-hydrated. However, sometimes urine can become darker in colour for various reasons. Very dark yellow urine can signify potential health issues that need medical attention.  Let’s explore what factors make urine dark, associated symptoms, how it is diagnosed & treated, prevention methods,',
      date: 'March 1, 2024',
      link: ''
    },
    {
      image: 'assets/blogs_main/health_risks_dehydration_summers.jpg',
      category_name: 'Nephrologist',
      title: 'The Health Risks of Dehydration in Summer',
      description: 'Summertime heat waves will hurt our health. One of the most frequent ailments to which a person may be susceptible during the summer season is dehydration. It’s crucial to stay hydrated whilst the temperature rises and to drink lots of water. Dehydration occurs when our body loses more fluids than it can take in, and',
      date: 'February 27, 2024',
      link: ''
    },
    {
      image: 'assets/blogs_main/hemodialysis_vs_peritoneal_dialysis.jpg',
      category_name: 'Nephrologist',
      title: 'Comparing Hemodialysis and Peritoneal Dialysis: A Comprehensive Guide',
      description: 'Dialysis is an incredible medical intervention that helps people with impaired kidney function. As the kidneys play a pivotal role in filtering waste and excess fluids from the blood, any dysfunction can lead to a buildup of toxins, posing a serious threat to overall health. Dialysis, a process replicating the kidney’s essential functions, becomes imperative',
      date: 'February 13, 2024',
      link: ''
    },
    {
      image: 'assets/blogs_main/kidney_stone.jpg',
      category_name: 'Nephrologist',
      title: 'Most Advanced and Effective Kidney Stones Treatment',
      description: 'Leading the Way: Advanced and High-quality Kidney Stones Treatment Kidney stones, or “Nephrolithiasis” as it is medically known, are the solid minerals and salts that form in the kidneys. It can often lead to a disruption of the normal functioning processes of the body’s urinary system, which may be very painful and might pose many',
      date: 'January 31, 2024',
      link: ''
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
      image: 'assets/blogs/laser_piles_treatment.jpg',
      category_name: 'General Surgery',
      title: 'Laser Piles Treatment: 10 Reasons Why you Should Opt for Surgery',
      description: 'Piles, medically known as haemorrhoids, is a common condition that affects thousands of individuals worldwide and can seriously impact one’s quality of life. Although piles may not threaten life, they should be handled to reduce pain and suffering and the possibility of consequences. Changing particular foods and taking over-the-counter pain relievers are the standard methods',
      date: 'April 22, 2024',
      link: ''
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

    // ****************** Surgical Gastroenterology *********************
    {
      image: "assets/blogs/best_treatment_for_files.jpg",
      category_name: "Surgical Gastroenterology",
      title: "Best Treatment for Piles Surgery: A Complete Guidance",
      description: "Piles are swollen and inflamed blood vessels in the anal or rectal area, which can result in various symptoms, including pain, itching, and bleeding. While mild cases can often be managed with lifestyle changes and medication, severe cases may require surgical intervention. If you’re looking for the best treatment for piles surgery, this comprehensive guide",
      date: "February 14, 2025",
      link: "2-page"
    },
    {
      image: "assets/blogs_main/vascular_surgery.jpg",
      category_name: "Vascular Surgery",
      title: "What is Vascular Surgery? Early Detection and Treatment Options",
      description: "Introduction Vascular surgery refers to a particular subset of surgical procedures that focus on treating conditions and disorders related to the blood vessels in the body. It is an intricate surgery that targets the arteries, veins, and lymphatic vessels to restore blood flow and function, thus enhancing the patient’s quality of life. Vascular surgery may",
      date: "April 5, 2024",
      link: "9-page"
    },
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
    }, {
      image: "assets/blogs_main/importance_regular_checkups.jpg",
      category_name: "Infectious Diseases",
      title: "The Importance of Regular Health Check-ups",
      description: "In this fast-moving world, it is normal to be caught up in the whirlwind of life and forget about health. However, regular health checkups are important in maintaining good health and preventing potential health issues early enough. This blog delves into the significance of standard medical examinations, individuals who require them, what these examinations involve,",
      date: "February 6, 2024",
      link: "11-page"
    }, {
      image: "assets/blogs_main/mental_health_awareness.jpg",
      category_name: "Infectious Diseases",
      title: "Mental Health Awareness",
      description: "What is Mental Health Awareness? Mental health awareness refers to efforts focused on building collective understanding regarding emotional, psychological, and social well-being in human beings. It involves disseminating helpful information to dispel myths and stereotypes surrounding mental health conditions. The goal is to create more compassionate, supportive communities for those managing mental health concerns. Ideally,",
      date: "December 22, 2023",
      link: "12-page"
    }, {
      image: "assets/blogs_main/healthy_living_nutrition.jpg",
      category_name: "General Health & Wellness",
      title: "Healthy Living and Nutrition",
      description: "Introduction of Healthy Lifestyle: Living a healthy life remains essential for everyone who seeks a high quality of life. Eating right, being active, and managing stress positively affect our health. We can significantly minimise the risks for various chronic diseases, keep fit, feel fresher and live longer if we are smart about our choices and",
      date: "December 20, 2023",
      link: "12-page"
    }, {
      image: "assets/blogs_main/rheumatoid_arthritis.jpg",
      category_name: "Rheumatology",
      title: "Rheumatoid Arthritis: Symptoms, Diagnosis, and Treatment",
      description: "Rheumatoid Arthritis (RA) is a complex and debilitating autoimmune disease that affects millions of people worldwide. The main characteristic of rheumatoid arthritis is the body’s immune system accidentally attacking healthy cells, leading to inflammation (painful swelling) in the areas of the body affected. This chronic inflammatory condition can result in severe joint damage, pain, and",
      date: "November 11, 2023",
      link: "13-page"
    }, {
      image: "assets/blogs_main/signs_symptoms_copper_deficiency.jpg",
      category_name: "Nutritional Health",
      title: "9 Signs and Symptoms of Copper Deficiency",
      description: "Copper is an important mineral that promotes skeletal health, as well as nerve and bone function. However, a shortage of copper content in the human body can lead to severe discomfort and health issues. Copper plays a crucial role in the production of haemoglobin and red blood cells, in addition to aiding the efficient utilisation",
      date: "September 23, 2023",
      link: "14-page"
    },
    {
      image: "",
      category_name: "Infectious Diseases",
      title: "",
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
