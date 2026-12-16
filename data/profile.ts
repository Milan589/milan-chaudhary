export const profile = {
  name: "Milan Chaudhary",
  title: "Full-Stack Developer",
  tagline:
    "I build reliable and user-friendly web applications to solve complex problems.",
  location: "Lalitpur, Nepal",
  company: "IT Hive Solutions Pvt. Ltd.",
  avatar: "/milan.jpeg",
  email: "milanchaudhary589@gmail.com",
  github: "https://github.com/Milan589",
  linkedin: "https://www.linkedin.com/in/milan-chaudhary-5b0a1921b",
  about: [
    "A passionate Full-Stack Developer with knowledge of web and mobile application development. ",
    "Experienced in working with Next.js, React.js, TypeScript, Laravel, PHP, and databases such as PostgreSQL, MySQL, MongoDB, and Supabase. Hardworking and eager to learn new technologies, with the ability to research and find effective solutions to problems. Always focused on improving technical skills and building reliable, user-friendly applications.",
  ],
  // cvPdf: "/resume_file.pdf",
};

export const experience = [
  {
    role: "Full-Stack Developer",
    org: "IT Hive Solutions Pvt. Ltd.",
    period: "January 2023 – Present",

    points: [
      "Developed RESTful APIs using Laravel and Node.js.",
      "Built responsive web applications using React.js and Next.js.",
      "Developed cross-platform mobile applications using Flutter.",
      "Managed databases using PostgreSQL, Supabase, and MySQL.",
      "Implemented authentication, third-party API integration, and database optimization.",
      "Used Git and GitHub for version control and collaborative development.",
    ],
  },
  {
    role: "PHP / Laravel Developer (Internship)",
    org: "IT Hive Solutions Pvt. Ltd.",
    period: "November 2022 – January 2023",
    points: [
      "Developed backend functionality using PHP and Laravel.",
      "Built RESTful APIs for web and mobile applications.",
      "Managed database migrations and relationships.",
      "Developed admin dashboards and optimized application performance.",
    ],
  },
];

