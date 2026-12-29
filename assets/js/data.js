/* ==========================================================================
   SITE CONTENT: the only file you need to edit to add projects or skills.
   Order in each list = order on the page. Save, refresh, done.
   ========================================================================== */

/* --------------------------------------------------------------------------
   PROFESSIONAL PROJECTS  (big cards, "01 / Exhibition")
   To add one, copy a block { ... }, paste it where you want it, and edit.
     title    required   project name
     label    required   short category shown above the title
     org      required   company / client
     role     required   your role
     period   required   e.g. "Jan 2024 – Present"
     url      optional   text shown in the little browser bar on the image
     image    optional   path to an illustration; falls back to default.svg
     summary  required   1–2 sentences on the card
     details  optional   bullet points shown in the pop-up
     parts    optional   sub-components [{ name, text }] shown in the pop-up
     tech     optional   chips
   -------------------------------------------------------------------------- */
const professionalProjects = [
  {
    title: "CUE Gateway",
    label: "API infrastructure",
    org: "Stibo DX",
    role: "Senior Software Engineer · Scrum Master",
    period: "2025 – Present",
    url: "gateway.cue",
    image: "assets/img/projects/cue-gateway.svg",
    summary:
      "A Unified API Gateway platform. I built a Kong gateway in front of the Content Store with JWT auth, per-route rate limiting and infrastructure built from scratch.",
    details: [
      "Developed a Kong API Gateway in front of the Content Store as part of a broader Unified API Gateway platform.",
      "Implemented JWT-based authentication and authorization with fine-grained rate limiting per route.",
      "Built the complete infrastructure for hosting the gateway from scratch, together with the Cloud and DevOps teams.",
      "Designed modular, reusable gateway configurations with Kustomize overlays for isolated deployments and independent scaling per service.",
      "Working on the architecture that turns the MVP into a cost-efficient, scalable and maintainable platform on Node.js, TypeScript, Postgres, Apollo GraphQL and EKS.",
    ],
    tech: ["Kong", "Node.js", "TypeScript", "Apollo GraphQL", "PostgreSQL", "Amazon EKS", "Kustomize", "Lua"],
  },
  {
    title: "DPRES (CUE Front)",
    label: "Content delivery",
    org: "Stibo DX",
    role: "Software Engineer → Senior Software Engineer",
    period: "Jun 2021 – Present",
    url: "cue.front",
    image: "assets/img/projects/cue-front.svg",
    summary:
      "A collection of web services that serve content to media companies' client applications. I've built features across every microservice in it.",
    details: [
      "One of the key developers, contributing features to all of the microservices.",
      "Built and managed CI/CD pipelines and integration test suites, working closely with QA.",
      "Diagnosed customer-specific issues with Grafana logs and Dynatrace traces as part of a special task force.",
    ],
    parts: [
      { name: "Cook", text: "Connects the presentation layer and the backend. I built its LRU cache, environment-variable config, a “capability” to POST chunks of a big GraphQL query to multiple endpoints, and article → section link following." },
      { name: "Cleaver", text: "Fetches and processes images. I added configurable crop and resize filters, preserving originals, upscaling without quality loss and reading IPTC metadata." },
      { name: "Fridge", text: "An NGINX server that caches responses from Cook." },
      { name: "Fridge-Stocker", text: "Uses HTTP PURGE to detect created, updated or deleted content so Fridge can refresh its cache." },
    ],
    tech: ["Node.js", "TypeScript", "Python", "GraphQL", "NGINX", "Docker", "S3", "Jenkins"],
  },
  {
    title: "CEL HRM",
    label: "HR platform",
    org: "Computer Ease Limited",
    role: "Junior Programmer Analyst",
    period: "Aug 2020 – May 2021",
    url: "cel.hrm",
    image: "assets/img/projects/cel-hrm.svg",
    summary:
      "An HR platform where I built the Employee Profile, Attendance and Authentication modules across the Angular frontend and REST backend.",
    details: [
      "Developed the Employee Profile, Attendance and Authentication modules.",
      "Worked on both the frontend (Angular) and the backend (REST API).",
      "Guided junior developers building the other modules.",
    ],
    tech: ["Angular", "TypeScript", "C#", "ASP.NET Core", "MySQL"],
  },
  {
    title: "HR & Payroll Management System",
    label: "Enterprise payroll",
    org: "Computer Ease Limited",
    role: "Junior Programmer Analyst",
    period: "Aug 2019 – May 2021",
    url: "hr.payroll",
    image: "assets/img/projects/hrms.svg",
    summary:
      "Payroll, attendance, leave and self-service modules for desktop, web and mobile, used by 11+ large companies in Bangladesh.",
    details: [
      "Developed new modules and supported existing ones across several HR payroll systems.",
      "Key modules: Payroll, Attendance, Leave Management and Employee Self Service.",
      "Shipped on desktop (WinForms), web (ASP.NET, Angular) and mobile (Xamarin).",
      "Clients included Banglalink, BAT, Bikroy.com, Coats BD, EchoTex, Enroute Outsource, SKF, Navana, Square Group, Anwar Group and Wartsila.",
    ],
    tech: ["C#", "ASP.NET", "Angular", "Xamarin", "MySQL"],
  },
  {
    title: "Canteen Management System",
    label: "Meal management",
    org: "Computer Ease Limited",
    role: "Junior Programmer Analyst",
    period: "Jan 2020 – Feb 2021",
    url: "canteen.app",
    image: "assets/img/projects/canteen.svg",
    summary:
      "I built most of the core modules: expected vs. consumed meal summaries, user management, guest meal booking with approval, and reports.",
    details: [
      "Developed most of the core modules and helped co-developers with theirs.",
      "Modules: summary of expected and consumed meals, user management, guest meal booking and approval, reports.",
    ],
    tech: ["C#", "ASP.NET Web API", "Angular"],
  },
  {
    title: "POS Restaurant",
    label: "Point of sale",
    org: "Computer Ease Limited",
    role: "Developer",
    period: "Nov 2020 – Feb 2021",
    url: "pos.restaurant",
    image: "assets/img/projects/pos.svg",
    summary:
      "A restaurant point-of-sale desktop app. I developed core modules for menus, orders, payments and table reservations.",
    details: [
      "Developed core modules under the guidance of a senior developer.",
      "Modules: User, Menu, Order and Payment Management, Table Reservation and Reports.",
    ],
    tech: ["C#", "WPF", "ASP.NET Core Web API", "Entity Framework"],
  },
];

