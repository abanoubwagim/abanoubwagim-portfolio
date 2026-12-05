export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  period: string;
  grade?: string;
  highlight: string;
  additional?: string;
}

export const education: EducationItem[] = [
  {
    id: 'bsc-bis',
    degree: 'Bachelor’s in Business Information Systems',
    institution: 'Higher Institute for Specific Studies',
    location: 'Giza, Egypt',
    period: '2022 - 2026',
    grade: 'GRADE: (Very Good)',
    highlight:
      'Focused on software development, backend engineering, database systems, and software architecture.',
    additional:
      'Led a 5-member graduation project team, coordinating development tasks and reviewing code contributions. Graduation project: UniHub, a modular monolith platform built with Java 21 and Spring Boot.',
  },
];
