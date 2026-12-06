export interface Project {
  id: string;
  title: string;
  summary: string;
  focus: string;
  highlights: string[];
  techStack: string[];
  githubUrl?: string;
  repositoryLabel?: string;
  status?: string;
  period?: string;
  focusLine?: string;
  featured?: boolean;
}

export const projects: Project[] = [
  {
    id: 'unihub',
    title: 'UniHub',
    featured: true,
    summary:
      'Graduation project: a modular monolith university platform built with Java 21 and Spring Boot (Spring Modulith), connecting students, universities and companies.',
    focus: 'Modular monolith architecture, auth flows, async communication, and maintainability.',
    highlights: [
      'Built the entire backend of a modular monolith with 6 modules and enforced boundaries.',
      'Implemented JWT and OAuth2 (Google, Microsoft) authentication with Redis-backed token blacklist and per-IP login rate limiting.',
      'Built event-driven communication between modules with RabbitMQ and the Outbox pattern, plus real-time chat and notifications over WebSocket / STOMP.',
      'Cut API response time from 211ms to 8ms with Redis caching (76% cache hit rate); managed 28 Flyway migrations and added unit tests with JUnit 5 and Mockito.'    ],
    techStack: [ 'Java', 'Spring Boot', 'Spring Security', 'PostgreSQL', 'Redis', 'JWT', 'RabbitMQ', 'WebSocket', 'JUnit', 'Mockito', 'Flyway', 'OAuth2', 'Postman', 'Swagger'],
    githubUrl: 'https://github.com/abanoubwagim/unihub',
  },
  {
    id: 'moonbase',
    title: 'MoonBase: 4 Days to Survive',
    summary:
      'NASA Space Apps Challenge 2026 project: an educational lunar survival game for children aged 7–12, with a Java / Spring Boot backend and a Three.js frontend.',
    focus:
      'Decision logic and NASA DONKI data integration.',
    focusLine:
      'Team of 5 · My role: backend. Focus: Decision logic and NASA DONKI data integration.',
    highlights: [
      'Designed and implemented backend decision-making and result logic for an interactive lunar survival game.',
      'Integrated NASA DONKI API to support evidence-based game decisions and statistics.',
      'Collaborated with a multidisciplinary team to deliver the project during the hackathon',
      'Received the Galactic Problem Solver certificate.',
    ],
    techStack: ['Java', 'Spring Boot', 'REST API', 'NASA DONKI', 'Maven'],
    githubUrl: 'https://github.com/abanoubwagim/junior-astronaut-mission-trainer',
  },
  {
    id: 'scout-management',
    title: 'Scout Management System',
    summary:
      'v1 prototype (2025): Spring Boot backend for managing scout members, attendance, activities and fees. I built the backend; the frontend was built by a teammate.',
    focus:
      'QR-based attendance workflows, clean admin operations, and structured reporting.',
    highlights: [
      'QR attendance flow with late detection and category-based tracking.',
      'Admin authentication, database backup, and WhatsApp communication workflows.',
    ],
    techStack: ['Java', 'Spring Boot', 'SQLite'],
    githubUrl: 'https://github.com/abanoubwagim/scout-management-system',
  },
  {
    id: 'skillswap',
    title: 'SkillSwap',
    summary:
      'Platform that connects users based on skills they want to learn and share.',
    focus: 'User interaction flows, backend validation, and MVC-based system structure.',
    highlights: [
      'Profile and skill management with exchange request workflows.',
      'Backend validation and structured business logic.',
      'Spring MVC, Hibernate, and MySQL data layer.',
    ],
    techStack: ['Spring MVC', 'Hibernate', 'MySQL'],
    githubUrl: 'https://github.com/abanoubwagim/SkillSwap',
  },
];
