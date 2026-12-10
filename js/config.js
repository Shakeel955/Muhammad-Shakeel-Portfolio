/* =====================================================================
   SITE CONFIGURATION — EDIT YOUR PERSONAL INFORMATION HERE
   ---------------------------------------------------------------------
   This is the ONLY file you normally need to edit to personalise the
   website. See CUSTOMIZATION-GUIDE.md for step-by-step instructions.

   PLACEHOLDER RULE
   Any value that is empty ("") or starts with "[ADD" is treated as a
   placeholder. Placeholders are:
     • shown with a dashed amber outline (while showPlaceholderHints is true)
     • NEVER turned into real links (no fake emails / social profiles)
   Replace them with real values whenever you are ready.
   ===================================================================== */

window.SITE_CONFIG = {
  /* ----------------------------- GENERAL ----------------------------- */
  settings: {
    // Highlights unfinished placeholders with a dashed outline.
    // Set to false before publishing if you want them to look normal.
    showPlaceholderHints: true,
  },

  seo: {
    title: "Muhammad Shakeel — Full Stack Developer",
    description:
      "Portfolio of Muhammad Shakeel — Full Stack Developer and BS Software Engineering student at Riphah International University, Islamabad, building web and mobile applications with React, Next.js and Flutter.",
  },

  /* ----------------------------- PERSONAL ---------------------------- */
  personal: {
    name: "Muhammad Shakeel",
    initials: "MS",
    title: "Full Stack Developer",
    greeting: "Hello, I'm",
    heroHeading: "Building Digital Experiences Through Code.",
    heroIntro:
      "I build modern web and mobile applications with React, Next.js, TypeScript and Flutter — turning ideas into clean, practical digital products.",
    // Words cycled by the typing animation in the hero section
    roles: [
      "Full Stack Developer",
      "React & Next.js Developer",
      "Flutter App Developer",
      "Software Engineering Student",
    ],
    location: "Islamabad, Pakistan",
    // Small floating badge under your photo in the hero
    badgeTitle: "Web & Mobile Developer",
    badgeSubtitle: "React · Next.js · Flutter",
    // OPTIONAL: short status shown as a green badge in the hero,
    // e.g. "Available for internships & freelance". Leave "" to hide.
    availability: "Open to Internship Opportunities",
    // OPTIONAL: link to your CV/résumé, e.g. "assets/Muhammad-Shakeel-CV.pdf".
    // The "Download CV" button only appears once this is filled in.
    resume: "",
  },

  // Path to your photo, e.g. "assets/images/profile.jpg".
  // Leave as "" to show the built-in placeholder illustration.
  profileImage: "assets/images/profile.jpg",

  /* ----------------------------- EDUCATION ---------------------------
     "education" = your current degree (shown in About, the hero badge and
     the Journey section). "previousEducation" = earlier qualifications.
     ------------------------------------------------------------------ */
  education: {
    degree: "Bachelor of Science in Software Engineering",
    degreeShort: "BS Software Engineering", // shorter name for the hero badge
    university: "Riphah International University, Islamabad",
    // OPTIONAL semester details — leave "" / null to hide them everywhere
    semester: "",
    currentSemester: null, // e.g. 5 → shows a "Semester 5 of 8" progress bar
    totalSemesters: null, // e.g. 8
    duration: "", // hidden on the site when left empty
    location: "Islamabad, Pakistan",
    cgpa: "", // OPTIONAL, e.g. "3.6 / 4.0" — leave "" to hide
    coursework: [
      // OPTIONAL relevant courses, e.g. "Data Structures & Algorithms"
    ],
  },

  previousEducation: [
    // Earlier qualifications. "period" is optional — leave "" to hide it.
    { degree: "Intermediate — FSc Pre-Engineering", institution: "Chanab School & College, F-8 Islamabad", period: "", score: "742 / 1100" },
    { degree: "Matric — Science", institution: "Govt High School Mari Shah Sakhira, Jhang", period: "", score: "942 / 1100" },
  ],

  /* ----------------------------- EXPERIENCE --------------------------
     Only add real experience (internships, freelance work, volunteering,
     teaching assistant roles, etc.). Delete the placeholder block to
     show the friendly "emptyMessage" instead.
     ------------------------------------------------------------------ */
  experience: [
    // No professional employment yet. Add real roles here later, e.g.
    // { role: "Frontend Developer Intern", company: "Company", period: "Jun 2027 – Aug 2027",
    //   type: "Internship", description: "What you did and learned.", tags: ["React"] },
  ],
  // While "experience" is empty, the Journey section shows "Project
  // Experience" built automatically from your projects below.
  experienceEmptyMessage:
    "No professional employment yet — my practical experience comes from building the projects below.",

  /* ------------------------------ ABOUT ------------------------------ */
  about: {
    // Replace the placeholder paragraph with your own introduction.
    // Each string becomes its own paragraph — add as many as you like.
    paragraphs: [
      "I'm Muhammad Shakeel, a Full Stack Developer and BS Software Engineering student at Riphah International University, Islamabad. I enjoy building modern web applications, mobile apps, and practical software solutions.",
      "I work with technologies like React, Next.js, TypeScript, JavaScript, Python, C++, and Flutter. I'm always interested in learning new technologies, improving my development skills, and turning ideas into useful digital products.",
    ],
    interests: [
      "Full Stack Web Development",
      "Mobile App Development",
      "UI/UX Design",
      "Software Engineering",
      "Artificial Intelligence",
      "New Technologies",
    ],
    goals: [
      "Become a Professional Full Stack Developer",
      "Build Real-World Projects",
      "Improve Problem-Solving Skills",
      "Keep Learning and Growing",
    ],
  },

  /* ----------------------------- CONTACT ----------------------------- */
  contact: {
    email: "mshakee28@gmail.com",
    github: "https://github.com/Shakeel955",
    linkedin: "https://www.linkedin.com/in/muhammad-shakeel-6ab3a0298",
    // WhatsApp number in international format, e.g. "923001234567"
    // (country code + number, no "+", spaces or dashes). While empty,
    // all WhatsApp buttons stay hidden.
    WHATSAPP_NUMBER: "923465879023",
    // Message pre-filled when a visitor opens the WhatsApp chat
    whatsappMessage: "Hello Muhammad, I came across your portfolio and would like to connect with you regarding an opportunity.",
  },

  /* ------------------------- GITHUB LIVE SECTION ----------------------
     Shows your public repositories live from the GitHub API.
     username: your GitHub username — leave "" to hide the section.
     ------------------------------------------------------------------ */
  githubActivity: {
    username: "Shakeel955",
    repoCount: 6, // how many recently updated repositories to show
  },

  contactSection: {
    heading: "Let's Work Together",
    message:
      "Whether you have an internship opportunity, a project idea or just want to connect, I'd love to hear from you.",
  },

  /* ------------------------------ SKILLS -----------------------------
     icon:  file name inside assets/icons/ (".svg" may be left out)
     color: accent colour for the tile's glow (any CSS colour)
     level: OPTIONAL number 0–100. Leave as null to hide the level ring.
            Only set a level you are comfortable claiming.
     ------------------------------------------------------------------ */
  skills: [
    {
      category: "Frontend Development",
      icon: "cat-frontend",
      description: "Building responsive, interactive interfaces for the web.",
      items: [
        { name: "HTML5", icon: "html5", color: "#e34f26", level: null },
        { name: "CSS3", icon: "css3", color: "#2b9ae0", level: null },
        { name: "JavaScript", icon: "javascript", color: "#f7df1e", level: null },
        { name: "React", icon: "react", color: "#61dafb", level: null },
        { name: "Next.js", icon: "nextjs", color: "#e6edf3", level: null },
        { name: "Tailwind CSS", icon: "tailwind", color: "#38bdf8", level: null },
      ],
    },
    {
      category: "Programming Languages",
      icon: "cat-programming",
      description: "Languages for problem solving and development.",
      items: [
        { name: "C++", icon: "cpp", color: "#3f8fd2", level: null },
        { name: "Python", icon: "python", color: "#ffd43b", level: null },
        { name: "TypeScript", icon: "typescript", color: "#3178c6", level: null },
      ],
    },
    {
      category: "Mobile Development",
      icon: "cat-mobile",
      description: "Cross-platform mobile apps from a single codebase.",
      items: [
        { name: "Flutter", icon: "flutter", color: "#54c5f8", level: null },
        { name: "Dart", icon: "dart", color: "#0175c2", level: null },
        { name: "Flame", icon: "flame", color: "#ff6d00", level: null },
      ],
    },
    {
      category: "Development Tools",
      icon: "cat-tools",
      description: "Version control and collaboration.",
      items: [
        { name: "Git", icon: "git", color: "#f05032", level: null },
        { name: "GitHub", icon: "github", color: "#e6edf3", level: null },
      ],
    },
  ],

  /* ----------------------------- PROJECTS ----------------------------
     To add a project, copy one { ... } block and edit it.
     To remove a project, delete its block.
     type:     filter group. Filter buttons are created automatically from
               these values, e.g. "Web Development", "Mobile Apps",
               "Desktop Apps", "Tools"
     status:   OPTIONAL badge, e.g. "Completed", "In Development",
               "Planning". Leave "" to show no badge. Only mark a project
               "Completed" when it really is finished.
     featured: true shows the project as a large highlighted card
     image:    path to a thumbnail (SVG / PNG / JPG / WebP)
     github / demo: full URLs. "" shows the button disabled (GitHub:
               "Unavailable", Live Demo: "Coming Soon"); null hides it.
     Tech tags ending in "(proposed)" are treated as planned, not used yet.
     ------------------------------------------------------------------ */
  projects: [
    {
      title: "Khareedo",
      category: "E-commerce Web Application",
      type: "Web Development",
      status: "Completed",
      featured: false,
      description:
        "A modern, performance-focused e-commerce platform built for Pakistan, featuring customer shopping, guest checkout, secure authentication, admin management, inventory control and integrated payment solutions.",
      image: "assets/images/projects/khareedo-cover.webp",
      imageAlt: "Khareedo project cover illustration",
      tech: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
      github: "https://github.com/Shakeel955/Khareedo",
      demo: "", // no live demo yet → disabled "Coming Soon" button
    },
    {
      title: "Ludo King",
      category: "Multiplayer Mobile Game",
      type: "Mobile Apps",
      status: "Completed",
      featured: false,
      description:
        "A multiplayer Ludo-style mobile board game built with Flutter and the Flame game engine.",
      image: "assets/images/projects/ludo-king-cover.webp",
      imageAlt: "Ludo King project cover illustration",
      tech: ["Flutter", "Dart", "Flame"],
      github: "https://github.com/Shakeel955/Ludo-Game",
      demo: "", // no live demo yet → disabled "Coming Soon" button
    },
    {
      title: "Z.A Fragrance",
      category: "Perfume E-commerce Store",
      type: "Web Development",
      status: "In Development",
      featured: false,
      description:
        "An online perfume store focused on an elegant, premium look and a smooth shopping experience.",
      image: "assets/images/projects/za-fragrance-cover.webp",
      imageAlt: "Z.A Fragrance project cover illustration",
      tech: ["Next.js", "React", "Tailwind CSS"],
      github: "", // no verified repository URL yet → disabled button
      demo: "", // no live demo yet → disabled "Coming Soon" button
    },
    {
      title: "BookMe",
      category: "Accommodation Booking App",
      type: "Mobile Apps",
      status: "Completed",
      featured: false,
      description:
        "A Flutter mobile app for finding and booking hotels, hostels and guest houses in Islamabad — with area, price and rating filters, amenities, room options, guest reviews and a booking flow.",
      image: "assets/images/projects/bookme-cover.webp",
      imageAlt: "BookMe project cover illustration",
      tech: ["Flutter", "Dart"],
      github: "https://github.com/Shakeel955/BookMe",
      demo: "", // no live demo yet → disabled "Coming Soon" button
    },
    {
      title: "Cartsy",
      category: "Desktop E-commerce Marketplace",
      type: "Desktop Apps",
      status: "Completed",
      featured: false,
      description:
        "A Java Swing desktop marketplace with separate customer, seller and admin dashboards — product catalogue, cart and checkout, orders, buyer–seller chat, inventory management and sales analytics, backed by MySQL.",
      image: "assets/images/projects/cartsy-cover.webp",
      imageAlt: "Cartsy project cover illustration",
      tech: ["Java", "Java Swing"],
      github: "", // no verified repository URL yet → disabled button
      demo: "", // no live demo yet → disabled "Coming Soon" button
    },
    {
      title: "File Converter",
      category: "File Conversion Utility",
      type: "Tools",
      status: "Completed",
      featured: false,
      description:
        "A free web app that converts documents, images, audio, video, spreadsheets, presentations, archives and eBooks, and lets you add or replace text on images and PDFs — no login, with files deleted automatically.",
      image: "assets/images/projects/file-converter-cover.webp",
      imageAlt: "File Converter project cover illustration",
      tech: ["Next.js", "TypeScript", "Tailwind CSS", "Python", "FastAPI"],
      github: "https://github.com/Shakeel955/File-Converter",
      demo: "", // no live demo yet → disabled "Coming Soon" button
    },
  ],

  /* ------------------- CERTIFICATES & ACHIEVEMENTS -------------------
     Only add certificates and achievements you have genuinely earned.
     url: link to verify / view the certificate (optional).
     Delete placeholder blocks you don't need. If a list is empty, a
     short "coming soon" note is shown instead.
     ------------------------------------------------------------------ */
  certificates: [
    // Shown newest first automatically (sorted by "date", format "DD Mon YYYY").
    // url: a web link or a file inside the project, e.g. a PDF in
    //      assets/images/Certificates/. Only the first 6 are shown until
    //      the visitor clicks "Show all".
    // image / thumb: the original certificate, exported from the PDF.
    {
      title: "Python Essentials 1",
      issuer: "Cisco Networking Academy · Riphah International University",
      date: "10 Dec 2026",
      topic: "Python",
      url: "assets/images/Certificates/Python_Essentials_1_certificate_55706-students-riphah-edu-pk_927bb9c7-602e-4d52-8b6b-a3cc2107c4bd.pdf",
      image: "assets/images/Certificates/previews/Python_Essentials_1_certificate_55706-students-riphah-edu-pk_927bb9c7-602e-4d52-8b6b-a3cc2107c4bd.webp",
      thumb: "assets/images/Certificates/previews/Python_Essentials_1_certificate_55706-students-riphah-edu-pk_927bb9c7-602e-4d52-8b6b-a3cc2107c4bd-thumb.webp",
    },
    {
      title: "Python Essentials 2",
      issuer: "Cisco Networking Academy · Riphah International University",
      date: "09 Dec 2026",
      topic: "Python",
      url: "assets/images/Certificates/Python_Essentials_2_certificate_55706-students-riphah-edu-pk_9b9a11a5-1dc1-4007-9489-a90d3cf843fc.pdf",
      image: "assets/images/Certificates/previews/Python_Essentials_2_certificate_55706-students-riphah-edu-pk_9b9a11a5-1dc1-4007-9489-a90d3cf843fc.webp",
      thumb: "assets/images/Certificates/previews/Python_Essentials_2_certificate_55706-students-riphah-edu-pk_9b9a11a5-1dc1-4007-9489-a90d3cf843fc-thumb.webp",
    },
    {
      title: "JavaScript Essentials 1",
      issuer: "Cisco Networking Academy · Riphah International University",
      date: "27 Nov 2026",
      topic: "Web",
      url: "assets/images/Certificates/JavaScript_Essentials_1_certificate_55706-students-riphah-edu-pk_261379d9-8d7a-4c4b-9273-daf9a08c7f33.pdf",
      image: "assets/images/Certificates/previews/JavaScript_Essentials_1_certificate_55706-students-riphah-edu-pk_261379d9-8d7a-4c4b-9273-daf9a08c7f33.webp",
      thumb: "assets/images/Certificates/previews/JavaScript_Essentials_1_certificate_55706-students-riphah-edu-pk_261379d9-8d7a-4c4b-9273-daf9a08c7f33-thumb.webp",
    },
    {
      title: "CSS Essentials",
      issuer: "Cisco Networking Academy · Riphah International University",
      date: "24 Nov 2026",
      topic: "Web",
      url: "assets/images/Certificates/CSS_Essentials_certificate_55706-students-riphah-edu-pk_695a22d9-caae-49b9-a723-a830b3fd816c.pdf",
      image: "assets/images/Certificates/previews/CSS_Essentials_certificate_55706-students-riphah-edu-pk_695a22d9-caae-49b9-a723-a830b3fd816c.webp",
      thumb: "assets/images/Certificates/previews/CSS_Essentials_certificate_55706-students-riphah-edu-pk_695a22d9-caae-49b9-a723-a830b3fd816c-thumb.webp",
    },
    {
      title: "HTML Essentials",
      issuer: "Cisco Networking Academy · Riphah International University",
      date: "26 Oct 2026",
      topic: "Web",
      url: "assets/images/Certificates/HTML_Essentials_certificate_55706-students-riphah-edu-pk_1bbe3bf1-aace-4718-ae00-4c4a8ce9db38.pdf",
      image: "assets/images/Certificates/previews/HTML_Essentials_certificate_55706-students-riphah-edu-pk_1bbe3bf1-aace-4718-ae00-4c4a8ce9db38.webp",
      thumb: "assets/images/Certificates/previews/HTML_Essentials_certificate_55706-students-riphah-edu-pk_1bbe3bf1-aace-4718-ae00-4c4a8ce9db38-thumb.webp",
    },
    {
      title: "Engaging Stakeholders for Success",
      issuer: "Cisco Networking Academy · Riphah International University",
      date: "14 May 2026",
      topic: "Professional",
      url: "assets/images/Certificates/Engaging_Stakeholders_for_Success_certificate_55706-students-riphah-edu-pk_dcb57c60-42dd-4cb0-9efa-2b8411ef9522.pdf",
      image: "assets/images/Certificates/previews/Engaging_Stakeholders_for_Success_certificate_55706-students-riphah-edu-pk_dcb57c60-42dd-4cb0-9efa-2b8411ef9522.webp",
      thumb: "assets/images/Certificates/previews/Engaging_Stakeholders_for_Success_certificate_55706-students-riphah-edu-pk_dcb57c60-42dd-4cb0-9efa-2b8411ef9522-thumb.webp",
    },
    {
      title: "IT Essentials",
      issuer: "Cisco Networking Academy · Riphah International University",
      date: "11 Dec 2025",
      topic: "IT",
      url: "assets/images/Certificates/IT_Essentials_certificate_55706-students-riphah-edu-pk_e7ac7f59-a8ed-4530-b9ea-5979a23fe96f.pdf",
      image: "assets/images/Certificates/previews/IT_Essentials_certificate_55706-students-riphah-edu-pk_e7ac7f59-a8ed-4530-b9ea-5979a23fe96f.webp",
      thumb: "assets/images/Certificates/previews/IT_Essentials_certificate_55706-students-riphah-edu-pk_e7ac7f59-a8ed-4530-b9ea-5979a23fe96f-thumb.webp",
    },
    {
      title: "C++ Advanced",
      issuer: "Cisco Networking Academy · Riphah International University",
      date: "05 Dec 2025",
      topic: "C++",
      url: "assets/images/Certificates/C--_Advanced_certificate_55706-students-riphah-edu-pk_89d72f32-f007-44e5-96cc-24fee0b97bbe.pdf",
      image: "assets/images/Certificates/previews/C--_Advanced_certificate_55706-students-riphah-edu-pk_89d72f32-f007-44e5-96cc-24fee0b97bbe.webp",
      thumb: "assets/images/Certificates/previews/C--_Advanced_certificate_55706-students-riphah-edu-pk_89d72f32-f007-44e5-96cc-24fee0b97bbe-thumb.webp",
    },
    {
      title: "Discovering Entrepreneurship",
      issuer: "Cisco Networking Academy · Riphah International University",
      date: "11 Nov 2025",
      topic: "Professional",
      url: "assets/images/Certificates/Discovering_Entrepreneurship_certificate_55706-students-riphah-edu-pk_0f301080-f879-4493-bbd8-2a43e38f3bf0.pdf",
      image: "assets/images/Certificates/previews/Discovering_Entrepreneurship_certificate_55706-students-riphah-edu-pk_0f301080-f879-4493-bbd8-2a43e38f3bf0.webp",
      thumb: "assets/images/Certificates/previews/Discovering_Entrepreneurship_certificate_55706-students-riphah-edu-pk_0f301080-f879-4493-bbd8-2a43e38f3bf0-thumb.webp",
    },
    {
      title: "Engaging Stakeholders for Success",
      issuer: "Cisco Networking Academy · Riphah International University",
      date: "17 Oct 2025",
      topic: "Professional",
      url: "assets/images/Certificates/Engaging_Stakeholders_for_Success_certificate_55706-students-riphah-edu-pk_b0095f69-bbbf-4ea6-90db-1297e2621396.pdf",
      image: "assets/images/Certificates/previews/Engaging_Stakeholders_for_Success_certificate_55706-students-riphah-edu-pk_b0095f69-bbbf-4ea6-90db-1297e2621396.webp",
      thumb: "assets/images/Certificates/previews/Engaging_Stakeholders_for_Success_certificate_55706-students-riphah-edu-pk_b0095f69-bbbf-4ea6-90db-1297e2621396-thumb.webp",
    },
    {
      title: "C++ Essentials 2",
      issuer: "Cisco Networking Academy · Riphah International University",
      date: "12 May 2025",
      topic: "C++",
      url: "assets/images/Certificates/_certificate_55706-students-riphah-edu-pk_11dcb6cc-303b-479c-944c-1ca3b65f8b86.pdf",
      image: "assets/images/Certificates/previews/_certificate_55706-students-riphah-edu-pk_11dcb6cc-303b-479c-944c-1ca3b65f8b86.webp",
      thumb: "assets/images/Certificates/previews/_certificate_55706-students-riphah-edu-pk_11dcb6cc-303b-479c-944c-1ca3b65f8b86-thumb.webp",
    },
    {
      title: "Introduction to IoT and Digital Transformation",
      issuer: "Cisco Networking Academy · Riphah International University",
      date: "15 Apr 2025",
      topic: "IoT",
      url: "assets/images/Certificates/Introduction_to_IoT_certificate_55706-students-riphah-edu-pk_4e267067-942d-4670-b2c8-8c7f18674cfc.pdf",
      image: "assets/images/Certificates/previews/Introduction_to_IoT_certificate_55706-students-riphah-edu-pk_4e267067-942d-4670-b2c8-8c7f18674cfc.webp",
      thumb: "assets/images/Certificates/previews/Introduction_to_IoT_certificate_55706-students-riphah-edu-pk_4e267067-942d-4670-b2c8-8c7f18674cfc-thumb.webp",
    },
    {
      title: "C++ Essentials 1",
      issuer: "Cisco Networking Academy · Riphah International University",
      date: "13 Dec 2024",
      topic: "C++",
      url: "assets/images/Certificates/C--_Essentials_1_certificate_55706-students-riphah-edu-pk_a1caf4a0-303c-45b4-9ebc-e4f64904dec5.pdf",
      image: "assets/images/Certificates/previews/C--_Essentials_1_certificate_55706-students-riphah-edu-pk_a1caf4a0-303c-45b4-9ebc-e4f64904dec5.webp",
      thumb: "assets/images/Certificates/previews/C--_Essentials_1_certificate_55706-students-riphah-edu-pk_a1caf4a0-303c-45b4-9ebc-e4f64904dec5-thumb.webp",
    },
    {
      title: "CPA: Programming Essentials in C++",
      issuer: "Cisco Networking Academy",
      date: "01 Jun 2024",
      topic: "C++",
      url: "assets/images/Certificates/Partner-_CPA_-_Programming_Essentials_in_C--_certificate_55706-students-riphah-edu-pk_baf9a9e4-8900-44cf-89a5-a72de108f481.pdf",
      image: "assets/images/Certificates/previews/Partner-_CPA_-_Programming_Essentials_in_C--_certificate_55706-students-riphah-edu-pk_baf9a9e4-8900-44cf-89a5-a72de108f481.webp",
      thumb: "assets/images/Certificates/previews/Partner-_CPA_-_Programming_Essentials_in_C--_certificate_55706-students-riphah-edu-pk_baf9a9e4-8900-44cf-89a5-a72de108f481-thumb.webp",
    },
  ],

  achievements: [
    // Only add real achievements, e.g.
    // { title: "Hackathon finalist", description: "Short description", date: "Mar 2027" },
    // While this list is empty the Achievements block is hidden.
  ],

  /* --------------------------- CONTACT FORM --------------------------
     The form validates input in the browser. To actually DELIVER
     messages, connect an email service (see CUSTOMIZATION-GUIDE.md):

       provider: "none"      → no service connected. After validation the
                               visitor is told honestly that the form is
                               not connected and (if your email is set)
                               is offered to open their email app.
       provider: "formspree" → endpoint: "https://formspree.io/f/XXXXXXX"
       provider: "web3forms" → accessKey: "YOUR-WEB3FORMS-ACCESS-KEY"
       provider: "custom"    → endpoint: your own backend URL that accepts
                               a JSON POST { name, email, subject, message }
     ------------------------------------------------------------------ */
  contactForm: {
    provider: "none",
    endpoint: "",
    accessKey: "",
  },

  /* ------------------------------ FOOTER ----------------------------- */
  footer: {
    tagline: "Building digital experiences through code — one project at a time.",
  },
};