export const projects = [
  {
    slug: "self-assessment",
    name: "UK Self-Assessment Tax Filing Platform",
    period: "November 2025 – April 2026",
    role: "Full-Stack Developer",
    summary:
      "A web-based platform that helps UK taxpayers manage income, expenses, calculate taxes, and prepare Self-Assessment tax returns.",
    overview:
      "Developed a digital tax filing platform using Next.js, TypeScript, and Supabase to simplify UK Self-Assessment processes. Implemented secure authentication, HMRC integration, fiscal-year-based tax calculations, and a structured backend architecture to manage tax data and submission workflows.",
    highlights: [
      "Implemented Clerk authentication and HMRC account connection (NINO, UTR).",
      "Built dynamic forms for employment, self-employment, property, pensions and expenses.",
      "Implemented fiscal-year tax thresholds, rates and calculations per UK rules.",
      "Integrated HMRC APIs to retrieve taxpayer data and submit tax returns.",
      "Designed a modular backend (routers, controllers, repositories, services) with Zod validation.",
    ],
    stack: [
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "Supabase",
      "Clerk",
      "Zod",
      "HMRC API",
    ],
    link: "https://dev.yourpocketaccountant.uk",
    repo: "https://github.com/IT-Hive-Solutions/uk-tax-filling-sys",
  },
  {
    slug: "school-rating-system",
    name: "School Rating System – Mahalaxmi Municipality",
    period: "January 2024 – May 2024",
    role: "Full-Stack Developer",
    summary:
      "A web-based platform for assessing and grading government and institutional schools based on infrastructure, academic performance, staffing, and management.",
    overview:
      "Developed a school assessment system for Mahalaxmi Municipality to manage school records and evaluate government and institutional schools through category-based questionnaires. Implemented Laravel Sanctum authentication, middleware-based authorization, automated assessment scoring, separate dashboards, school infrastructure records, and PDF-based assessment reports and grading certificates.",
    highlights: [
      "Built Laravel Sanctum authentication, role-based access, and admin and school dashboards.",
      "Developed school registration, automated credential emails, login and password recovery.",
      "Configured category-based questionnaires, answer options and marks using seeders.",
      "Automated scoring and grading into क (विशिष्ट), क, ख, ग and घ categories.",
      "Managed school data with document uploads, and generated PDF reports and grading certificates.",
    ],
    stack: [
      "Laravel",
      "PHP",
      "Laravel Sanctum",
      "MySQL",
      "JavaScript",
      "HTML",
      "CSS",
    ],
    link: "https://srs.ithivesolutions.com/",
    repo: "https://github.com/IT-Hive-Solutions/School-Rating-System-Laravel",
  },
  {
    slug: "futsal-nepal-backend",
    name: "Futsal Nepal – Online Booking System",
    period: "November 2022 – January 2023",
    role: "Full-Stack Developer",
    summary:
      "A web-based futsal management and booking platform with mobile application API integration, ground booking, team management, and event management, including partially implemented tournament and match scheduling features.",
    overview:
      "Developed a Laravel-based platform and RESTful APIs for mobile application integration to manage futsal grounds, bookings, teams, and events. Implemented Laravel Passport authentication, separate customer and admin dashboards, booking and payment management, and notification features. Also worked on tournament management and match fixture scheduling, which were partially implemented.",
    highlights: [
      "Built REST APIs for the mobile app, with customer authentication via Laravel Passport.",
      "Created separate customer and admin dashboards with role-based access control.",
      "Implemented ground listing, availability checking, online booking and booking history.",
      "Added status management, payment processing, notifications, reviews and search.",
      "Implemented team management, tournament registration and match fixture scheduling.",
    ],
    stack: [
      "Laravel",
      "PHP",
      "Laravel Passport",
      "MySQL",
      "RESTful APIs",
      "JavaScript",
      "jQuery",
      "AJAX",
      "HTML",
      "CSS",
    ],
    link: "https://nepalifutsal.com/",
    repo: "https://github.com/Santosh9001/futsal-nepal-backend",
  },
  {
    slug: "nagarik-abhiyan-data-management",
    name: "Nagarik Abhiyan – Data Management System",
    period: "May 2024 - December 2024",
    role: "Full-Stack Developer",
    summary:
      "A Laravel-based data management platform developed to manage population statistics, demographic information, household data, and geographic datasets.",
    overview:
      "Contributed to the development of a data management platform for Nagarik Abhiyan using Laravel. Implemented Excel-based data imports, database seeders for predefined datasets, population and household data management, geographic data management, and RESTful APIs for accessing structured datasets. The project was discontinued due to budget constraints related to additional feature requirements.",
    highlights: [
      "Developed a Laravel data management dashboard with CRUD operations for datasets.",
      "Implemented Excel-based data imports and seeders for predefined datasets.",
      "Managed population, household, demographic and geographic data (provinces, districts, municipalities).",
      "Developed versioned REST APIs (v1 and v2) for datasets, profiles, configurations and geographic data.",
    ],
    stack: [
      "Laravel",
      "PHP",
      "MySQL",
      "RESTful APIs",
      "JavaScript",
      "HTML",
      "CSS",
    ],
    link: "",
    repo: "https://github.com/IT-Hive-Solutions/nagarik-abhiyan-backend",
  },
  {
    slug: "pooja-samagri-dashboard",
    name: "Pooja Samagri – Admin Dashboard",
    period: "December 2023 – January 2024",
    role: "Full-Stack Developer",
    summary:
      "A Laravel-based administration dashboard integrated with an external content management application for managing Pooja Samagri packages, customers, orders, and delivery information.",
    overview:
      "Developed a Laravel-based administrative dashboard for a web and mobile e-commerce platform. Integrated external REST APIs to retrieve product information from a separate content management application and manage Pooja Samagri packages. Also implemented customer, order, cart, banner, and delivery address management.",
    highlights: [
      "Developed a Laravel admin dashboard with third-party API authentication for admin login.",
      "Integrated external REST APIs to retrieve product data and manage Pooja Samagri packages.",
      "Added API-based image uploads and banner management for web and mobile promotions.",
      "Implemented customer and order management with order details and status updates.",
      "Developed cart and delivery address management.",
    ],
    stack: [
      "Laravel",
      "PHP",
      "MySQL",
      "JavaScript",
      "HTML",
      "CSS",
      "RESTful APIs",
    ],
    link: "",
    repo: "https://github.com/IT-Hive-Solutions/Pooja_App_Dashboard_with_Laravel",
  },

  {
    slug: "patrika-app",
    name: "Patrika – Mobile App",
    period: "September 2023 – December 2023",
    role: "Flutter Developer",
    summary:
      "A mobile application that displays news collected from multiple sources in one place.",
    overview:
      "Developed a Flutter-based news application that allows users to browse news from different sources. Integrated mobile advertisements for app monetization.",
    highlights: [
      "Built a mobile app to display news from multiple sources.",
      "Integrated news APIs to fetch and display articles.",
      "Implemented mobile advertisements.",
    ],
    stack: ["Flutter", "Dart"],
    link: "https://play.google.com/store/apps/details?id=com.app.patrika&hl=en",
    repo: "https://github.com/IT-Hive-Solutions/News_Portal_Flutter",
  },

  {
    slug: "arsenal-nepal-management-dashboard",
    name: "Arsenal Nepal Backend",
    period: "January 2023 - July 2023",
    role: "Full-Stack Developer",
    summary:
      "A web-based management dashboard for managing Arsenal FC events, match scores, and information delivered to the mobile application through RESTful APIs.",
    overview:
      "Developed a Laravel-based web dashboard to manage club events, match information, scores, and historical results. Implemented RESTful APIs to provide structured data to the separate Arsenal Nepal Flutter mobile application.",
    highlights: [
      "Developed a web-based administration dashboard using Laravel.",
      "Implemented event and match management functionality.",
      "Managed match scores and historical match information.",
      "Developed RESTful APIs to deliver data to the Flutter mobile application.",
      "Handled backend data management and API integration.",
    ],
    stack: ["Laravel", "PHP", "MySQL", "RESTful API"],
    link: "",
    repo: "https://github.com/IT-Hive-Solutions/Arsenal_Nepal_Backend_With_Laravel",
  },
  {
    slug: "arsenal-nepal-app",
    name: "Arsenal Nepal App",
    period: "January 2023 - August 2023",
    role: "Flutter Developer",
    summary:
      "A mobile application providing Arsenal FC supporters with club information, match scores, and match history.",
    overview:
      "Developed a Flutter-based mobile application for Arsenal supporters in Nepal to access club-related information, view match scores, and explore previous match results and history.",
    highlights: [
      "Developed a cross-platform mobile application using Flutter and Dart.",
      "Displayed Arsenal FC match scores and previous match results.",
      "Provided club-related information for Arsenal supporters.",
    ],
    stack: ["Flutter", "Dart"],
    link: "",
    repo: "https://github.com/IT-Hive-Solutions/Arsenal_Nepal_Flutter",
  },
];

