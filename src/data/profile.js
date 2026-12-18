export const profile = {
  name: 'Ankit Vishwakarma',
  firstName: 'Ankit',
  lastName: 'Vishwakarma',
  brandMark: 'ANKIT.DEV',
  initials: 'AV',
  // Profile photo stored locally in public/images/profile.png (falls back to stylized AV avatar if missing)
  profileImage: '/images/profile.png',
  tagline: 'Building Intelligent Experiences Through Code, Technology & Innovation.',
  shortIntro:
    'B.Tech CSE (IoT & Blockchain) engineer crafting full-stack web platforms, cloud-connected IoT telemetry systems, and embedded robotics prototypes that bridge software and physical hardware.',
  availableForOpportunities: true,
  availabilityText: 'Open to Internships, Full-Time & Freelance Roles',
  location: 'Lucknow, India',
  githubUsername: 'AnkitVishwa11',
  social: {
    github: 'https://github.com/AnkitVishwa11',
    githubDashboard: 'https://github.com/repos',
    linkedin: 'https://www.linkedin.com/in/ankit-vishwakarma-a6649129a/',
    // Replace with your real email address when ready
    email: null,
    emailPlaceholder: 'your-email@example.com (placeholder — update in src/data/profile.js)',
  },
  education: [
    {
      degree: 'B.Tech in Computer Science and Engineering',
      specialization: 'Internet of Things & Blockchain (CSE-ITB)',
      institution: 'Babu Banarasi Das University',
      location: 'Lucknow, India',
      duration: 'Start Year – Expected Graduation [Update in profile.js]',
      status: 'Undergraduate',
      focusAreas: [
        'Full Stack Web Development',
        'Internet of Things & Embedded Systems',
        'Blockchain Technology',
        'Data Structures & Software Engineering',
        'AI / ML Foundations & Robotics',
      ],
    },
  ],
  interests: [
    'Full Stack Development',
    'Frontend Development',
    'Backend Development',
    'Internet of Things (IoT)',
    'AI & Machine Learning',
    'Robotics & Embedded Systems',
    'Software Engineering',
    'Blockchain Technology',
  ],
  targetOpportunities: [
    'Software Developer Roles',
    'Full Stack Developer Roles',
    'Backend / Frontend Developer Roles',
    'IoT Developer Roles',
    'AI / ML Opportunities',
    'Robotics Opportunities',
    'Internships',
    'Freelance Projects',
  ],
  resume: {
    // Real Google Drive resume links
    url:
      import.meta.env.VITE_RESUME_URL ||
      'https://drive.google.com/file/d/185SLU6gQsBpJ3CL7uCri-i1ywgX3oDHT/view?usp=sharing',
    downloadUrl:
      'https://drive.google.com/uc?export=download&id=185SLU6gQsBpJ3CL7uCri-i1ywgX3oDHT',
    fileName: 'Ankit_Vishwakarma_Resume.pdf',
    isPlaceholderMissing: false,
    summary:
      'Engineering student specializing in Computer Science (IoT & Blockchain) at Babu Banarasi Das University, Lucknow. Experienced across MERN/Flask web architectures, ESP32/Arduino hardware telemetry, AWS-connected monitoring dashboards, and competition robotics.',
  },
  about: {
    lead: 'Engineer by mindset, builder by passion — working across the boundary where scalable software meets physical hardware.',
    paragraphs: [
      'I am Ankit Vishwakarma, a B.Tech Computer Science and Engineering student specializing in Internet of Things & Blockchain at Babu Banarasi Das University, Lucknow. I enjoy building end-to-end systems that do not stay confined to a single layer — from JWT-secured backend APIs and responsive React interfaces to ESP32 sensor nodes streaming real-time telemetry to the cloud.',
      'My hands-on work spans production-style web platforms (such as a multi-role MERN Job Portal and the NEXORA internship portal), industrial IoT monitoring prototypes (SubSentry Rover for Smart India Hackathon SIH26025 and FanGuard for the Atomberg Challenge), and team-built robotics systems including our Second Prize Pick and Place Robot at UTKARSH 2025.',
      'I approach engineering by starting from the real-world problem, validating assumptions directly in hardware or code, and being transparent about what is a completed system versus an early prototype. Right now, I am focused on deepening my software architecture, backend reliability, IoT pipelines, and applied AI/ML skills while seeking internships, developer roles, and impactful collaborations.',
    ],
    pillars: [
      {
        title: 'Software Architecture',
        description:
          'Clean MVC/service patterns, role-based access control, JWT authentication, and containerized deployment workflows.',
        accent: 'accent',
      },
      {
        title: 'Hardware-to-Cloud IoT',
        description:
          'Connecting Arduino Uno and ESP32 sensor arrays (MPU6050, HC-SR04, DHT11, MQ gas) to REST APIs and live telemetry dashboards.',
        accent: 'blue',
      },
      {
        title: 'Robotics & Automation',
        description:
          'Designing sensor-driven mechanical prototypes — from competition pick-and-place arms to autonomous inspection rovers.',
        accent: 'secondary',
      },
    ],
    journey: [
      {
        phase: '01',
        label: 'Foundations',
        title: 'Programming & Core CS',
        description:
          'Built foundations in C, C++, Java, Python, SQL, and web fundamentals while studying CSE (IoT & Blockchain) at BBD University.',
      },
      {
        phase: '02',
        label: 'Hardware & Robotics',
        title: 'Sensors, Arduino & UTKARSH 2025',
        description:
          'Explored embedded electronics and robotics through hands-on builds including the Line Following Robot and the Pick and Place Robot (Second Prize, TechExpo).',
      },
      {
        phase: '03',
        label: 'Full Stack Systems',
        title: 'MERN, Flask & Modern Web Platforms',
        description:
          'Architected the multi-role Job Portal platform with JWT/Docker support, built NEXORA with React and Framer Motion, and explored Flask scheduling with Attendly.',
      },
      {
        phase: '04',
        label: 'Connected Intelligence',
        title: 'Cloud IoT Telemetry & Challenges',
        description:
          'Combined hardware and web engineering on SubSentry Rover (SIH26025 prototype) and FanGuard IoT Dashboard (Atomberg Challenge Round 2 progress).',
      },
    ],
  },
};
