import sliit from "../assets/company/sliit.webp";
import school from "../assets/company/school.webp";
import tecciance from "../assets/company/tecciance.webp";
import acentura from "../assets/company/acentura.webp";
import logo99x from "../assets/company/99x.webp";
import addovation from "../assets/company/addovation.webp";
import digiratina from "../assets/company/digiratina.webp";
import soniclabs from "../assets/company/soniclabs.webp";

import masTransportation from "../assets/projects/mas-transportation.webp";
import SeConsultantsImage1 from "../assets/projects/sec1.webp";
import SeConsultantsImage2 from "../assets/projects/sec2.webp";
import SeConsultantsImage3 from "../assets/projects/sec3.webp";
import SeConsultantsImage4 from "../assets/projects/sec4.webp";
import SeConsultantsImage5 from "../assets/projects/sec5.webp";

import trainManagementImage1 from "../assets/projects/train1.webp";
import trainManagementImage2 from "../assets/projects/train2.webp";
import trainManagementImage3 from "../assets/projects/train3.webp";
import trainManagementImage4 from "../assets/projects/train4.webp";
import trainManagementImage5 from "../assets/projects/train5.webp";
import niroggiImage from "../assets/projects/niroggi.webp";
import faceRecognizerImage from "../assets/projects/faceRecognizer.webp";
import ReactCourseProject1Img1 from "../assets/projects/ReactCoursePR1IMG1.webp";
import ReactCourseProject1Img2 from "../assets/projects/ReactCoursePR1IMG2.webp";

import ReactCourseProject2Img1 from "../assets/projects/ReactCourseProject2Img1.webp";
import ReactCourseProject2Img2 from "../assets/projects/ReactCourseProject2Img2.webp";
import ReactCourseProject2Img3 from "../assets/projects/ReactCourseProject2Img3.webp";
import ReactCourseProject2Img4 from "../assets/projects/ReactCourseProject2Img4.webp";
import ReactCourseProject6Img1 from "../assets/projects/ReactCoursePR6IMG1.webp";
import ReactCourseProject6Img2 from "../assets/projects/ReactCoursePR6IMG2.webp";
import capexImage1 from "../assets/projects/capex.webp";
import capexImage2 from "../assets/projects/capex2.webp";
import capexImage3 from "../assets/projects/capex3.webp";
import capexImage4 from "../assets/projects/capex4.webp";
import capexImage5 from "../assets/projects/capex5.webp";
import bbPortal1 from "../assets/projects/bbPortal1.webp";
import bbPortal2 from "../assets/projects/bbPortal2.webp";
import bbPortal3 from "../assets/projects/bbPortal3.webp";
import bbPortal4 from "../assets/projects/bbPortal4.webp";
import bbPortal5 from "../assets/projects/bbPortal5.webp";
import cc51 from "../assets/projects/cc51.webp";
import cc52 from "../assets/projects/cc52.webp";

const education = [
  {
    degree:
      "BSc (Hons) in Information Technology Specialising in Software Engineering",
    institution: "Sri Lanka Institute of Information Technology, Malabe",
    date: "2020 - 2024",
    icon: sliit,
    points: ["Graduated with honors.", "Specialized in Software Engineering."],
  },
  {
    degree: "G.C.E. Advanced Level",
    institution: "Dudley Senanayake Central College, Tholangamuwa",
    date: "2011 - 2018",
    icon: school,
    points: ["Selected for Computer Science at the University of Jaffna"],
  },
];

