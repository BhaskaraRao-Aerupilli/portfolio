import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding database with Aerupilli Bhaskara Rao's certificates & Google Drive integration...");

  // 1. Seed Admin User
  const adminEmail = process.env.ADMIN_EMAIL || "admin@portfolio.com";
  const rawPassword = process.env.ADMIN_PASSWORD || "Admin123!";
  const hashedPassword = await bcrypt.hash(rawPassword, 12);

  await prisma.user.upsert({
    where: { email: adminEmail.toLowerCase() },
    update: {
      password: hashedPassword,
      name: "Aerupilli Bhaskara Rao",
      role: "ADMIN",
    },
    create: {
      email: adminEmail.toLowerCase(),
      password: hashedPassword,
      name: "Aerupilli Bhaskara Rao",
      role: "ADMIN",
    },
  });

  // 2. Seed Hero Section
  await prisma.heroSection.upsert({
    where: { id: "default-hero" },
    update: {
      badge: "Google Cloud Certified Professional Data Engineer",
      headline: "Architecting Scalable Data Solutions & Machine Learning Pipelines.",
      subtext: "B.Tech Information Technology student at St. Martin's Engineering College specializing in SQL, Python, exploratory data analysis, machine learning recommendation engines, and cloud data architecture.",
      bgVideoUrl: "https://assets.mixkit.co/videos/preview/mixkit-fluid-animation-of-colors-in-movement-41485-large.mp4",
      posterUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=2000&q=80",
      primaryCtaText: "Explore Projects",
      primaryCtaLink: "#projects",
      secondaryCtaText: "Get in Touch",
      secondaryCtaLink: "#contact",
      scrubVideoUrl: "",
    },
    create: {
      id: "default-hero",
      badge: "Google Cloud Certified Professional Data Engineer",
      headline: "Architecting Scalable Data Solutions & Machine Learning Pipelines.",
      subtext: "B.Tech Information Technology student at St. Martin's Engineering College specializing in SQL, Python, exploratory data analysis, machine learning recommendation engines, and cloud data architecture.",
      bgVideoUrl: "https://assets.mixkit.co/videos/preview/mixkit-fluid-animation-of-colors-in-movement-41485-large.mp4",
      posterUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=2000&q=80",
      primaryCtaText: "Explore Projects",
      primaryCtaLink: "#projects",
      secondaryCtaText: "Get in Touch",
      secondaryCtaLink: "#contact",
      scrubVideoUrl: "",
    },
  });

  // 3. Seed Projects
  const projectsData = [
    {
      title: "Steam Game Recommendation System",
      slug: "steam-game-recommendation-system",
      subtitle: "Machine Learning Hybrid Recommender with Feature Engineering & EDA",
      description: "Cleaned, pre-processed, and analyzed a large Steam games dataset using Python, performing feature engineering and exploratory data analysis (EDA) to develop content-based and collaborative filtering models.",
      longDescription: "Developed content-based, collaborative filtering, and hybrid recommendation models using Scikit-learn to generate personalized game recommendations. Improved recommendation quality by analyzing user behavior and game metadata, generating 10 relevant recommendations per game with high precision.",
      category: "Machine Learning & AI",
      coverMediaUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1400&q=80",
      coverMediaType: "image",
      galleryMedia: JSON.stringify([
        { url: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1400&q=80", type: "image", caption: "Feature correlation and similarity matrix" },
        { url: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1400&q=80", type: "image", caption: "Recommendation output interface" }
      ]),
      techStack: JSON.stringify(["Python", "Pandas", "Scikit-learn", "Machine Learning", "EDA", "Feature Engineering", "Data Cleaning"]),
      liveUrl: "https://github.com/BhaskaraRao-Aerupilli",
      githubUrl: "https://github.com/BhaskaraRao-Aerupilli",
      isFeatured: true,
      order: 1,
    },
    {
      title: "Post Model Management System",
      slug: "post-model-management-system",
      subtitle: "Full-Stack Django Publishing Platform with Author-Only CRUD",
      description: "Built using Python and Django with custom Post models, Django model forms, SQLite persistence, and secure user authentication with author-only CRUD permissions.",
      longDescription: "Implemented secure user registration, session authentication, and author-isolated CRUD operations. Added support for media/image uploads, structured post listings, detailed read views, and recent-post previews on the home page.",
      category: "Full-Stack Web Development",
      coverMediaUrl: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1400&q=80",
      coverMediaType: "image",
      galleryMedia: JSON.stringify([
        { url: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1400&q=80", type: "image", caption: "Post management dashboard" },
        { url: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1400&q=80", type: "image", caption: "Authentication & CRUD workflow" }
      ]),
      techStack: JSON.stringify(["Python", "Django", "SQLite", "HTML5", "CSS3", "Bootstrap", "Authentication", "CRUD"]),
      liveUrl: "https://github.com/BhaskaraRao-Aerupilli",
      githubUrl: "https://github.com/BhaskaraRao-Aerupilli",
      isFeatured: true,
      order: 2,
    },
    {
      title: "Enterprise Data Analytics & PowerBI Dashboard",
      slug: "enterprise-data-analytics-powerbi",
      subtitle: "Exploratory Data Analysis, SQL Aggregation & Interactive BI Visualizations",
      description: "End-to-end data analytics and business intelligence pipeline transforming raw data into actionable insights with automated SQL aggregation queries and PowerBI dashboards.",
      longDescription: "Engineered comprehensive data cleaning, statistical modeling, and exploratory data analysis (EDA) pipelines using SQL, Microsoft Excel, Google Sheets, and PowerBI. Delivered interactive KPI cards, trend forecasting, and executive reporting views.",
      category: "Data Analytics & BI",
      coverMediaUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1400&q=80",
      coverMediaType: "image",
      galleryMedia: JSON.stringify([
        { url: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1400&q=80", type: "image", caption: "Executive PowerBI Dashboard" }
      ]),
      techStack: JSON.stringify(["SQL", "PowerBI", "Python", "Microsoft Excel", "Google Sheets", "EDA", "Data Visualization"]),
      liveUrl: "https://github.com/BhaskaraRao-Aerupilli",
      githubUrl: "https://github.com/BhaskaraRao-Aerupilli",
      isFeatured: true,
      order: 3,
    },
    {
      title: "Algorithmic Problem Solving & Data Structures",
      slug: "algorithmic-problem-solving-dsa",
      subtitle: "200+ Solved LeetCode Challenges & Optimized Data Structures",
      description: "Comprehensive repository of 200+ solved algorithmic problems covering dynamic programming, graph traversal, trees, arrays, and complex data structures.",
      longDescription: "Engineered performant solutions with optimal time and space complexity in Python, Java, and C. Demonstrates deep understanding of algorithmic patterns, recursion, sorting, hashing, and object-oriented architecture.",
      category: "Algorithms & Problem Solving",
      coverMediaUrl: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1400&q=80",
      coverMediaType: "image",
      galleryMedia: JSON.stringify([]),
      techStack: JSON.stringify(["Python", "Java", "C", "Data Structures", "Algorithms", "LeetCode", "OOP"]),
      liveUrl: "https://leetcode.com",
      githubUrl: "https://github.com/BhaskaraRao-Aerupilli",
      isFeatured: false,
      order: 4,
    },
    {
      title: "Responsive Web Engineering & UI Optimization",
      slug: "responsive-web-engineering",
      subtitle: "Cross-Device Frontend Architecture & Performance Tuning",
      description: "Production web development implementation focusing on cross-browser compatibility, component reusability, and page load optimization.",
      longDescription: "Developed during internship at Sri Vaikunta Technologies (Path Creators). Implemented structured layouts, responsive CSS grids, and optimized asset delivery for seamless UX across mobile and desktop devices.",
      category: "Web Development",
      coverMediaUrl: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1400&q=80",
      coverMediaType: "image",
      galleryMedia: JSON.stringify([]),
      techStack: JSON.stringify(["JavaScript", "HTML5", "CSS3", "Responsive Design", "UI/UX", "Git"]),
      liveUrl: "https://github.com/BhaskaraRao-Aerupilli",
      githubUrl: "https://github.com/BhaskaraRao-Aerupilli",
      isFeatured: false,
      order: 5,
    }
  ];

  await prisma.project.deleteMany({});
  for (const p of projectsData) {
    await prisma.project.create({ data: p });
  }

  // 4. Seed Dynamic Certificates with Google Drive Image Previews & Links
  const certificatesData = [
    {
      title: "Google Cloud Certified Professional Data Engineer",
      issuer: "Google Cloud",
      issueDate: "2024",
      expiryDate: "2026",
      credentialId: "GCP-PDE-1PsV2",
      credentialUrl: "https://drive.google.com/file/d/1PsV2-EKV6FqGf9l_18G9snnEANhel7ck/view?usp=sharing",
      mediaUrl: "/uploads/certificates/Google_Data_Engineer.png",
      mediaType: "image",
      category: "Cloud & Data Engineering",
      tags: JSON.stringify(["Google Cloud", "Data Engineering", "BigQuery", "Dataflow", "Cloud SQL", "Pub/Sub"]),
      order: 1,
    },
    {
      title: "Foundational Course on Applied Machine Learning and AI",
      issuer: "Ministry of Electronics and Information Technology (MeitY) & CII",
      issueDate: "2024",
      expiryDate: "Lifetime",
      credentialId: "MEITY-CII-10BuC",
      credentialUrl: "https://drive.google.com/file/d/10BuCETL1xtGWrEgWK_p4ZHo1_0-imRyN/view?usp=sharing",
      mediaUrl: "/uploads/certificates/CII_Applied_Machine_Learning_AI_Bhaskara_Rao_2026pdf_Image.png",
      mediaType: "image",
      category: "AI & Machine Learning",
      tags: JSON.stringify(["Machine Learning", "Artificial Intelligence", "MeitY", "CII", "Model Training", "Neural Networks"]),
      order: 2,
    },
    {
      title: "Introduction to Data Science",
      issuer: "Cisco Networking Academy",
      issueDate: "2024",
      expiryDate: "Lifetime",
      credentialId: "CISCO-DS-1UPnz",
      credentialUrl: "https://drive.google.com/file/d/1UPnzu0YEYotYkCuDVKMNtcVThig5LvFN/view?usp=sharing",
      mediaUrl: "/uploads/certificates/cisco_Intro_to_data_science.png",
      mediaType: "image",
      category: "Data Science & Analytics",
      tags: JSON.stringify(["Data Science", "Cisco", "Data Analysis", "Statistics", "Data Visualization"]),
      order: 3,
    },
    {
      title: "LLMs with Google Cloud and Python",
      issuer: "Udemy",
      issueDate: "2024",
      expiryDate: "Lifetime",
      credentialId: "UDEMY-LLM-1p-Tx",
      credentialUrl: "https://drive.google.com/file/d/1p-Tx0LGUWGKQROVLgUwMy55TDjvH_Xig/view?usp=sharing",
      mediaUrl: "/uploads/certificates/LLMs_with_Google_Cloud_and_Python_Udemy.png",
      mediaType: "image",
      category: "Generative AI & LLMs",
      tags: JSON.stringify(["LLMs", "Google Cloud", "Python", "Generative AI", "Prompt Engineering", "Vertex AI"]),
      order: 4,
    },
    {
      title: "Google Cloud Generative AI",
      issuer: "Google Cloud",
      issueDate: "2024",
      expiryDate: "Lifetime",
      credentialId: "GCP-GENAI-1A9xA",
      credentialUrl: "https://drive.google.com/file/d/1A9xANVM_hGCm8aJeRTB6UcE1M-5nYhy5/view?usp=sharing",
      mediaUrl: "/uploads/certificates/GOOGLE_CLOUD_GEN_AI.png",
      mediaType: "image",
      category: "Cloud & Data Engineering",
      tags: JSON.stringify(["Google Cloud", "Generative AI", "Gemini", "Vertex AI"]),
      order: 5,
    },
    {
      title: "AWS Generative AI & Machine Learning Learning Plan",
      issuer: "Amazon Web Services (AWS)",
      issueDate: "2024",
      expiryDate: "Lifetime",
      credentialId: "AWS-GENAI-1CGT-z",
      credentialUrl: "https://drive.google.com/file/d/1CGT-zGeyiSxQmvKufMAh5PkbN9ELlbME/view?usp=sharing",
      mediaUrl: "/uploads/certificates/_AWS_Generative_AI_Learning_Plan_PDF.png",
      mediaType: "image",
      category: "AI & Machine Learning",
      tags: JSON.stringify(["AWS", "Generative AI", "Machine Learning", "Amazon Bedrock"]),
      order: 6,
    },
    {
      title: "Problem Solving (Intermediate)",
      issuer: "HackerRank",
      issueDate: "2024",
      expiryDate: "Lifetime",
      credentialId: "HR-PS-INT-11oWW",
      credentialUrl: "https://drive.google.com/file/d/11oWWPA-_U1Am9x_hTD5mc6dJ6CiML6X4/view?usp=sharing",
      mediaUrl: "/uploads/certificates/problem_solving_intermediate_certificate.png",
      mediaType: "image",
      category: "Algorithms & Problem Solving",
      tags: JSON.stringify(["Problem Solving", "Algorithms", "Data Structures", "Competitive Programming"]),
      order: 7,
    },
    {
      title: "SQL (Basic) Certificate",
      issuer: "HackerRank",
      issueDate: "2024",
      expiryDate: "Lifetime",
      credentialId: "HR-SQL-1PKIk",
      credentialUrl: "https://drive.google.com/file/d/1PKIkwjG-Nes0B3VsgqXQs8BdcCYviWsO/view?usp=sharing",
      mediaUrl: "/uploads/certificates/sql_basic_certificate.png",
      mediaType: "image",
      category: "Data Science & Analytics",
      tags: JSON.stringify(["SQL", "Relational Databases", "Data Queries", "Aggregation"]),
      order: 8,
    },
    {
      title: "Programming Essentials in Python & Django",
      issuer: "OpenEDG / Python Institute",
      issueDate: "2024",
      expiryDate: "Lifetime",
      credentialId: "PY-DJ-16AQg",
      credentialUrl: "https://drive.google.com/file/d/16AQgQcPhflA5KGfbTjY5TaEBbIuizVPO/view?usp=sharing",
      mediaUrl: "/uploads/certificates/PROGRAMMING_ESSENTIALS_IN_PYTHON__DJANGO.png",
      mediaType: "image",
      category: "Full-Stack Web Development",
      tags: JSON.stringify(["Python", "Django", "Backend", "Web Development"]),
      order: 9,
    },
    {
      title: "Full Stack Development & MongoDB",
      issuer: "GeeksforGeeks",
      issueDate: "2024",
      expiryDate: "Lifetime",
      credentialId: "GFG-FSD-1w8iL",
      credentialUrl: "https://drive.google.com/file/d/1w8iLDQzWlAMbTbP7wNJrH4YHZ0j5s28V/view?usp=sharing",
      mediaUrl: "/uploads/certificates/GEEKS_FOR_GEEKS_FULL_STACK_DEVELOPMENT_PDF.png",
      mediaType: "image",
      category: "Full-Stack Web Development",
      tags: JSON.stringify(["Full Stack", "MongoDB", "Express", "Node.js"]),
      order: 10,
    }
  ];

  await prisma.certificate.deleteMany({});
  for (const c of certificatesData) {
    await prisma.certificate.create({ data: c });
  }
  console.log(`Seeded ${certificatesData.length} dynamic Google Drive certificates.`);

  // 5. Seed Skills
  const skillsData = [
    { name: "Python", category: "Programming Languages", proficiency: 95, icon: "Code2", order: 1 },
    { name: "SQL", category: "Programming Languages", proficiency: 94, icon: "Database", order: 2 },
    { name: "Java", category: "Programming Languages", proficiency: 88, icon: "FileCode", order: 3 },
    { name: "C", category: "Programming Languages", proficiency: 86, icon: "Cpu", order: 4 },
    { name: "JavaScript", category: "Programming Languages", proficiency: 85, icon: "Layers", order: 5 },

    { name: "Data Cleaning & EDA", category: "Data Analytics & BI", proficiency: 95, icon: "Activity", order: 6 },
    { name: "PowerBI", category: "Data Analytics & BI", proficiency: 92, icon: "BarChart3", order: 7 },
    { name: "Data Analysis & Visualization", category: "Data Analytics & BI", proficiency: 94, icon: "PieChart", order: 8 },
    { name: "Microsoft Excel & Google Sheets", category: "Data Analytics & BI", proficiency: 90, icon: "Table", order: 9 },

    { name: "Google Cloud Platform (GCP)", category: "Cloud & Databases", proficiency: 94, icon: "Cloud", order: 10 },
    { name: "MySQL", category: "Cloud & Databases", proficiency: 90, icon: "Database", order: 11 },
    { name: "MongoDB", category: "Cloud & Databases", proficiency: 88, icon: "Server", order: 12 },
    { name: "SQLite", category: "Cloud & Databases", proficiency: 92, icon: "HardDrive", order: 13 },

    { name: "Data Structures & Algorithms", category: "Core CS & Tools", proficiency: 93, icon: "Network", order: 14 },
    { name: "Git & GitHub", category: "Core CS & Tools", proficiency: 94, icon: "GitBranch", order: 15 },
    { name: "REST APIs & Django", category: "Core CS & Tools", proficiency: 90, icon: "Globe", order: 16 },
    { name: "Object-Oriented Programming (OOP)", category: "Core CS & Tools", proficiency: 92, icon: "Boxes", order: 17 },
    { name: "Statistics & Problem Solving", category: "Core CS & Tools", proficiency: 91, icon: "Sparkles", order: 18 },
  ];

  await prisma.skill.deleteMany({});
  for (const s of skillsData) {
    await prisma.skill.create({ data: s });
  }

  // 6. Seed Experience
  const experienceData = [
    {
      role: "Web Development Intern",
      company: "Path Creators | Sri Vaikunta Technologies Pvt Ltd.",
      location: "Hyderabad, India",
      startDate: "2024",
      endDate: "2024",
      isCurrent: false,
      description: "Developed and optimized responsive web applications, ensuring cross-device compatibility and high-performance UI responsiveness.",
      achievements: JSON.stringify([
        "Developed a responsive portfolio website with cross-device compatibility and modern UX principles.",
        "Improved page load performance and UI responsiveness, enhancing user experience across mobile and desktop.",
        "Implemented structured layouts and reusable modular components using web best practices."
      ]),
      order: 1,
    },
    {
      role: "B.Tech in Information Technology",
      company: "St. Martin's Engineering College",
      location: "Hyderabad, Telangana",
      startDate: "2023",
      endDate: "2027",
      isCurrent: true,
      description: "Pursuing Bachelor of Technology in Information Technology with consistent academic excellence (CGPA: 8.4). Focused on data engineering, machine learning, and cloud systems.",
      achievements: JSON.stringify([
        "Maintained an exceptional CGPA of 8.4 across rigorous engineering and computing curriculum.",
        "Selected among 2000+ participants for the QUANTANOVA V1 2025 24-hour national-level hackathon.",
        "Authored and presented research paper on 'AI in Education and Teaching' at ICCIASH 2024.",
        "Solved 200+ Data Structures & Algorithms problems on LeetCode."
      ]),
      order: 2,
    },
  ];

  await prisma.experience.deleteMany({});
  for (const exp of experienceData) {
    await prisma.experience.create({ data: exp });
  }

  // 7. Seed Testimonials
  const testimonialsData = [
    {
      name: "Dr. K. Srinivas",
      role: "Professor & Department Head",
      company: "St. Martin's Engineering College",
      quote: "Bhaskara Rao demonstrates exceptional analytical acuity and technical discipline. His achievement in earning the Google Cloud Professional Data Engineer certification alongside strong DSA skills sets him apart as an outstanding engineer.",
      avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80",
      rating: 5,
      order: 1,
    },
    {
      name: "Project Mentor",
      role: "Technical Lead",
      company: "Sri Vaikunta Technologies Pvt Ltd",
      quote: "During his internship at Path Creators, Bhaskara Rao delivered structured, clean code and showed great enthusiasm for optimizing UI performance and building scalable components.",
      avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80",
      rating: 5,
      order: 2,
    },
    {
      name: "QUANTANOVA Hackathon Jury",
      role: "Technical Evaluation Committee",
      company: "QUANTANOVA 2025",
      quote: "Selected among 2000+ national applicants for demonstrated excellence in rapid problem solving, machine learning pipeline development, and data-driven systems design.",
      avatarUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80",
      rating: 5,
      order: 3,
    },
  ];

  await prisma.testimonial.deleteMany({});
  for (const t of testimonialsData) {
    await prisma.testimonial.create({ data: t });
  }

  // 8. Seed Site Settings
  await prisma.siteSettings.upsert({
    where: { id: "default-settings" },
    update: {
      siteTitle: "Aerupilli Bhaskara Rao — Information Technology & Data Engineer",
      siteDescription: "Portfolio of Aerupilli Bhaskara Rao. Google Cloud Certified Professional Data Engineer with expertise in Python, SQL, Machine Learning, and Data Analytics.",
      authorName: "Aerupilli Bhaskara Rao",
      authorTitle: "IT Engineer | Google Cloud Certified Professional Data Engineer",
      email: "bhaskararao1012005@gmail.com",
      phone: "+91-9949668490",
      location: "Hyderabad, Telangana, India",
      githubUrl: "https://github.com/BhaskaraRao-Aerupilli",
      linkedinUrl: "https://linkedin.com/in/a-bhaskararao",
      twitterUrl: "https://github.com/BhaskaraRao-Aerupilli",
      resumeUrl: "/resume.pdf",
      ogImageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80",
      enableCustomCursor: true,
    },
    create: {
      id: "default-settings",
      siteTitle: "Aerupilli Bhaskara Rao — Information Technology & Data Engineer",
      siteDescription: "Portfolio of Aerupilli Bhaskara Rao. Google Cloud Certified Professional Data Engineer with expertise in Python, SQL, Machine Learning, and Data Analytics.",
      authorName: "Aerupilli Bhaskara Rao",
      authorTitle: "IT Engineer | Google Cloud Certified Professional Data Engineer",
      email: "bhaskararao1012005@gmail.com",
      phone: "+91-9949668490",
      location: "Hyderabad, Telangana, India",
      githubUrl: "https://github.com/BhaskaraRao-Aerupilli",
      linkedinUrl: "https://linkedin.com/in/a-bhaskararao",
      twitterUrl: "https://github.com/BhaskaraRao-Aerupilli",
      resumeUrl: "/resume.pdf",
      ogImageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80",
      enableCustomCursor: true,
    },
  });

  console.log("Database seeded successfully with all Google Drive certificates!");
}

main()
  .catch((e) => {
    console.error("Error during seeding:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