/* --------------------------------------------------------------------------
   PERSONAL PROJECTS  (numbered list with hover preview, "02 / Archive")
     title, label, summary  required
     image, period, tech, code (GitHub URL), demo (live URL)  optional
   -------------------------------------------------------------------------- */
const personalProjects = [
  {
    title: "Code Refactor Assistant",
    label: "ML · Code quality",
    image: "assets/img/projects/code-refactor.svg",
    summary:
      "Paste code, pick a classifier and see which methods smell. Trained KNN and SVM models predict smelly methods from static metrics and suggest fixes.",
    tech: ["Python", "scikit-learn", "pandas"],
    code: "https://github.com/salman-arefin74/CodeRefactorAssistant",
  },
  {
    title: "AI-Based Log Monitor",
    label: "Proof of concept",
    image: "assets/img/projects/log-monitor.svg",
    summary:
      "A proof of concept for Stibo DX that spots anomalies in microservice logs, using LLM embeddings and DBSCAN clustering.",
    tech: ["Python", "sentence-transformers", "NumPy", "pandas"],
    code: "https://github.com/salman-arefin74/ai-driven-log-monitor",
  },
  {
    title: "Food & Chill",
    label: "Food ordering",
    image: "assets/img/projects/food-chill.svg",
    summary:
      "Order food from many restaurants. Separate modules for admins, customers and restaurant owners, with cart management and menu uploads.",
    tech: ["ASP.NET", "C#", "MySQL", "HTML", "CSS"],
    code: "https://github.com/salman-arefin74/FoodAndChill",
  },
  {
    title: "Author Management",
    label: "Library tool",
    image: "assets/img/projects/author-management.svg",
    summary:
      "CRUD for a library's authors, with lazy-loaded routes, pagination and reusable components.",
    tech: ["Angular", "TypeScript", "HTML", "CSS"],
    code: "https://github.com/salman-arefin74/AuthorManagement",
  },
  {
    title: "Budget Calculator",
    label: "Personal finance",
    image: "assets/img/projects/budget.svg",
    summary:
      "Plan budgets and track savings and investments, with full CRUD and the arithmetic for savings vs. spending.",
    tech: ["Web app", "CRUD"],
    code: "https://github.com/salman-arefin74/BudgetCalculator",
  },
  {
    title: "Amar Bondhu Rashed",
    label: "2D game",
    image: "assets/img/projects/game.svg",
    summary:
      "A 2D platformer RPG set in the Liberation War of Bangladesh. Run, jump, shoot, collect coins and solve puzzles on PC and Android.",
    tech: ["Unity", "C#", "Android"],
    code: "https://github.com/salman-arefin74/AmarBondhuRashed",
  },
];