const experiences = [
  {
    title: "Senior Software Engineer",
    company_name: "99x",
    icon: logo99x,
    iconBg: "#FFFFFF",
    date: "April 2026 – Present",
    points: [
      "Contributed to AreaSim, a workplace analytics platform with AI-powered features supporting office utilisation analysis and space planning.",
      "Worked on project and space management, including buildings, floors, rooms, zones and occupancy tracking.",
      "Contributed to bilingual employee surveys and before-and-after workplace analytics.",
      "Supported interactive floor-plan visualisation and room planning.",
      "Worked on automated Word reports with charts, utilisation statistics and survey findings.",
      "Contributed to role-based access, account management and Stripe subscriptions.",
    ],
  },
  {
    title: "Software Engineer",
    company_name: "Addovation",
    icon: addovation,
    iconBg: "#383E56",
    date: "July 2025 – April 2026",
    points: [
      "Contributed to wrapping the IFS Document Management System and building Microsoft Office add-ins for Word, Excel, PowerPoint, and Outlook.",
      "Developed scalable front-end modules using React, Redux Toolkit, and Fluent UI, with seamless Office integration.",
      "Engineered secure backend services in .NET Core, adhering to clean architecture principles.",
      "Integrated Microsoft Graph API, IFS APIs, and Azure AD SSO for secure document management and authentication.",
      "Managed large-file streaming, Cosmos DB data storage, and multi-tenant Azure deployments.",
      "Key Tech: React, .NET Core, Azure Functions, Cosmos DB, Microsoft Graph, Fluent UI",
    ],
  },
  {
    title: "Full Stack Software Engineer",
    company_name: "Sonic Labs",
    icon: soniclabs, // make sure to define this icon
    iconBg: "#383E56",
    date: "November 2024 - June 2025",
    points: [
      "Worked directly with UK clients on full-stack projects using .NET Core and React.",
      "Built and maintained a multi-tenant admin portal with Azure services and Azure Functions.",
      "Managed application deployment and resource scaling through Azure infrastructure.",
      "Integrated Microsoft Graph API and implemented OAuth 2.0 for secure authentication.",
      "Collaborated with design teams to ensure creative and user-friendly UI/UX.",
      "Led project planning sessions and requirement discussions with clients.",
      "Handled project handovers and mentored maintenance teams for smooth transitions.",
      "Participated actively in client meetings, ensuring alignment with deadlines and expectations.",
      "Utilized Azure Functions for scalable background processing and event-driven operations.",
    ],
  },
  {
    title: "Associate Software Engineer",
    company_name: "Tecciance",
    icon: tecciance,
    iconBg: "#E6DEDD",
    date: "April 2023 - September 2024",
    points: [
      "Integrated Zoom APIs for access tokens, meeting records, and webhook notifications.",
      "Utilized AWS services to enhance data management and processing.",
      "Developed systems to connect various microservices, improving system efficiency.",
      "Implemented secure and efficient data storage solutions using MySQL and other databases.",
      "Automated data analysis processes using Python scripts.",
      "Leveraged AI and machine learning tools to analyze data and improve user experience.",
      "Ensured seamless user authentication through integration with Keycloak.",
      "Enhanced user interface and experience by creating responsive and interactive UIs.",
    ],
  },
  {
    title: "Associate Software Engineer (Outsourced)",
    company_name: "Acentura Inc",
    icon: acentura,
    iconBg: "#E6DEDD",
    date: "April 2023 - September 2023",
    points: [
      "Integrated Google Maps for enhanced location-based services.",
      "Developed comprehensive trip request management features.",
      "Ensured real-time notifications and role-based task access for users.",
      "Led a team in applying best practices, coding standards, and meeting client requirements.",
      "Mentored junior developers, fostering their growth and ensuring project success.",
    ],
  },
  {
    title: "Software Engineering Intern",
    company_name: "Digiratina Technology Solutions Pvt. Ltd.",
    icon: digiratina,
    iconBg: "#E6DEDD",
    date: "September 2022 - April 2023",
    points: [
      "Improved performance and scalability of existing APIs.",
      "Collaborated with cross-functional teams to resolve critical issues and deliver high-quality solutions.",
      "Enhanced application functionality through comprehensive code modifications.",
      "Developed mobile-responsive web pages, ensuring an optimal user experience.",
      "Developed APIs to support new features and improve application performance.",
      "Collaborated closely with the client’s QA team to resolve issues efficiently.",
      "Delivered a mobile-responsive office website with enhanced functionalities.",
    ],
  },
];

// make sure you have corresponding images for each project

interface ProjectItem {
  title: string;
  description: string;
  tags: string[];
  Category: string;
  images: string[];
  githubLink?: string;
  liveLink?: string;
}