export const skills = [
  { group: "Languages", items: ["TypeScript", "JavaScript", "PHP", "SQL"] },
  {
    group: "Frontend",
    items: ["React", "Next.js (App Router)", "HTML", "CSS"],
  },
  {
    group: "Backend",
    items: ["Node.js", "Laravel", "REST APIs", "Zod", "Prisma"],
  },
  { group: "Database", items: ["PostgreSQL", "MySQL", "MongoDB", "Supabase"] },
  {
    group: "Auth and tools",
    items: ["Clerk", "Git", "GitHub", "VS Code", "Postman"],
  },
];

export const education = [
  {
    degree: "Bachelors in Computer Science and Information Technology",
    school:
      "Orchid International College, Tribhuvan University, Kathmandu, (November 2018 - August 2023)",
    period: "November 2018 – August 2023",
    notes: [
      "Grade: First Division (71.40%)",
      "Dissertation: Handwritten Nepali Digit Classification",
    ],
  },
  {
    degree: "+2 in Science (Physics, Chemistry, Mathematics, Computer Science)",
    school:
      "Padmodaya Public Model Secondary School, Dang,(July 2016 - May 2018)",
    period: "July 2016 – May 2018",
    notes: ["Grade: 2.71 (GPA)"],
  },

  {
    degree: "SLC",
    school:
      "Deepshiksha Higher Secondary Boarding School, Dang,(May 2003 - June 2016)",
    period: "May 2003 – June 2016",
    notes: ["Grade: 3.05 (GPA)"],
  },
];

