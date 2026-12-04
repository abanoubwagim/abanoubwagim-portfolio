export interface SkillCategory {
  id: string;
  name: string;
  items: string[];
}

export const skills: SkillCategory[] = [
  {
    id: 'backend',
    name: 'Backend',
    items: [
      'Java',
      'OOP',
      'SQL',
      'Spring Boot',
      'Spring MVC',
      'Spring Security',
      'Spring Data JPA',
      'REST APIs',
      'Hibernate',
      'Spring Modulith',
      'JWT',
      'OAuth2',
      'DTOs',
      'Swagger / OpenAPI',
      'Lombok',
      'MapStruct',
    ],
  },

  {
    id: 'architecture',
    name: 'Architecture',
    items: [
      'Microservices',
      'Modular Monolith',
      'Event-Driven Architecture',
      'Clean Architecture',
    ],
  },

  {
    id: 'database',
    name: 'Databases',
    items: [
      'PostgreSQL',
      'MySQL',
      'Redis',
      'SQLite',
      'Flyway',
      'Liquibase',
    ],
  },

  {
    id: 'messaging',
    name: 'Messaging & Real-Time',
    items: [
      'RabbitMQ',
      'ActiveMQ Artemis',
      'WebSocket',
      'STOMP',
    ],
  },
  {
    id: 'testing',
    name: 'Testing',
    items: [
      'JUnit 5',
      'Mockito',
    ],
  },

  {
    id: 'tools',
    name: 'DevOps & Tools',
    items: [
      'Docker',
      'Git',
      'GitHub',
      'Maven',
      'Postman',
      'Apidog',
      'IntelliJ IDEA',
      'Agile / Scrum',
    ],
  },
];
