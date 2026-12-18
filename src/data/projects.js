export const projectCategories = [
  'All Projects',
  'Full Stack',
  'Web Development',
  'Backend',
  'IoT',
  'Robotics',
  'AI / ML',
  'Hardware Projects',
];

export const projects = [
  {
    slug: 'job-portal-recruitment-platform',
    title: 'Job Portal',
    subtitle: 'Production-Ready Recruitment Platform',
    categories: ['Full Stack', 'Web Development', 'Backend'],
    status: 'Completed',
    statusTone: 'emerald',
    featured: true,
    visualType: 'job-portal',
    accent: '#38bdf8',
    secondaryAccent: '#6366f1',
    layoutSpan: 'lg:col-span-7',
    shortDescription:
      'Full-stack MERN recruitment platform engineered with MVC architecture, three-role RBAC (Admin, Recruiter, Job Seeker), JWT refresh-token auth, resume uploads, and Docker Compose orchestration.',
    overview:
      'Built to mirror real-world SaaS hiring workflows, the Job Portal separates responsibilities cleanly across Administrators, Recruiters, and Job Seekers. The backend follows a layered MVC + Service pattern backed by MongoDB and Mongoose, secured with bcrypt password hashing, Helmet headers, CORS controls, rate limiting, and dual access/refresh JWT tokens.',
    techStack: [
      'MongoDB',
      'Express.js',
      'React.js',
      'Node.js',
      'Mongoose',
      'JWT',
      'Multer',
      'Bootstrap',
      'Docker',
      'Docker Compose',
    ],
    keyFeatures: [
      'Three distinct role-based portals: Admin, Recruiter, and Job Seeker with protected API middleware.',
      'JWT authentication using short-lived access tokens (15m) and refresh tokens (7d) with HTTP-only cookies.',
      'Resume upload pipeline (PDF/DOC/DOCX, 5MB limit) handled via Multer with downloadable applicant files.',
      'Full hiring lifecycle: job search/filtering, save jobs, apply, withdraw, shortlist, reject, and hire states.',
      'Admin dashboard endpoints for user status management, role updates, analytics, and report generation.',
      'Containerized multi-service setup with Docker Compose (MongoDB, Backend API, React Frontend) and API docs.',
    ],
    myContribution:
      'Architected and verified in public GitHub repository covering backend controllers/services, REST API contracts, role-based authorization middleware, React client integration, and Docker setup.',
    links: {
      github: 'https://github.com/AnkitVishwa11/Job-Portal-Recruitment-Platform',
      live: 'https://job-portal-recruitment-platform123631.netlify.app/',
    },
    verificationNote: 'Verified from public GitHub repository AnkitVishwa11/Job-Portal-Recruitment-Platform.',
  },
  {
    slug: 'subsentry-rover',
    title: 'SubSentry Rover',
    subtitle: 'Mine Subsidence & Environmental Monitoring System',
    categories: ['IoT', 'Robotics', 'AI / ML', 'Hardware Projects', 'Web Development'],
    status: 'Prototype',
    statusTone: 'amber',
    featured: true,
    visualType: 'subsentry',
    accent: '#00ff88',
    secondaryAccent: '#f59e0b',
    layoutSpan: 'lg:col-span-5',
    shortDescription:
      'Smart India Hackathon (SIH26025) industrial IoT prototype combining an Arduino Uno sensor node, ESP32 Wi-Fi gateway, AWS REST API pipeline, and a real-time subsidence monitoring dashboard.',
    overview:
      'SubSentry Rover is designed to inspect underground mine drifts and collect ground clearance, vibration, tilt, gas, and environmental telemetry without placing personnel in hazardous zones. The system streams JSON packets over a voltage-divided UART link from an Arduino Uno to an ESP32 gateway, which uploads telemetry to an AWS-hosted API consumed by a React + TypeScript dashboard.',
    techStack: [
      'Arduino Uno',
      'ESP32',
      '3× HC-SR04',
      'MPU6050 IMU',
      'MQ Gas Sensor',
      'DHT11',
      'React',
      'TypeScript',
      'Vite',
      'Recharts',
      'Leaflet',
      'AWS REST API',
    ],
    keyFeatures: [
      'Hardware telemetry node: 3× HC-SR04 ultrasonic sensors, MPU6050 6-DOF IMU, analog MQ gas sensor, and DHT11.',
      'Logic-level protected one-way UART JSON link from Arduino Uno to ESP32 HTTPS gateway.',
      'Persistent LIVE DATA / DEMO DATA toggle with 5 labeled simulation scenarios and stale-packet detection.',
      'Forward subsidence projection visualization and AI vs Knothe-Budryk benchmark comparison tab.',
      'Printable DGMS Tech Form IV-A style prototype audit report modal and historical CSV export.',
      'Explicit engineering disclaimers: gas readings shown as raw ADC counts and thresholds labeled as prototype/demo.',
    ],
    myContribution:
      'Built and maintained in AnkitVishwa11/hardware_aws (main branch), integrating sensor schema design, telemetry visualizations, demo scenario simulator, and Vercel deployment.',
    links: {
      github: 'https://github.com/AnkitVishwa11/hardware_aws',
      live: 'https://hardware-aws.vercel.app',
    },
    verificationNote:
      'Verified from public GitHub repository AnkitVishwa11/hardware_aws (main branch). Prototype for SIH26025.',
  },
  {
    slug: 'fanguard-iot-dashboard',
    title: 'FanGuard',
    subtitle: 'IoT Ceiling Fan Health Monitoring Platform',
    categories: ['IoT', 'Full Stack', 'Backend', 'Hardware Projects'],
    status: 'Prototype · Round 2',
    statusTone: 'violet',
    featured: true,
    visualType: 'fanguard',
    accent: '#8b5cf6',
    secondaryAccent: '#00ff88',
    layoutSpan: 'lg:col-span-6',
    shortDescription:
      'Smart-appliance IoT health platform built for the Atomberg Challenge — pairing ESP32 100 Hz MPU6050 vibration DSP with a PostgreSQL-backed Express API and AWS EC2 deployment.',
    overview:
      'FanGuard explores predictive maintenance for ceiling fans by detecting persistent dynamic vibration anomalies rather than relying on noisy instantaneous spikes. The ESP32 samples the MPU6050 at 100 Hz, strips gravity mean, computes window RMS every 2 seconds, and streams authenticated payloads to a Node.js/Express + PostgreSQL 15 backend behind Nginx.',
    techStack: [
      'ESP32 DevKit V1',
      'MPU6050 (100 Hz)',
      'DHT11',
      'MQ-2 Gas Module',
      'Node.js',
      'Express.js',
      'PostgreSQL 15',
      'Docker Compose',
      'Nginx',
      'AWS EC2',
      'React',
      'TypeScript',
    ],
    keyFeatures: [
      'On-chip DSP feature extraction: 100 Hz sampling, gravity-stripped dynamic acceleration, and 2s window RMS.',
      'Authenticated ingestion API (X-API-Key header) with schema validation and server-side timestamping.',
      'Auto-learning healthy baseline calibration with 3-consecutive-window persistence and hysteresis stabilizer.',
      'Strict DEMO / LIVE separation with zero silent fallback to synthetic data when hardware is offline.',
      'Dual persistence (PostgreSQL 15 with in-memory fallback for local development) and 41 automated API checks.',
      '1-click platform switcher preserving both FanGuard and SubSentry views inside the hardware_aws repo.',
    ],
    myContribution:
      'Developed on the feature/fanguard-iot-dashboard branch of hardware_aws as part of the Atomberg Challenge (First round cleared; Round 2 in progress).',
    links: {
      github: 'https://github.com/AnkitVishwa11/hardware_aws/tree/feature/fanguard-iot-dashboard',
      live: null,
    },
    verificationNote:
      'Verified from AnkitVishwa11/hardware_aws branch feature/fanguard-iot-dashboard (FANGUARD_DOCUMENTATION.md).',
  },
  {
    slug: 'nexora',
    title: 'NEXORA',
    subtitle: 'Internship & Technical Learning Platform',
    categories: ['Web Development', 'Frontend'],
    status: 'Completed',
    statusTone: 'sky',
    featured: true,
    visualType: 'nexora',
    accent: '#22d3ee',
    secondaryAccent: '#a855f7',
    layoutSpan: 'lg:col-span-6',
    shortDescription:
      'Modern web platform uniting internship listings, technical courses, IT services, certificate verification workflows, and a student portal experience.',
    overview:
      'NEXORA was designed with React, Vite, Tailwind CSS, and Framer Motion to provide a sleek, responsive frontend hub for students exploring internships, learning tracks, and IT services, complete with structured certificate verification views.',
    techStack: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion', 'Lucide React', 'Netlify'],
    keyFeatures: [
      'Dedicated flows for internship opportunities, technical courses, and IT services.',
      'Certificate verification interface and student portal layout.',
      'Smooth motion transitions powered by Framer Motion.',
      'Responsive UI deployed continuously on Netlify.',
    ],
    myContribution:
      'Designed and built the frontend application and deployed it to Netlify via GitHub repository AnkitVishwa11/NEXORA.',
    links: {
      github: 'https://github.com/AnkitVishwa11/NEXORA',
      live: 'https://internshipnexora.netlify.app/',
    },
    verificationNote: 'Verified from public GitHub repository AnkitVishwa11/NEXORA.',
  },
  {
    slug: 'pick-and-place-robot',
    title: 'Pick & Place Robot',
    subtitle: 'UTKARSH 2025 — Second Prize (Team Project)',
    categories: ['Robotics', 'Hardware Projects'],
    status: 'Award Winner · 2nd Prize',
    statusTone: 'gold',
    featured: true,
    visualType: 'pick-place',
    accent: '#fbbf24',
    secondaryAccent: '#00ff88',
    layoutSpan: 'lg:col-span-5',
    shortDescription:
      'Team-built engineering robotics project showcased at UTKARSH 2025 TechExpo, Babu Banarasi Das University, earning Second Prize in the Engineering Project category.',
    overview:
      'Developed collaboratively for the UTKARSH 2025 TechExpo at BBD University, Lucknow, this robotics prototype demonstrates coordinated mechanical gripping, positioning, and object transfer for automated material handling.',
    techStack: ['Robotics', 'Embedded Hardware', 'Mechanical Assembly', 'Actuation Control'],
    keyFeatures: [
      'Awarded Second Prize at UTKARSH 2025 — BBD University TechExpo (Engineering Project).',
      'Coordinated pick, lift, translate, and release workflow for controlled object handling.',
      'Collaborative team engineering integrating chassis, arm kinematics, and control electronics.',
    ],
    myContribution:
      'Team contributor for the UTKARSH 2025 TechExpo hardware demonstration and engineering integration.',
    links: {
      github: null,
      live: null,
    },
    verificationNote:
      'Hardware team project verified from user achievement record (UTKARSH 2025, 2nd Prize). No public GitHub repo linked.',
  },
  {
    slug: 'attendly',
    title: 'Attendly',
    subtitle: 'Attendance Management System',
    categories: ['Backend', 'Full Stack', 'Web Development'],
    status: 'In Progress / Private',
    statusTone: 'blue',
    featured: true,
    visualType: 'attendly',
    accent: '#60a5fa',
    secondaryAccent: '#34d399',
    layoutSpan: 'lg:col-span-7',
    shortDescription:
      'Python and Flask attendance management system designed around student records, class lists, SQLite/PostgreSQL database flexibility, and APScheduler task automation.',
    overview:
      'Attendly focuses on streamlining classroom attendance workflows with a lightweight Python/Flask backend, configurable relational storage (SQLite for local runs, PostgreSQL for production setups), and scheduled jobs powered by APScheduler.',
    techStack: ['Python', 'Flask', 'SQLite', 'PostgreSQL Config', 'APScheduler'],
    keyFeatures: [
      'Student record and class list organization.',
      'Dual-database configuration supporting SQLite and PostgreSQL.',
      'Scheduled task management via APScheduler.',
    ],
    myContribution:
      'Backend design and scheduling workflow architecture. Source repository is not publicly listed on GitHub.',
    links: {
      github: null,
      live: null,
    },
    verificationNote:
      'Project not present in public GitHub repos; details strictly reflect verified stack and scope provided without fabricating extra features.',
  },
  {
    slug: 'car-accident-detection',
    title: 'Car Accident Detection',
    subtitle: 'ESP32 & MPU6050 Impact Monitoring System',
    categories: ['IoT', 'Hardware Projects'],
    status: 'Prototype',
    statusTone: 'rose',
    featured: false,
    visualType: 'accident-detection',
    accent: '#fb7185',
    secondaryAccent: '#38bdf8',
    layoutSpan: 'lg:col-span-6',
    shortDescription:
      'IoT embedded prototype exploring real-time motion anomaly and collision monitoring using an ESP32 microcontroller paired with an MPU6050 inertial measurement unit.',
    overview:
      'This hardware prototype investigates using 6-axis acceleration and angular-rate readings from an MPU6050 connected to an ESP32 to detect sudden impacts or abnormal vehicle tilt conditions for safety monitoring.',
    techStack: ['ESP32', 'MPU6050 IMU', 'IoT', 'Embedded Systems'],
    keyFeatures: [
      'ESP32 microcontroller interfacing with MPU6050 accelerometer and gyroscope.',
      'Motion and sudden-impact monitoring concept for vehicle safety.',
      'Designed as an extensible foundation for connected alert pipelines.',
    ],
    myContribution:
      'Hardware exploration and sensor-monitoring prototype. Public repository link will be added once published.',
    links: {
      github: null,
      live: null,
    },
    verificationNote:
      'No public repository found; description stays strictly conservative to verified ESP32 + MPU6050 scope.',
  },
  {
    slug: 'automated-garbage-cleaning-robot',
    title: 'Garbage Cleaning Robot',
    subtitle: 'Automated Robotics & Collection Prototype',
    categories: ['Robotics', 'Hardware Projects'],
    status: 'Prototype',
    statusTone: 'lime',
    featured: false,
    visualType: 'garbage-robot',
    accent: '#84cc16',
    secondaryAccent: '#38bdf8',
    layoutSpan: 'lg:col-span-6',
    shortDescription:
      'Robotics and automation prototype exploring automated surface waste collection and mobile chassis control for cleaner environments.',
    overview:
      'An applied robotics project investigating mobile chassis locomotion and collection mechanisms aimed at reducing manual effort in routine waste-clearing tasks.',
    techStack: ['Robotics', 'Automation', 'Embedded Hardware'],
    keyFeatures: [
      'Mobile robotic platform exploring automated cleaning workflows.',
      'Practical focus on mechanical integration and basic automation.',
    ],
    myContribution:
      'Robotics prototype engineering. Detailed schematics and repository documentation pending upload.',
    links: {
      github: null,
      live: null,
    },
    verificationNote:
      'Not present in public GitHub repos; hardware specifics intentionally left uninflated until documentation is supplied.',
  },
  {
    slug: 'line-following-robot',
    title: 'Line Following Robot',
    subtitle: 'Arduino Autonomous Path-Tracking Build',
    categories: ['Robotics', 'Hardware Projects'],
    status: 'Hardware Build',
    statusTone: 'orange',
    featured: false,
    visualType: 'line-follower',
    accent: '#fb923c',
    secondaryAccent: '#00ff88',
    layoutSpan: 'lg:col-span-6',
    shortDescription:
      'Arduino-based autonomous robot built to detect and follow high-contrast track paths using closed-loop sensor feedback and differential motor control.',
    overview:
      'A classic foundational robotics build implemented with Arduino, focusing on real-time sensor reading, threshold-based decision logic, and smooth differential drive steering along curved tracks.',
    techStack: ['Arduino', 'Embedded C/C++', 'Robotics', 'Sensor Feedback'],
    keyFeatures: [
      'Autonomous path tracking using Arduino-based control logic.',
      'Differential motor steering reacting to path deviations.',
    ],
    myContribution: 'Hands-on Arduino robotics build and testing.',
    links: {
      github: null,
      live: null,
    },
    verificationNote: 'Verified Arduino robotics build; no public repository URL assigned.',
  },
  {
    slug: 'vishwakarma-hub',
    title: 'Vishwakarma Hub',
    subtitle: 'Artisan Marketplace Concept',
    categories: ['Web Development', 'Full Stack'],
    status: 'Concept / Planned',
    statusTone: 'purple',
    featured: false,
    visualType: 'vishwakarma-hub',
    accent: '#c084fc',
    secondaryAccent: '#f59e0b',
    layoutSpan: 'lg:col-span-6',
    shortDescription:
      'Digital marketplace concept designed to connect skilled independent artisans directly with customers seeking authentic handcrafted work.',
    overview:
      'Vishwakarma Hub is currently in the concept/planning stage — envisioned as a clean, trustworthy platform helping local craftspeople showcase their work, manage inquiries, and reach wider audiences directly online.',
    techStack: ['Marketplace Concept', 'Product Design', 'Planned Full Stack'],
    keyFeatures: [
      'Concept focused on direct artisan-to-customer discovery and connection.',
      'Planned showcase flows for handcrafted work and creator profiles.',
      'Clearly categorized as a concept rather than a launched product.',
    ],
    myContribution: 'Concept ideation and product direction.',
    links: {
      github: null,
      live: null,
    },
    verificationNote: 'Clearly marked as a concept / planned project — not presented as completed software.',
  },
];

export const getProjectBySlug = (slug) => projects.find((p) => p.slug === slug);