export const certifications = [
  {
    name: "Application Development with Laravel (45 hours) ",
    issuer: "School Of Information Technology",
    date: "August 2022",
  },
];

export const personalProjects = [
  {
    slug: "live-chat-customer-support",
    name: "Live Chat Customer Support System",
    period: "December 2026",
    role: "Full-Stack Developer",
    summary:
      "A real-time customer support platform with separate customer and admin interfaces for managing conversations and providing live assistance.",
    overview:
      "A customer support application built with Laravel, featuring real-time messaging using Laravel Reverb and event broadcasting. Implemented secure authentication using Laravel Passport and Google OAuth through Laravel Socialite, with role-based access control and separate dashboards for customers and administrators.",
    highlights: [
      "Implemented API authentication using Laravel Passport and Google login for customers using Laravel Socialite.",
      "Developed real-time messaging using Laravel Reverb and event broadcasting.",
      "Created separate customer and admin dashboards with role-based access control.",
      "Enabled customers to initiate conversations and communicate with support agents.",
      "Implemented admin features to manage customer conversations and respond to messages.",
    ],
    stack: [
      "Laravel",
      "PHP",
      "MySQL",
      "Laravel Passport",
      "Laravel Socialite",
      "Google OAuth",
      "Laravel Reverb",
      "JavaScript",
    ],
    link: "",
    repo: "https://github.com/Milan589/live-chat-customer-support",
  },
  {
    slug: "personal-portfolio",
    name: "Personal Portfolio Website",
    period: "November 2026",
    role: "Full-Stack Developer",
    summary:
      "A dynamic, mobile-responsive portfolio showcasing professional experience, skills, projects, and education with contact and CV export functionality.",
    overview:
      "A responsive portfolio website built with Next.js and TypeScript, featuring reusable components and dynamic content managed through centralized configuration and profile data. Integrated email functionality for contact inquiries and implemented dynamic CV generation and PDF export based on profile information.",
    highlights: [
      "Built responsive and mobile-friendly portfolio pages using Next.js and TypeScript.",
      "Managed dynamic content through centralized configuration and profile data.",
      "Integrated email functionality for contact form submissions.",
      "Implemented dynamic CV generation and PDF export using profile information.",
      "Configured CI/CD pipelines for automated builds and deployment.",
    ],
    stack: [
      "Next.js",
      "React.js",
      "TypeScript",
      "Tailwind CSS",
      "Resend",
      "Cloudflare",
    ],
    link: "https://milanchaudhary.com.np",
    repo: "https://github.com/Milan589/milan-chaudhary",
  },
  {
    slug: "online-shopping-system",
    name: "Online Shopping System",
    period: "July 2022 - August 2022",
    role: "Full-Stack Developer",
    summary:
      "A shopping application where people buy goods and services directly from the seller.",
    overview:
      "Online Shopping System is an application in which people can purchase goods and services directly from the seller, in a real-time environment. It handles customers, orders and payments, using HTML, CSS and JavaScript with templates for the frontend and an admin panel built with the Laravel framework.",
    highlights: [
      "Handles customers, orders and payments.",
      "Frontend templates and an admin panel built with Laravel.",
      "Built with HTML, CSS and JavaScript.",
    ],
    stack: ["Laravel", "PHP", "HTML", "CSS", "JavaScript"],
    link: "",
    repo: "https://github.com/Milan589/MyShop-Laravel--Project",
  },

  {
    slug: "e-blood-bank-system",
    name: "E-Blood Bank System",
    period: "August 2022 - November 2022",
    role: "Full-Stack Developer",
    summary:
      "An application for purchasing blood and services directly from blood banks.",
    overview:
      "E-Blood Bank System is an application in which people can purchase blood and services directly from blood banks, in a real-time environment. It handles customers, orders and payments, using HTML, CSS and JavaScript with templates for the frontend and an admin panel built with the Laravel framework.",
    highlights: [
      "Handles customers, orders and payments.",
      "Frontend templates and an admin panel built with Laravel.",
      "Built with HTML, CSS and JavaScript.",
    ],
    stack: ["Laravel", "PHP", "HTML", "CSS", "JavaScript"],
    link: "",
    repo: "https://github.com/Milan589/E-Blood-Bank-System-with-Laravel",
  },
  {
    slug: "result-management-system",
    name: "Result Management System",
    period: "October 2021 - January 2022",
    role: "Full-Stack Developer",
    summary:
      "An application that replaces handwritten, non-optimized result handling for schools.",
    overview:
      "Result Management System is an application created to solve the problem of a handwritten and non-optimized system. It handles students and teachers along with the classes and results of the students, using Core PHP, HTML, CSS and JavaScript. The project was created with proper documentation.",
    highlights: [
      "Manages students, teachers, classes and student results.",
      "Built with Core PHP, HTML, CSS and JavaScript.",
      "Created with proper documentation.",
    ],
    stack: ["PHP", "HTML", "CSS", "JavaScript"],
    link: "",
    repo: "https://github.com/Milan589/Result-Management-System",
  },

  {
    slug: "digital-signature-flutter",
    name: "Digital Signature (Flutter)",
    period: "March 2023",
    role: "Flutter Developer",
    summary:
      "A mobile app for creating digital signatures and saving them as PNG files.",
    overview:
      "Digital Signature is a mobile application that lets users create a digital signature and save it as a PNG in local storage. It also has a camera feature to capture pictures and sends data to the database through HTTP requests. The app is built with Dart (Flutter).",
    highlights: [
      "Save digital signatures as PNG files in local storage.",
      "Camera feature to capture pictures.",
      "Sends data to the database through HTTP requests.",
      "Built with Dart (Flutter).",
    ],
    stack: ["Flutter", "Dart"],
    link: "",
    repo: "https://github.com/Milan589/Digital_Signature_Using_Flutter",
  },

  {
    slug: "cook-it",
    name: "Cook-IT",
    period: "April 2020 - June 2020",
    role: "Frontend Developer",
    summary:
      "A recipe management system for handling the steps and ingredients needed to create a recipe.",
    overview:
      "Cook-IT is a Recipe Management System that handles all the required steps and ingredients for creating a recipe, built with HTML, CSS, JavaScript and Django. The project was created with proper documentation.",
    highlights: [
      "Manage the steps and ingredients required to create a recipe.",
      "Built with HTML, CSS, JavaScript and Django.",
      "Created with proper documentation.",
    ],
    stack: ["HTML", "CSS", "JavaScript", "Django"],
    link: "",
    repo: "https://github.com/Milan589/Recipe_App",
  },
];

export const cvExtras = {
  phone: "9868611452",
  address: "Balkumari, Lalitpur",
  educationTitles: [
    "Bachelor, Institute of Science and Technology(Bsc.CSIT), Kathmandu",
    "+2, Padmodaya Public Model Secondary School(+2),Dang",
    "SLC, Deepshikha Higher Seconday Boarding School(SLC),Dang",
  ],
  facebook: "www.facebook.com/milan.chaudhary.101",
  website: "www.milanchaudhary.com.np",

  // Chips shown in the sidebar
  sidebarSkills: [
    "Html , css & Bootstrap",
    "Javascript",
    "PHP with Laravel",
    "Git and Github",
    "Web Development",
    "React.js",
    "Next.js",
    "Mobile Development",
    "Flutter",
    "Programming with C & C++",
    "Data Structure",
    "Database Design",
    "Photoshop, Illustrator & Figma",
  ],
  softSkills: [
    "Team work",
    "Leadership",
    "Flexibility",
    "Patience",
    "Time Management",
    "Verbal and Written Communication",
  ],
};