const projects: ProjectItem[] = [
  {
    title: "AreaSim",
    description:
      "Workplace analytics and space-planning platform. Turns occupancy counts and staff surveys into floor-plan visuals and automated Word reports, with role-based access and subscription-gated modules.",
    tags: ["React", "Konva", ".NET", "Stripe"],
    Category: "Company Project — 99x",
    images: [],
  },
  {
    title: "AddoShare",
    description:
      "IFS document management inside Microsoft Office. Word, Excel, PowerPoint and Outlook add-ins with SSO, version control and large-file handling in a multi-tenant setup.",
    tags: ["React", ".NET Core", "Microsoft Graph", "Cosmos DB", "Azure"],
    Category: "Company Project — Addovation",
    images: [],
  },
  {
    title: "BroadBand Portal (UK Project)",
    description:
      "Web-based network management portal for UK broadband providers. Multi-tenant with delegated admin, real-time dashboards for DNS, firewall, VPN, SSO via Google/RM/Azure AD, Graylog analytics, Superset visualizations, Azure Pipelines/Boards. Impact: >40% latency reduction and faster admin onboarding.",
    tags: [
      ".NET Core",
      "React",
      "TypeScript",
      "shadcn/ui",
      "Tailwind CSS",
      "SQL Server",
      "Azure CI/CD",
      "Azure Boards",
      "Graylog",
      "Apache Superset",
    ],
    Category: "Company Project — Sonic Labs",
    liveLink: "https://www.broadbandportal.co.uk/",
    images: [bbPortal1, bbPortal2, bbPortal3, bbPortal4, bbPortal5],
  },
  {
    title: "RM Community Connect (CC5) (UK Project)",
    description:
      "Multi-tenant admin portal for UK school network and license management, modernizing RM CC5. Graph API sync with Azure AD, Teams, Intune; automated license assignment with Entra ID/Intune; RBAC and policy auth; Azure CI/CD and Boards. Impact: ~60% reduction in manual license ops, serving 10k+ end users.",
    tags: [
      ".NET Core",
      "React",
      "TypeScript",
      "Microsoft Graph API",
      "Azure Services",
      "Microsoft Intune",
      "Microsoft Entra ID",
      "SQL Server",
      "Azure Boards",
    ],
    liveLink: "https://www.rm.com/community-connect-5",
    Category: "Company Project — Sonic Labs",
    images: [cc51, cc52],
  },
  {
    title: "Capex",
    description:
      "Capital expenditure management web application for the CAPEX company. Enables users, agents, and administrators to request, review, and approve building/architectural modifications and new additions. Provides role-based workflows, versioned change requests, attachments, audit trails, and a modern TypeScript frontend.",
    tags: ["TypeScript", "React"],
    githubLink: "https://github.com/Capex-Org/Capex",
    liveLink: "https://capex-xi.vercel.app/",
    Category: "Side Project",
    images: [capexImage1, capexImage2, capexImage3, capexImage4, capexImage5],
  },
  {
    title: "SE Consultants",
    description:
      "Developed a web application for managing employees and projects, featuring role-based access controls, project tracking, and reporting functionalities, designed to enhance team productivity and streamline project management.",
    tags: ["React", "Node.js", "MongoDB"],
    githubLink: "https://github.com/SECLK-ORG/SECLK-Front-End",
    Category: "FreeLance Project",
    images: [
      SeConsultantsImage1,
      SeConsultantsImage2,
      SeConsultantsImage3,
      SeConsultantsImage4,
      SeConsultantsImage5,
    ],
  },
  {
    title: "Train Ticket Management System",
    description:
      "Online train ticket booking system that allows users to book tickets via a mobile application. The project also included a web application for managing bookings and train schedules.",
    tags: [
      "ASP.NET",
      "MongoDB",
      "React",
      "TypeScript",
      "JWT",
      "Figma",
      "GitHub",
      "Azure",
    ],
    githubLink: "https://github.com/AvishkaG-Dev/EAD_WEB",
    Category: "University Project",
    images: [
      trainManagementImage1,
      trainManagementImage2,
      trainManagementImage3,
      trainManagementImage4,
      trainManagementImage5,
    ],
  },
  {
    title: "Niroggi",
    description:
      "A child healthcare application that facilitates interviews with parents, coaches, and children to provide instructions and guidance, integrating various technologies to analyze interviews and verify that meetings adhere to company policies.",
    tags: [
      "Node.js",
      "AWS S3",
      "Microservices Architecture",
      "AWS Comprehend",
      "TypeScript",
      "MySQL",
      "JavaScript",
      "Python",
      "OpenAI",
      "Microsoft DB",
      "Zoom APIs",
    ],
    Category: "Company Project — Tecciance",
    images: [niroggiImage],
  },
  {
    title: "Viu Subscription",
    description:
      "Viu is a TV channel streaming application where we were involved in backend implementation using microservices architecture. We implemented 5 microservices using Spring Boot, ensuring efficient and scalable performance. The project also involved using AWS SQS for handling messaging services, MongoDB for storing unstructured data, and MySQL for managing relational data.",
    tags: [
      "Java Spring Boot",
      "AWS SQS",
      "MongoDB",
      "MySQL",
      "Microservices Architecture",
      "GitLab",
    ],
    Category: "Company Project - Tecciance",
    images: [],
  },
  {
    title: "Central Number Pool",
    description:
      "A backend service that includes number generation and search services, as well as a scheduler. The number generation service creates a range of numbers based on requirements, which can then be moved from the pre-pool to the live pool.",
    tags: ["Java", "Spring Boot", "DynamoDB"],
    Category: "Company Project — Tecciance / Digiratina",
    images: [],
  },
  {
    title: "Transportation Web Application",
    description:
      "A transportation application for MAS that manages transportation across the company, including tracking and optimizing bookings. It handles transportation requests from employees and manages them through various roles within the MAS system.",
    tags: ["React", "TypeScript", "Redux", "Material UI", "React Saga"],
    Category: "Company Project — Acentura Inc",
    images: [masTransportation],
  },
  {
    title: "FaceRecognizer And Authenticater",
    description:
      "Developed an AI/ML model for user authentication through facial recognition, using libraries such as DeepFace, OpenCV, and Firebase. The system captured and processed images for real-time user authentication.",
    tags: [
      "Python",
      "DeepFace",
      "OpenCV",
      "Firebase",
      "Flask",
      "pandas",
      "pyttsx3",
      "threading",
      "requests",
      "numpy",
    ],
    githubLink: "https://github.com/AvishkaG-Dev/FaceRecognizerAndAuthenticater",
    Category: "University Project",
    images: [faceRecognizerImage],
  },
  {
    title: "Tic-Tac-Toe Game",
    description:
      "A Tic-Tac-Toe game built as part of a React course, showcasing state management, component lifecycle, and interactivity in React. It was implemented using Vite for fast development and optimized performance.",
    tags: ["React", "Vite", "CSS", "JavaScript"],
    githubLink: "https://github.com/AvishkaG-Dev/React-course-pr2.git",
    liveLink: "https://react-course-pr2.vercel.app/",
    Category: "React Course Project",
    images: [
      ReactCourseProject2Img1,
      ReactCourseProject2Img2,
      ReactCourseProject2Img3,
      ReactCourseProject2Img4,
    ],
  },
  {
    title: "React Quiz App",
    description:
      "This project is a simple Quiz Application built with React as part of a React course and deployed using Vercel. The app focuses on state management, components, and hooks. Users are presented with a set of questions and must answer them within the given time limit. At the end of the quiz, a summary of the user's performance is shown, including correct, incorrect, and skipped answers.",
    tags: ["React", "Vite", "CSS", "JavaScript"],
    githubLink: "https://github.com/AvishkaG-Dev/React-course-pr6",
    liveLink: "https://react-course-pr6.vercel.app/",
    Category: "React Course Project",
    images: [ReactCourseProject6Img1, ReactCourseProject6Img2],
  },
  {
    title: "React Essentials Website",
    description:
      "A React project built as part of a React course, showcasing essential concepts of React development. It was configured using Vite for optimized development and faster build processes.",
    tags: ["React", "Vite", "CSS", "JavaScript"],
    githubLink: "https://github.com/AvishkaG-Dev/React-course-pr1.git",
    liveLink: "https://react-course-pr1.vercel.app/",
    Category: "React Course Project ",
    images: [ReactCourseProject1Img1, ReactCourseProject1Img2],
  },
];

export { education, experiences, projects };
