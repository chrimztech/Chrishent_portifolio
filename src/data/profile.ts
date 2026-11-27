// Single source of truth for all portfolio and CV content.
// Edit this file to update the site; every section and the /cv page read from here.

import projectLibrary from "@/assets/project-library.jpg";
import projectCounselling from "@/assets/project-counselling.jpg";
import projectClinic from "@/assets/project-clinic.jpg";
import projectMobile from "@/assets/project-mobile.jpg";

export const profile = {
  name: "Matakala Chrishent Mutondo",
  shortName: "Chrishent Mutondo",
  initials: "CM",
  title: "Systems Developer & ICT Project Consultant",
  focus: ["Systems Analysis", "Administration", "Databases", "E-Learning"],
  location: "Lusaka, Zambia",
  phone: "+260 976 911 338",
  phoneHref: "tel:+260976911338",
  email: "chrishentmatakala@yahoo.com",
  github: "https://github.com/chrimztech",
  githubLabel: "github.com/chrimztech",
  currentRole: "Systems Developer, UNZA CICT",
  tagline:
    "I take institutional systems from stakeholder requirements to secure, production-ready platforms — and keep them running.",
  summary: [
    "Multidisciplinary ICT professional at the University of Zambia Centre for Information and Communication Technologies (CICT) whose work spans systems analysis, full-stack web and mobile development, Linux systems administration, database management, website and Moodle administration, project coordination and ICT training.",
    "Has taken institutional systems from stakeholder requirements through workflows, data models, secure APIs, responsive interfaces, mobile applications, testing and production deployment — including the UNZA Digital Library, Counselling, Clinic Management and Student and Staff mobile systems.",
    "Also administers courses on the UNZA Moodle platform (training.unza.zm), develops the UNZA AI Capacity Building Programme for staff, designs and delivers short courses, and prepares proposals, runbooks and institutional reports.",
  ],
  availability:
    "Available for systems development, systems analysis, systems and database administration, webmaster, e-learning, ICT training and ICT project consultancy assignments.",
};

export const strengths = [
  "Delivers across the full stack and the full lifecycle: analysis, development, databases, deployment, administration and support.",
  "Bridges management, end users and developers, backed by training in educational psychology and psychosocial counselling.",
  "Runs production Linux, Nginx, PostgreSQL and HTTPS services for live university systems.",
  "Brings current TeLS experience in Moodle administration, course development and staff AI training.",
  "Produces clear documentation, proposals, runbooks and training materials.",
];

export type ServiceIcon = "analysis" | "code" | "database" | "server" | "elearning" | "projects";

export const services: { icon: ServiceIcon; title: string; desc: string }[] = [
  {
    icon: "analysis",
    title: "Systems Analysis",
    desc: "Stakeholder interviews, requirements, process mapping, gap analysis, use cases, business rules, functional specifications and acceptance criteria.",
  },
  {
    icon: "code",
    title: "Full-Stack & Mobile",
    desc: "React/TypeScript interfaces, Spring Boot REST APIs, authentication and validation, Flutter cross-platform apps and Python/YOLO AI services.",
  },
  {
    icon: "database",
    title: "Databases",
    desc: "PostgreSQL 16 and MySQL/MariaDB, schema design, Flyway migrations, roles and privileges, lock and sequence issues, backup and restore, Supabase.",
  },
  {
    icon: "server",
    title: "Systems Administration",
    desc: "Ubuntu/Linux servers and VPS hosts, systemd, Nginx reverse proxy, domains, DNS, HTTPS/SSL, Docker, monitoring and incident response.",
  },
  {
    icon: "elearning",
    title: "Web & E-Learning",
    desc: "Website updates and content publishing, Moodle course setup, enrolment, assessments, gradebook, completion tracking and certificates.",
  },
  {
    icon: "projects",
    title: "Projects & Training",
    desc: "Planning, stakeholder coordination, proposals, documentation, monitoring and reporting, course design, facilitation and user adoption.",
  },
];

