export interface ExperienceItem {
id: string;
period: string;
title: string;
company: string;
description: string[];
companyLocation?: string;
isCurrent: boolean;
}

export const experience: ExperienceItem[] = [
{
id: 'algoora-java-intern',
period: 'Jul 2026 — Sep 2026',
title: 'Java Backend Developer Intern',
company: 'Algoora Systems',
description: [
'Contributed to PIMS, a production Spring Boot microservices platform for pharmacy inventory and order management.',
'Developed and maintained 10+ REST APIs across 3 microservices, based on OpenAPI specifications and existing business workflows.',
'Wrote and applied 15+ Liquibase database migrations for backend features and workflow changes.',
'Worked with Netflix Eureka and ActiveMQ Artemis (event-driven workflows), using Docker.',
'Debugged existing backend flows and took part in code reviews in an Agile / Scrum team.',
],
companyLocation: 'Cairo, Egypt (Remote)',
isCurrent: false,
},
{
id: 'ministry-backend',
period: 'Dec 2025 — Present (seasonal)',
title: 'Backend Developer Volunteer - BookFairGo App',
company: 'Ministry of Youth & Sports of Egypt',
description: [
'Contributed to the backend of BookFairGo, a mobile app that reached 892,801 downloads at the Cairo International Book Fair 2026.',
'Cut API response time from 800ms to 350ms (~56% improvement) with pagination and database indexing, measured in Postman.',
'Resolved 5 production issues during live operation and fixed bugs in authentication, validation and session handling.',
'Built offline-first caching with SQLite and periodic synchronization, and real-time notifications with WebSocket.',
'Supported deployment and monitoring during live event traffic, and worked with frontend and QA teams on API contracts.',
'Received the Best Volunteer Award (I Volunteer) in recognition of contribution and performance during the project.',
],
isCurrent: false,
},
{
id: 'gdsc-mentor',
period: 'Aug 2023 — Aug 2024',
title: 'Core Team Member – Java Track | Mentor & Speaker',
company: 'Google Developer Student Clubs',
description: [
'Delivered 42+ technical Java sessions and trained 75+ participants.',
'Taught core Java, OOP and backend fundamentals through workshops and hands-on sessions, and supported students with their projects.',
],
isCurrent: false,
},
];