/* --------------------------------------------------------------------------
   SKILLS  ("04 / Capabilities")
     icon   optional  file name in assets/img/icons (without .svg).
                      New logos: https://simpleicons.org → download SVG → put it there.
     color  optional  brand colour; leave out for dark logos (uses text colour)
   -------------------------------------------------------------------------- */
const skills = [
  {
    category: "Languages",
    items: [
      { name: "TypeScript", icon: "typescript", color: "#3178C6" },
      { name: "JavaScript", icon: "javascript", color: "#F7DF1E" },
      { name: "Python", icon: "python", color: "#3776AB" },
      { name: "C#", color: "#953CAD" },
      { name: "PHP", icon: "php", color: "#777BB4" },
      { name: "Lua", icon: "lua", color: "#2C2D72" },
      { name: "Java", icon: "openjdk" },
      { name: "C++", icon: "cplusplus", color: "#00599C" },
      { name: "HTML", icon: "html5", color: "#E34F26" },
      { name: "CSS", icon: "css", color: "#663399" },
    ],
  },
  {
    category: "Backend & APIs",
    items: [
      { name: "Node.js", icon: "nodedotjs", color: "#5FA04E" },
      { name: "Apollo GraphQL", icon: "apollographql" },
      { name: "GraphQL", icon: "graphql", color: "#E10098" },
      { name: "REST APIs", color: "#F23E0B" },
      { name: "ASP.NET Core", icon: "dotnet", color: "#512BD4" },
      { name: ".NET", icon: "dotnet", color: "#512BD4" },
    ],
  },
  {
    category: "API gateways",
    items: [
      { name: "Kong", icon: "kong" },
      { name: "APISIX", color: "#E8433E" },
      { name: "JWT auth", icon: "jsonwebtokens" },
      { name: "Rate limiting", color: "#F23E0B" },
      { name: "NGINX", icon: "nginx", color: "#009639" },
    ],
  },
  {
    category: "Frontend & mobile",
    items: [
      { name: "Angular", icon: "angular", color: "#DD0031" },
      { name: "React", icon: "react", color: "#61DAFB" },
      { name: "Bootstrap", icon: "bootstrap", color: "#7952B3" },
      { name: "jQuery", icon: "jquery", color: "#0769AD" },
      { name: "Xamarin", color: "#3498DB" },
      { name: "WPF", color: "#512BD4" },
      { name: "Unity", icon: "unity" },
    ],
  },
  {
    category: "Data & caching",
    items: [
      { name: "PostgreSQL", icon: "postgresql", color: "#4169E1" },
      { name: "MySQL", icon: "mysql", color: "#4479A1" },
      { name: "Redis / LRU caching", icon: "redis", color: "#FF4438" },
      { name: "Amazon S3", color: "#569A31" },
    ],
  },
  {
    category: "Cloud & DevOps",
    items: [
      { name: "Docker", icon: "docker", color: "#2496ED" },
      { name: "Amazon EKS", color: "#FF9900" },
      { name: "Kubernetes / Kustomize", icon: "kubernetes", color: "#326CE5" },
      { name: "Jenkins", icon: "jenkins", color: "#D24939" },
      { name: "Linux", icon: "linux", color: "#FCC624" },
      { name: "Bash", icon: "gnubash", color: "#4EAA25" },
      { name: "Git", icon: "git", color: "#F03C2E" },
    ],
  },
  {
    category: "Observability & testing",
    items: [
      { name: "Grafana", icon: "grafana", color: "#F46800" },
      { name: "Dynatrace", icon: "dynatrace", color: "#1496FF" },
      { name: "Jest", icon: "jest", color: "#C21325" },
      { name: "Jasmine", icon: "jasmine", color: "#8A4182" },
      { name: "Gherkin", icon: "cucumber", color: "#23D96C" },
    ],
  },
  {
    category: "Ways of working",
    items: [
      { name: "Scrum Master", color: "#F23E0B" },
      { name: "Mentoring", color: "#F23E0B" },
      { name: "Jira", icon: "jira", color: "#0052CC" },
    ],
  },
  {
    category: "ML & research",
    items: [
      { name: "scikit-learn", icon: "scikitlearn", color: "#F7931E" },
      { name: "pandas", icon: "pandas" },
      { name: "NumPy", icon: "numpy", color: "#4DABCF" },
      { name: "sentence-transformers", icon: "huggingface", color: "#FFD21E" },
      { name: "Data mining", color: "#F23E0B" },
    ],
  },
];
