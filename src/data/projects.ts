import type { Project, ProjectImage } from "@/types";

/**
 * PROJECT PORTFOLIO DATA
 * ----------------------------------------------------------------------------
 * - `status` is the single source of truth for each badge. Edit it here only.
 * - Strings beginning with "TODO:" render as "Coming soon" in the UI.
 * - Images are local only. Drop files into public/images/projects/<folder>/
 *   using the filenames below. Missing files automatically render as clearly
 *   labelled placeholders, never fake UI.
 *
 * Standard filenames per project folder:
 *   cover.png                 → card + detail hero
 *   dashboard-overview.png    → dashboard screenshot
 *   key-feature.png           → key functionality screenshot
 *   interface-1.png, ...      → extra interface screenshots (add more entries as needed)
 */

const base = "/images/projects";

function cover(folder: string) {
  return `${base}/${folder}/cover.png`;
}

/** Standard screenshot slots. Add or remove entries per project as real files arrive. */
function screenshots(folder: string, title: string): ProjectImage[] {
  return [
    {
      src: `${base}/${folder}/dashboard-overview.png`,
      alt: `${title}: dashboard overview`,
      caption: "Dashboard overview",
      type: "dashboard",
    },
    {
      src: `${base}/${folder}/key-feature.png`,
      alt: `${title}: key functionality`,
      caption: "Key functionality",
      type: "feature",
    },
    {
      src: `${base}/${folder}/interface-1.png`,
      alt: `${title}: additional interface`,
      caption: "Interface",
      type: "interface",
    },
  ];
}

const TODO_PROBLEM = "TODO: describe the problem this project solves.";
const TODO_ROLE = "TODO: describe my role and contributions.";