export const experience = [
  {
    title: "Systems Developer (Contract)",
    org: "University of Zambia — CICT",
    period: "Oct 2025 – Present",
    location: "Lusaka",
    current: true,
    points: [
      "Consult users and stakeholders on operational challenges, roles, approvals, information needs and reporting, and translate findings into process flows, data models, business rules and functional requirements.",
      "Develop full-stack institutional systems with React/TypeScript, Java/Spring Boot and PostgreSQL, and Flutter for mobile — including authentication, validation, service-layer logic, error handling and reusable components.",
      "Develop and support the digital library, counselling, clinic and academic-management systems that improve access to services and the quality of institutional records.",
      "Built the UNZA Clinic Management System backend, including scheduled, incremental read-only synchronisation of student and staff records from UNZA HR and student information systems using paginated APIs and service-account token authentication.",
      "Administer PostgreSQL databases: create databases and roles, manage ownership and privileges, and resolve Flyway migration failures, blocking locks and sequence/identity column faults.",
      "Deploy and operate frontend, backend and database services on Ubuntu servers and cloud VPS hosts using systemd, Nginx reverse proxying, domains and subdomains and HTTPS/SSL; monitor logs, memory, storage and failed services.",
      "Test and validate releases with users through test scenarios, user acceptance support and defect resolution, and support Git-based deployments and user adoption.",
      "Author technical documentation, including a Secure Code Update Runbook, deployment guides and Swagger/OpenAPI-based API references.",
      "Support CICT strategic reporting by consolidating unit data for a three-year (2023–2026) Integrated Education Management System status review.",
    ],
  },
  {
    title: "Acting Course Administrator — TeLS (Concurrent)",
    org: "University of Zambia — CICT",
    period: "Current",
    location: "Lusaka",
    current: true,
    points: [
      "Administer Moodle-based courses and short programmes: course-page setup, enrolment, learning-resource publishing, assessments, progress monitoring and user access.",
      "Develop and publish the UNZA AI Capacity Building Programme for all staff on training.unza.zm: five module courses with sequential unit completion, reading-progress tracking and pass-threshold certificates.",
      "Coordinate schedules, facilitator and learner communication, attendance, course records and operational follow-up for effective programme delivery.",
      "Support lecturers and participants with account access, navigation, content uploads, assignments, quizzes and gradebook workflows.",
      "Process short-course certificate requests, verifying learner details and payment and preparing bulk learner import records.",
      "Contribute to programme development, including the UNZA-HEPSA online Professional Certificate partnership proposal and a proposed Professional Certificate in Digital Publishing.",
    ],
  },
  {
    title: "Software Development Intern",
    org: "University of Zambia — CICT",
    period: "Feb 2025 – Apr 2025",
    location: "Lusaka",
    current: false,
    points: [
      "Contributed to UNZA Student and Staff mobile applications using Flutter/Dart, including interface implementation, application logic, API integration, testing and maintenance.",
      "Assisted with debugging, database tasks, systems support and general ICT service delivery for university applications.",
    ],
  },
  {
    title: "Part-Time Computer Studies Teacher",
    org: "Dawa Academy",
    period: "Jan 2021 – Apr 2025",
    location: "Lusaka",
    current: false,
    points: [
      "Planned and delivered theory, practical laboratories and project-based Computer Studies lessons for examination classes.",
      "Guided learners through assignments, projects and examination preparation using clear, inclusive and learner-centred methods.",
      "Applied educational psychology principles to motivation, learner support, communication and differentiated instruction.",
    ],
  },
  {
    title: "Research Assistant",
    org: "University of Zambia",
    period: "Aug 2021 – Oct 2021",
    location: "Lusaka",
    current: false,
    points: [
      "Collected field data, administered interviews, maintained accurate research records and supported data entry and report preparation.",
      "Engaged participants professionally and followed structured research procedures and confidentiality expectations.",
    ],
  },
];

export type ProjectCategory = "Web" | "Mobile" | "AI" | "Infrastructure" | "E-Learning";

export type Project = {
  title: string;
  stack: string[];
  summary: string;
  categories: ProjectCategory[];
  image?: string;
  context: string;
};

