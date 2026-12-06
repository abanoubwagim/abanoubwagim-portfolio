import { useFadeIn } from '../../hooks/useFadeIn';
import Container from '../layout/Container';

const CORE_STACK = [
  'Java', 'Spring Boot', 'Spring Security', 'Hibernate', 'Lombok','PostgreSQL', 'REST APIs',
  'Redis', 'JUnit', 'Mockito', 'Maven',
];

const PRINCIPLES = [
  'I choose the simplest architecture that solves the problem. In UniHub I chose a modular monolith over microservices to keep module boundaries clear without distributed-system complexity.',
  'I design APIs for clarity and easy integration. At Algoora I worked with OpenAPI specifications, and at BookFairGo with API contracts shared with frontend and QA teams.',
  'I measure performance before and after changes. At BookFairGo I cut response time from 800ms to 350ms with pagination and indexes, and in UniHub from 211ms to 8ms with Redis caching.',
];

export default function About() {
  const ref = useFadeIn<HTMLElement>();

  return (
    <section
      id="about"
      ref={ref}
      className="fade-in-up bg-surface-container-low py-16 md:py-[120px] border-y border-outline-variant/30"
    >
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-16">

          {/* Left: Title + intro */}
          <div className="md:col-span-5">
            <h2 className="font-geist text-display-mobile md:text-display-lg text-on-background mb-6">
              About Me
            </h2>
            <div className="w-10 h-px bg-primary mb-6" />
            <p className="font-inter text-body-md text-on-surface-variant leading-relaxed">
              The app whose backend I contributed to reached 892,801 downloads at the Cairo International Book Fair 2026. I'm a junior Java backend developer focused on Spring Boot, REST APIs and microservices. I've always been curious about what happens behind the screen: a single tap in an app can trigger APIs, database changes, authentication checks and messages between services, and making all of that work reliably is what I enjoy most.
             </p>
            <p className="font-inter text-body-md text-on-surface-variant leading-relaxed mt-4">
               My Business Information Systems degree taught me to see software as a solution to a business problem, so I start by understanding the workflow and edge cases before writing code. Beyond that app, I've worked on a production microservices platform at Algoora and built my graduation project UniHub and a scout management system.
            </p>
          </div>

          {/* Right: Stack + Principles */}
          <div className="md:col-span-7 flex flex-col gap-10">

            {/* Block 1: Core Stack */}
            <div>
              <h3 className="font-mono text-label-mono text-on-surface-variant uppercase tracking-wider mb-4">
                Core Stack
              </h3>
              <div className="flex flex-wrap gap-2">
                {CORE_STACK.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono text-[13px] text-primary bg-primary/5 border border-primary/15 px-3 py-1.5 rounded"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Divider */}
            <div className="h-px bg-outline-variant/30" />

            {/* Block 2: Engineering Principles */}
            <div>
              <h3 className="font-mono text-label-mono text-on-surface-variant uppercase tracking-wider mb-4">
                Engineering Principles
              </h3>
              <ul className="space-y-3">
                {PRINCIPLES.map((principle) => (
                  <li
                    key={principle}
                    className="flex items-start gap-3 font-inter text-body-md text-on-surface-variant"
                  >
                    {principle}
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </div>
      </Container>
    </section>
  );
}