export const projects: Project[] = [
  {
    slug: "unilak-project-supervision",
    title: "UNILAK Project Supervision and Monitoring System",
    category: ["Information Systems", "Academic"],
    // TODO: confirm status
    status: "academic",
    summary:
      "A web-based academic information management platform that streamlines, coordinates and monitors student project supervision at the University of Lay Adventists of Kigali (UNILAK).",
    overview: [
      "The UNILAK Project Supervision and Monitoring System (PSMS) is a web-based academic information management platform designed to streamline, coordinate and monitor the student project supervision process at the University of Lay Adventists of Kigali (UNILAK).",
      "The system provides a centralized environment for managing academic project activities, including project proposal submissions, supervisor assignments, milestone tracking, document submissions, feedback, supervision attendance and project progress monitoring.",
      "It incorporates role-based access for students, supervisors, Heads of Departments (HODs), Deans and system administrators, ensuring that each user can perform responsibilities according to their assigned permissions.",
      "The platform also provides departmental and faculty-level monitoring capabilities, enabling academic management to evaluate supervision activities, monitor student progress, identify delays and generate reports to support informed academic decision-making.",
      "The overall goal is to improve accountability, transparency, communication and efficiency throughout the academic project supervision lifecycle.",
    ],
    problem: `The management of academic project supervision can become challenging when student submissions, supervisor assignments, progress tracking and feedback are handled through disconnected or manual processes.

Without a centralized monitoring platform, it becomes difficult to maintain consistent communication between students and supervisors, track project milestones, monitor supervision attendance, identify delayed projects and evaluate supervisor workloads.

Additionally, Heads of Departments and faculty management may lack timely access to consolidated information about student progress and supervision performance, making it difficult to identify challenges and take appropriate academic action.

The UNILAK Project Supervision and Monitoring System addresses these challenges by providing a centralized digital platform that streamlines supervision workflows, improves communication, tracks academic progress and supports departmental and faculty-level monitoring and reporting.`,
    objectivesIntro:
      "The main objective of the project is to develop a centralized web-based system that improves the management, coordination and monitoring of student academic project supervision at UNILAK. Specific objectives include:",
    objectives: [
      "To digitize student project proposal submissions and approval workflows.",
      "To facilitate supervisor assignment and student-supervisor communication.",
      "To provide structured project milestone tracking and document submission management.",
      "To enable supervisors to review student work, provide feedback and monitor academic progress.",
      "To implement supervision attendance tracking and reporting.",
      "To enable Heads of Departments to monitor departmental supervision activities and supervisor performance.",
      "To provide faculty-level monitoring and reporting capabilities for Deans.",
      "To implement role-based access control to ensure secure and authorized access to academic information.",
      "To generate reports that support academic decision-making and improve accountability.",
    ],
    features: [
      "Student workspace: submit proposals, upload milestones and documents, and receive supervisor feedback",
      "Supervisor dashboard: assigned students, pending reviews, at-risk projects and milestones due this week",
      "Proposal review and approval, chapter review and messaging with assigned students",
      "Supervision attendance tracking",
      "Head of Department monitoring of departmental supervision activity and supervisor performance",
      "Dean faculty dashboard: department performance and supervision status charts, alerts and printable faculty reports",
      "Administrator tools: assign supervisors, track workload and manage the whole system",
      "Role-based access control for students, supervisors, HODs, Deans and administrators",
    ],
    technologies: ["PHP", "MySQL", "MariaDB", "HTML", "CSS", "JavaScript", "Bootstrap"],
    role: "I was responsible for the analysis, design and development of the UNILAK Project Supervision and Monitoring System, contributing to both the backend and frontend implementation. My key contributions included:",
    contributions: [
      { title: "System Analysis & Requirements Engineering", text: "Identified academic supervision challenges and translated institutional requirements into functional system specifications and workflows." },
      { title: "System Architecture & Database Design", text: "Designed the system structure, database relationships and data management processes to support students, supervisors, administrators and academic management." },
      { title: "Backend Development", text: "Developed server-side functionality using PHP, implementing business logic, data processing, authentication and academic supervision workflows." },
      { title: "Frontend Development", text: "Built responsive user interfaces using HTML, CSS, JavaScript and Bootstrap to provide accessible and user-friendly dashboards." },
      { title: "Database Management", text: "Designed and implemented relational database structures using MySQL/MariaDB to manage user accounts, departments, supervisor assignments, project submissions, milestones and supervision records." },
      { title: "Role-Based Access Control", text: "Implemented permission-based access to ensure users can access system functionality according to their assigned roles and responsibilities." },
      { title: "Academic Workflow Development", text: "Implemented project proposal management, supervisor assignments, document submissions, milestone tracking, submission reviews and feedback workflows." },
      { title: "Monitoring & Reporting", text: "Developed monitoring capabilities that enable supervisors and Heads of Departments to track student progress, supervision activities and academic performance." },
      { title: "Testing & Debugging", text: "Conducted functional testing, identified system errors and improved application reliability and usability." },
      { title: "Continuous Improvement", text: "Worked on enhancing the system's monitoring, reporting and faculty-level oversight capabilities to support academic management and institutional accountability." },
    ],
    coverImage: cover("project-supervision"),
    images: [
      {
        src: "/images/projects/project-supervision/dashboard-overview.png",
        alt: "UNILAK PSMS supervisor dashboard showing assigned students, pending reviews, at-risk projects, upcoming milestones and quick actions",
        caption: "Supervisor dashboard",
        type: "dashboard",
      },
      {
        src: "/images/projects/project-supervision/faculty-monitoring.png",
        alt: "UNILAK PSMS Dean faculty dashboard with supervision figures, department performance chart and supervision status chart",
        caption: "Faculty supervision monitoring (Dean view)",
        type: "feature",
      },
    ],
    repoUrl: "https://github.com/Iblaise78/UNILAK-Project-Supervision",
    featured: true,
  },
  {
    slug: "secure-healthcare-management",
    title: "Secure Healthcare Management System",
    category: ["Information Systems", "Security"],
    // TODO: confirm status
    status: "in-progress",
    summary:
      "A security-focused web system for managing healthcare records and operations.",
    problem: TODO_PROBLEM,
    objectives: ["TODO: list project objectives."],
    features: [
      "Role-based dashboards: separate doctor and cashier workspaces, each showing only what that role needs",
      "Doctor dashboard: patient overview, new patient records, patient list, appointments and laboratory test orders",
      "Cashier dashboard: payments, billing records and invoices, with daily transaction and collection totals",
      "Patient ID search that decrypts only the requested record",
      "Role-based access control (RBAC) with a permissions summary for each user",
      "Audit logs of system activity, including records accessed each day",
      "AES-256 encryption of sensitive data",
      "Two-factor authentication (2FA)",
      "Initial administrator account setup",
      "In-app hospital assistant with onboarding, departments, guidance and help quick replies, and a local guidance mode when its backend is offline",
      "TODO: list remaining key features.",
    ],
    technologies: ["PHP", "MySQL", "HTML", "CSS", "JavaScript", "Bootstrap"],
    role: TODO_ROLE,
    coverImage: cover("healthcare-management"),
    images: [
      {
        src: "/images/projects/healthcare-management/doctor-dashboard.png",
        alt: "Secure Healthcare doctor dashboard with patient overview, quick actions and the hospital assistant chat panel",
        caption: "Doctor dashboard",
        type: "dashboard",
      },
      {
        src: "/images/projects/healthcare-management/cashier-dashboard.png",
        alt: "Secure Healthcare cashier dashboard with daily transactions, collections, payment and billing actions",
        caption: "Cashier dashboard: payments, billing and decrypt-on-request patient search",
        type: "feature",
      },
    ],
    featured: true,
  },
  {
    slug: "secure-document-management",
    title: "Secure File Transfer: Secure Document Management System",
    category: ["Information Systems", "Security"],
    status: "completed",
    summary:
      "A self-hosted Python app for sending files between registered users with end-to-end hybrid encryption (AES-256-GCM and RSA-2048) and SHA-256 integrity checks.",
    overview: [
      "Secure File Transfer is a Python app that lets registered users send files to each other with end-to-end encryption. Each file is encrypted for its recipient before it is stored, so the server only ever holds encrypted data. Only the recipient can decrypt it, using their own private key.",
      "You can use it from a browser or from a command-line client that talks to a socket server. It runs on a local network, with XAMPP MariaDB as the database.",
    ],
    problem:
      "People often share sensitive files over email, USB drives or shared folders. These usually store files as plain readable data and give no proof that a file arrived unchanged. If the server or storage is compromised, an attacker can read the files, and nothing records who sent what to whom. The goal was a simple, self-hosted way to exchange files that protects them in storage and in transit, checks that they arrive intact, and controls who can access them.",
    objectives: [
      "Encrypt every file so that only the intended recipient can decrypt it.",
      "Combine fast symmetric encryption for file contents with asymmetric encryption for key exchange (hybrid encryption).",
      "Check file integrity after decryption so tampering or corruption is caught.",
      "Store user passwords securely and protect accounts against brute-force login attempts.",
      "Offer both an easy browser interface and a command-line client.",
      "Keep a record of users, keys, transfers and activity in a relational database.",
      "Make it work across several computers on the same network with minimal setup.",
    ],
    features: [
      "Hybrid encryption: file contents are encrypted with AES-256-GCM. A new key is generated for each file, then encrypted with the recipient's RSA-2048 public key (OAEP with SHA-256).",
      "Integrity check: a SHA-256 hash is recorded for every file and compared after decryption. AES-GCM also detects tampering on its own.",
      "Per-user key pairs: each user gets an RSA key pair at registration. The private key is protected with that user's password, and command-line users keep theirs on their own machine instead of downloading it from the server.",
      "Transfer passwords: the sender sets a password for each file, which the recipient must enter before downloading. This adds a second check on top of logging in.",
      "Secure login: passwords are hashed with bcrypt, failed logins are recorded, and repeated failures cause a temporary lockout.",
      "Web security protections: forms are protected against cross-site request forgery (CSRF), sessions expire, cookies use the HttpOnly and Secure settings, and HTTPS is optional.",
      "Two ways to use it: a browser dashboard to register, log in, send, view the inbox and download, plus a command-line client for the socket server, which can use TLS.",
      "Database: XAMPP MariaDB stores users, keys, transfers, file details, transfer logs and failed login attempts. Older database layouts are upgraded automatically.",
      "Easy to run: a launcher script and a desktop shortcut start the app and open the browser. It also works across computers on the same network.",
    ],
    technologies: ["Python", "WSGI", "Jinja2", "MariaDB (XAMPP)", "AES-256-GCM", "RSA-2048", "SHA-256", "bcrypt", "TLS sockets"],
    role: "I designed and built Secure File Transfer, from the system architecture and encryption layer to the database, the browser app and the command-line client. My main contributions included:",
    contributions: [
      { title: "Designed the overall system: the browser app, the socket server and client, and the shared core code they both use." },
      { title: "Built the encryption layer: the AES-GCM and RSA-OAEP hybrid scheme, key generation, password-protected private keys, and the SHA-256 integrity check." },
      { title: "Designed the database schema and data-access layer, including automatic upgrades from older schemas, failed-login tracking and rate limiting." },
      { title: "Built the browser app from scratch on Python's standard web interface (WSGI) with Jinja2 templates, including sessions, CSRF protection, secure cookies and HTTPS support." },
      { title: "Implemented the socket messaging protocol, with length-prefixed messages, a server that handles several clients at once, and optional TLS." },
      { title: "Added the transfer-password feature and the logic that keeps command-line private keys on the user's machine." },
      { title: "Wrote the launcher scripts, the desktop shortcut and the README with setup and network instructions." },
    ],
    coverImage: cover("document-management"),
    images: [
      { src: "/images/projects/document-management/dashboard-overview.png", alt: "Secure File Transfer: dashboard with the send-secure-file form, inbox and sent transfers", caption: "Dashboard: send, inbox and sent transfers", type: "dashboard" },
      { src: "/images/projects/document-management/file-sent.png", alt: "Secure File Transfer: dashboard after an encrypted file was sent, showing the transfer in Sent Transfers", caption: "Encrypted file sent and stored", type: "feature" },
      { src: "/images/projects/document-management/recipient-inbox.png", alt: "Secure File Transfer: recipient inbox listing an incoming encrypted file with password and download actions", caption: "Recipient inbox", type: "feature" },
      { src: "/images/projects/document-management/transfer-password-revealed.png", alt: "Secure File Transfer: recipient inbox after the transfer password was revealed with the account password", caption: "Transfer password revealed after account check", type: "interface" },
      { src: "/images/projects/document-management/login.png", alt: "Secure File Transfer: login screen", caption: "Login", type: "interface" },
    ],
  },
  {
    slug: "ecommerce-fashion-marketplace",
    title: "ElectroBuild Market: E-Commerce Marketplace",
    category: ["E-Commerce", "Full-Stack"],
    status: "completed",
    summary:
      "A Flask-based e-commerce platform for selling electronic devices and website-building services, with separate buyer, seller and administrator roles.",
    overview: [
      "ElectroBuild Market is a Flask-based e-commerce platform for selling electronic devices and website-building services. It provides a shared platform where buyers can browse products, sellers can manage products and orders, and administrators can control users, products, and the overall system.",
      "The system uses Flask for the backend, MySQL for data storage, Bootstrap and custom CSS for the interface, and Google OAuth for optional social authentication.",
    ],
    problem: `Many small electronic-device and digital-service businesses lack a centralized online platform for managing products, sellers, buyers, orders, and user accounts. Traditional selling methods can make it difficult to display products, manage inventory, process customer orders, and provide secure user access.

This project addresses these challenges by developing a role-based e-commerce system that allows users to register securely, browse products, manage shopping carts, place orders, and access features according to their roles. It also provides administrators and sellers with tools for managing products, users, and business operations.`,
    objectivesIntro: "The main objectives of the project are to:",
    objectives: [
      "Develop a functional online marketplace for electronic products and website-building services.",
      "Allow buyers to browse products, add items to a cart, and place orders.",
      "Allow sellers to create and manage their products.",
      "Provide administrators with control over users, products, and platform activities.",
      "Implement secure registration and login functionality.",
      "Support Google authentication through OAuth.",
      "Store user, product, and order information in a MySQL database.",
      "Provide role-based dashboards for administrators, sellers, and buyers.",
      "Improve the shopping experience through a responsive and user-friendly interface.",
      "Protect user accounts using password hashing, verification codes, and password-expiration controls.",
    ],
    features: [
      "User registration and login",
      "Admin, seller, and buyer roles",
      "Google OAuth sign-in",
      "Secure password hashing",
      "Email or OTP verification",
      "Password reset functionality",
      "Password expiration and update flow",
      "Buyer, seller, and administrator dashboards",
      "Seller earnings tracking with an automatic 10% platform commission on each successful order",
      "Product creation and management",
      "Product image uploads",
      "Product categories and search/browsing",
      "Shopping cart functionality",
      "Order placement and order management",
      "User profile management",
      "MySQL database integration",
      "Responsive Bootstrap interface",
      "Light and dark theme support",
      "Support and contact section",
      "Access control for protected pages",
    ],
    technologies: ["Python", "Flask", "MySQL", "Bootstrap", "HTML", "CSS", "Google OAuth"],
    role: "My role in this project was to participate in the analysis, design, development, and testing of the ElectroBuild Market e-commerce system. My main contributions included:",
    contributions: [
      { title: "Analyzing the requirements of buyers, sellers, and administrators." },
      { title: "Designing the structure of the e-commerce platform." },
      { title: "Developing the Flask backend and application routes." },
      { title: "Creating the MySQL database structure for users, products, and orders." },
      { title: "Implementing user registration and login functionality." },
      { title: "Adding role-based access for administrators, sellers, and buyers." },
      { title: "Implementing Google OAuth authentication." },
      { title: "Developing product management and image-upload functionality." },
      { title: "Creating shopping cart and order-processing features." },
      { title: "Designing responsive pages using Bootstrap, HTML, and CSS." },
      { title: "Adding form validation and account-security features." },
      { title: "Testing the application and fixing errors such as authentication and redirect problems." },
      { title: "Preparing the project documentation and setup instructions." },
    ],
    coverImage: cover("ecommerce-marketplace"),
    images: [
      { src: "/images/projects/ecommerce-marketplace/seller-dashboard.png", alt: "ElectroBuild Market seller dashboard with products, items sold, gross sales, earnings, listings and recent sales", caption: "Seller dashboard", type: "dashboard" },
      { src: "/images/projects/ecommerce-marketplace/product-catalog.png", alt: "ElectroBuild Market: product catalog with category filters, search and phone listings", caption: "Product catalog with category filters and search", type: "feature" },
      { src: "/images/projects/ecommerce-marketplace/home-features.png", alt: "ElectroBuild Market: home page section describing electronic devices, accessories and secure shopping", caption: "Home page: what users can do", type: "interface" },
      { src: "/images/projects/ecommerce-marketplace/category-laptops.png", alt: "ElectroBuild Market: Laptops category with prices, stock and Add to Cart buttons", caption: "Laptops category", type: "interface" },
      { src: "/images/projects/ecommerce-marketplace/category-machines.png", alt: "ElectroBuild Market: Machines category listings from a seller", caption: "Machines category", type: "interface" },
      { src: "/images/projects/ecommerce-marketplace/category-watches.png", alt: "ElectroBuild Market: Watches category listings", caption: "Watches category", type: "interface" },
      { src: "/images/projects/ecommerce-marketplace/category-headphones.png", alt: "ElectroBuild Market: Headphones category listings", caption: "Headphones category", type: "interface" },
      { src: "/images/projects/ecommerce-marketplace/category-accessories.png", alt: "ElectroBuild Market: Accessories category listings", caption: "Accessories category", type: "interface" },
    ],
    featured: true,
  },
  {
    slug: "snmp-network-monitoring",
    title: "SNMP Network Monitoring Dashboard",
    category: ["Networking", "Information Systems"],
    // TODO: confirm status
    status: "in-progress",
    summary:
      "A dashboard for monitoring network devices over SNMP, developed and tested against a GNS3 network lab.",
    problem: TODO_PROBLEM,
    objectives: ["TODO: list project objectives."],
    features: [
      "Device data collection over SNMP",
      "Network topology simulated in GNS3 for testing",
      "TODO: list remaining key features.",
    ],
    technologies: ["Python", "PHP", "MySQL", "SNMP", "GNS3"],
    role: TODO_ROLE,
    coverImage: cover("snmp-monitoring"),
    images: screenshots("snmp-monitoring", "SNMP Network Monitoring Dashboard"),
    featured: true,
  },
  {
    slug: "stadix-ticketing",
    title: "Stadix Ticketing System",
    category: ["Information Systems", "Full-Stack"],
    // TODO: confirm status
    status: "in-progress",
    summary: "A ticketing system that issues tickets with QR codes and generates PDF tickets.",
    problem: TODO_PROBLEM,
    objectives: ["TODO: list project objectives."],
    features: [
      "Venue browsing with live event counts, capacity and seating information",
      "Venue search by stadium name, city or district, with list and map views",
      "QR code smart entry: tickets are scanned at the gate",
      "Digital ticket wallet for signed-in fans",
      "Separate admin and agent accounts",
      "PDF ticket generation",
      "TODO: list remaining key features.",
    ],
    technologies: ["PHP", "MySQL", "QR Code", "PDF Generation"],
    role: TODO_ROLE,
    coverImage: cover("stadix-ticketing"),
    images: [
      {
        src: "/images/projects/stadix-ticketing/dashboard-overview.png",
        alt: "Stadix Ticketing System: signed-in home with venue search and featured arenas",
        caption: "Fan home: venue search and featured arenas",
        type: "dashboard",
      },
      {
        src: "/images/projects/stadix-ticketing/venue-listings.png",
        alt: "Stadix Ticketing System: venue cards showing location, capacity, event count and a Get Tickets button",
        caption: "Venue listings with capacity and live events",
        type: "feature",
      },
      {
        src: "/images/projects/stadix-ticketing/sign-in.png",
        alt: "Stadix Ticketing System: sign-in screen",
        caption: "Sign-in screen",
        type: "interface",
      },
      {
        src: "/images/projects/stadix-ticketing/venue-listings-footer.png",
        alt: "Stadix Ticketing System: more venue listings, sign-up banner and site footer",
        caption: "Venue listings, sign-up banner and footer",
        type: "interface",
      },
    ],
    featured: true,
  },
  {
    slug: "repository-management",
    title: "Repository Management System",
    category: ["Information Systems"],
    // TODO: confirm status
    status: "in-progress",
    summary: "A PHP and MySQL system for managing a repository of records and resources.",
    problem: TODO_PROBLEM,
    objectives: ["TODO: list project objectives."],
    features: ["TODO: list key features."],
    technologies: ["PHP", "MySQL"],
    role: TODO_ROLE,
    coverImage: cover("repository-management"),
    images: screenshots("repository-management", "Repository Management System"),
  },
  {
    slug: "zoo-management",
    title: "Zoo Management System",
    category: ["Information Systems"],
    // TODO: confirm status
    status: "in-progress",
    summary: "An information system for managing zoo operations and records.",
    problem: TODO_PROBLEM,
    objectives: ["TODO: list project objectives."],
    features: ["TODO: list key features."],
    // TODO: technologies
    technologies: [],
    role: TODO_ROLE,
    coverImage: cover("zoo-management"),
    images: screenshots("zoo-management", "Zoo Management System"),
  },
  {
    slug: "hci-ecommerce",
    title: "HCI E-Commerce Application",
    category: ["E-Commerce", "Academic"],
    // TODO: confirm status
    status: "academic",
    summary:
      "An e-commerce application designed around Human-Computer Interaction principles, built with Flask.",
    problem: TODO_PROBLEM,
    objectives: ["TODO: list project objectives."],
    features: ["TODO: list key features."],
    technologies: ["Python", "Flask", "HTML", "CSS", "JavaScript"],
    role: TODO_ROLE,
    coverImage: cover("hci-ecommerce"),
    images: screenshots("hci-ecommerce", "HCI E-Commerce Application"),
  },
  {
    slug: "womens-fashion-marketplace",
    title: "Women's Fashion Multi-Vendor Marketplace",
    category: ["E-Commerce"],
    // TODO: confirm status
    status: "in-progress",
    summary: "A multi-vendor marketplace for women's fashion, where several sellers list products on one storefront.",
    problem: TODO_PROBLEM,
    objectives: ["TODO: list project objectives."],
    features: ["TODO: list key features."],
    technologies: ["HTML", "CSS", "Bootstrap", "JavaScript", "PHP"],
    role: TODO_ROLE,
    coverImage: cover("fashion-marketplace"),
    images: screenshots("fashion-marketplace", "Women's Fashion Multi-Vendor Marketplace"),
  },
  {
    slug: "smart-waste-management",
    title: "Smart Waste Management System",
    category: ["Emerging Technology", "Academic"],
    status: "academic",
    summary: "An academic project exploring emerging technologies for smarter waste management.",
    problem: TODO_PROBLEM,
    objectives: ["TODO: list project objectives."],
    features: ["TODO: list key features."],
    // TODO: technologies
    technologies: [],
    role: TODO_ROLE,
    coverImage: cover("smart-waste-management"),
    images: screenshots("smart-waste-management", "Smart Waste Management System"),
  },
  {
    slug: "pizza-delivery",
    title: "Pizza Delivery Full-Stack Application",
    category: ["Full-Stack", "E-Commerce"],
    // TODO: confirm status (a live deployment exists at pizzaflow-client.vercel.app)
    status: "in-progress",
    summary: "A full-stack pizza ordering and delivery application with a React frontend and MongoDB Atlas.",
    problem: TODO_PROBLEM,
    objectives: ["TODO: list project objectives."],
    features: [
      "Featured menu of house pizzas",
      "Step-by-step pizza builder (base, sauce, cheese and vegetables)",
      "Shopping cart and customer login",
      "Order tracking",
      "Kitchen view for managing incoming orders",
      "TODO: list remaining key features.",
    ],
    // TODO: add backend technologies as implemented
    technologies: ["React", "MongoDB Atlas", "JavaScript"],
    role: TODO_ROLE,
    coverImage: cover("pizza-delivery"),
    images: screenshots("pizza-delivery", "Pizza Delivery Full-Stack Application"),
    repoUrl: "https://github.com/Iblaise78/pizzaflow",
    liveUrl: "https://pizzaflow-client.vercel.app",
    featured: true,
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getProjectCategories(list: Project[] = projects): string[] {
  return Array.from(new Set(list.flatMap((p) => p.category))).sort();
}

export const statusLabels: Record<Project["status"], string> = {
  completed: "Completed",
  "in-progress": "In progress",
  prototype: "Prototype",
  academic: "Academic",
  planned: "Planned",
};