export const projects: Project[] = [
  {
    title: "UNZA Digital Library Ecosystem",
    context: "University of Zambia",
    stack: ["React", "Spring Boot", "PostgreSQL", "Flyway", "Flutter", "Nginx"],
    summary:
      "Analysed resource publishing and access needs and built a multi-platform system for publishing, managing and accessing learning and research resources — user roles, workflows, responsive pages, REST services, database structures and mobile access. Deployed and maintained on Linux, resolving Flyway migration, table-ownership, locking and sequence issues in production.",
    categories: ["Web", "Mobile", "Infrastructure"],
    image: projectLibrary,
  },
  {
    title: "UNZA Counselling System",
    context: "University of Zambia",
    stack: ["React", "Spring Boot", "PostgreSQL", "Flutter", "HTTPS"],
    summary:
      "Modelled counselling and student-support workflows and built web, backend and mobile components with secure structured records. Deployed on Ubuntu with systemd, Nginx and SSL, and linked to research on a culturally grounded, explainable AI counselling assistant.",
    categories: ["Web", "Mobile"],
    image: projectCounselling,
  },
  {
    title: "UNZA Clinic Management Platform",
    context: "University of Zambia",
    stack: ["React", "Spring Boot", "PostgreSQL", "API integration"],
    summary:
      "Translated clinic operations into workflows, business rules and relational data, and built incremental, paginated synchronisation of the patient register with UNZA staff and student systems. Hosted alongside the counselling backend, each on its own port and database.",
    categories: ["Web"],
    image: projectClinic,
  },
  {
    title: "UNZA Student & Staff Mobile Apps",
    context: "University of Zambia",
    stack: ["Flutter", "Dart", "REST APIs"],
    summary:
      "Contributed to Android and iOS applications giving students and staff access to university digital services — interface implementation, application logic, REST integration, testing and maintenance.",
    categories: ["Mobile"],
    image: projectMobile,
  },
  {
    title: "School Management System",
    context: "Independent project",
    stack: ["React", "Spring Boot", "PostgreSQL 16", "Docker", "Ubuntu VPS", "ZynlePay"],
    summary:
      "Mapped academic and administrative processes into student, staff and operational modules and built the frontend and backend. Deployed first on Render, then on an Ubuntu 24.04 VPS behind an Nginx proxy; integrated the ZynlePay payment gateway and prepared bulk-upload templates.",
    categories: ["Web", "Infrastructure"],
  },
  {
    title: "Cattle AI Recognition & Tracking",
    context: "Independent project",
    stack: ["Python", "YOLOv8", "ONNX", "Flutter", "React", "Spring Boot"],
    summary:
      "Engineered a multi-service identification and tracking solution across AI, mobile, web, backend and database layers: dataset preparation, auto-annotation with a YOLOv8n ONNX model, a custom Tkinter review tool, GPU training and an AI service consumed by the apps.",
    categories: ["AI", "Mobile", "Web"],
  },
  {
    title: "UNZA AI Capacity Building Programme",
    context: "UNZA TeLS",
    stack: ["Moodle", "Instructional design", "Google Forms"],
    summary:
      "Built five module courses for all UNZA staff on training.unza.zm with consistent page design, sequential unit completion, progress tracking and pass-threshold certificates; set up Google Forms content review for each module.",
    categories: ["E-Learning"],
  },
  {
    title: "REHEPA Aerospace Website",
    context: "Client project",
    stack: ["React", "TypeScript", "Responsive web"],
    summary:
      "Designed and developed responsive corporate web experiences presenting aerial, geospatial and technology services with clear navigation, mobile-friendly layouts and business-focused content.",
    categories: ["Web"],
  },
  {
    title: "Infrastructure, Domain & Database Support",
    context: "University of Zambia",
    stack: ["DNS", "Nginx", "Certbot", "PostgreSQL", "SSH", "pgAdmin"],
    summary:
      "Configured domain routing, redirects and HTTPS certificates for institutional services; configured and secured PostgreSQL remote administration; diagnosed startup, port-conflict, dependency and environment issues across Java, Node and Python services.",
    categories: ["Infrastructure"],
  },
];

export const additionalProjects = [
  { title: "Environmental Monitoring & EHS Safety Suite", desc: "Structured reporting, operational dashboards and mobile field access." },
  { title: "CEMIS & Sanitation Services", desc: "Java backend services for structured data capture and workflow processing." },
  { title: "Art Canvas Zambia", desc: "Digital marketplace and learning-platform concept supporting artists, classes and commerce." },
  { title: "Frontend Database Builder & CMS prototypes", desc: "Reusable interfaces, data-driven experiences and service integration." },
  { title: "Alfresco Digitisation Bid", desc: "Bid material showcasing UNZA's Alfresco document management platform for an external records-digitisation assignment." },
  { title: "Crestview Academy API", desc: "API reference documentation produced from the Swagger/OpenAPI specification." },
  { title: "LegalHub AI", desc: "Product collateral and benefits presentation for a legal document management platform." },
  { title: "Decentralized Sanitation Systems Hub", desc: "Publication-ready documentation produced through a Pandoc/XeLaTeX pipeline." },
];

export const approach = [
  { step: "Discover & Analyse", desc: "Engage stakeholders; document current workflows, pain points, requirements, business rules and constraints." },
  { step: "Design", desc: "Model data, APIs, modules, roles, user journeys, integrations, risks and acceptance criteria." },
  { step: "Build & Test", desc: "Implement frontend, backend, database and mobile components; test scenarios, forms and devices; support UAT." },
  { step: "Deploy & Operate", desc: "Configure hosting, domains and HTTPS; release safely; monitor services; diagnose and restore incidents." },
  { step: "Train & Improve", desc: "Document the system, train users, gather feedback, resolve issues and recommend enhancements." },
];

export const toolkit: { label: string; items: string[] }[] = [
  { label: "Analysis & Design", items: ["Requirements gathering", "Workshops", "Process mapping", "Use cases", "Data modelling", "API design", "Prototypes", "Acceptance criteria"] },
  { label: "Languages", items: ["Java", "TypeScript", "JavaScript", "Dart", "Python", "PHP", "SQL", "HTML5", "CSS3", "Bash", "Golang"] },
  { label: "Web & Backend", items: ["React", "Spring Boot", "Laravel", "REST APIs", "Authentication", "Service integration", "Responsive UI"] },
  { label: "Mobile", items: ["Flutter", "Dart", "Android", "iOS"] },
  { label: "Databases", items: ["PostgreSQL 16", "MySQL / MariaDB", "Supabase", "Flyway", "pgAdmin", "psql", "Roles & privileges", "Backup & restore"] },
  { label: "Data, AI & Analytics", items: ["Python data handling", "SPSS", "Advanced Excel", "YOLOv8 / ONNX", "GPU fine-tuning", "AI service integration"] },
  { label: "Operating Systems", items: ["Ubuntu / Linux", "systemd", "Process & log checks", "Permissions", "Packages", "Windows support"] },
  { label: "Web Infrastructure", items: ["Nginx", "Reverse proxy", "Domains", "DNS", "Certbot", "HTTPS / SSL", "Redirects", "Endpoint testing"] },
  { label: "Network & Access", items: ["SSH", "TCP port testing", "LAN / WAN", "HTTP checks", "Firewalls", "Remote administration"] },
  { label: "Deployment", items: ["Git", "GitHub", "Docker", "Render", "Ubuntu VPS", "Maven", "npm"] },
  { label: "Learning Systems", items: ["Moodle LMS", "Course setup", "Enrolment", "Assessments", "Gradebook", "Completion tracking", "Certificates"] },
  { label: "Project & Docs", items: ["Workplans", "Proposals", "Reports", "Google Workspace", "Apps Script", "Swagger / OpenAPI", "Pandoc / XeLaTeX", "Runbooks"] },
];

export const training = [
  { title: "Python Programming", format: "UNZA short course · 2 weeks · 40 contact hours", desc: "Beginner-to-intermediate course with daily lesson packs and a capstone project." },
  { title: "Introduction to Python for GIS", format: "1 week · Beginner", desc: "Python fundamentals for working with geospatial data." },
  { title: "Advanced Excel", format: "4-day training · Modules 2–4", desc: "Facilitated for Taxpayer Services and Education officers, with step-by-step manuals for newer Excel versions and Excel 2016." },
  { title: "Data Management & Analysis with SPSS", format: "5 days", desc: "Practice dataset, step-by-step guides and a Google Forms assessment." },
  { title: "Research Methodology", format: "2 weeks · 10 sessions", desc: "Short course with daily presentation decks." },
  { title: "Content Management Systems", format: "Beginner", desc: "WordPress, Joomla and Drupal with guided tasks." },
  { title: "AI Capacity Building Programme", format: "5 modules · All UNZA staff", desc: "AI foundations, responsible use, productivity, teaching and research, and university operations." },
];

export const education = [
  { year: "2026", qualification: "Bachelor of Computer Applications (BCA)", institution: "Indira Gandhi National Open University", status: "Programme completed; provisional award documentation available" },
  { year: "2021", qualification: "Bachelor of Education — Educational Psychology", institution: "University of Zambia", status: "Awarded" },
  { year: "2020", qualification: "Certificate in Psychosocial Counselling Skills", institution: "University of Zambia", status: "Awarded" },
  { year: "2019", qualification: "Certificate in Computer Basics", institution: "University of Zambia", status: "Awarded" },
  { year: "2014", qualification: "Grade 12 Certificate", institution: "Solwezi Technical Secondary School", status: "Awarded" },
];

// Referee contact details are intentionally not published on the public site.
export const references = [
  { name: "Mr Danny Leza", role: "Director, CICT", org: "University of Zambia" },
  { name: "Mr Kamutumba M. Lubama", role: "Council Office", org: "University of Zambia" },
  { name: "Dr Philip Nkunika", role: "School of Biological Sciences", org: "University of Zambia" },
  { name: "Mr Wilson Chiwoya", role: "Ministry of Education", org: "Government of Zambia" },
];

export const stats = [
  { value: `${projects.length + additionalProjects.length}`, label: "Systems & digital projects" },
  { value: "4", label: "UNZA institutional systems" },
  { value: `${training.length}`, label: "Courses designed & delivered" },
  { value: "2", label: "Degrees — Computing & Education" },
];
