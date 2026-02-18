
import Section from './Section';

interface Project {
  name: string;
  desc: string[];
}

interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  description: string;
  projects?: Project[];
}

const experiences: ExperienceItem[] = [
  {
    role: 'Software Engineer',
    company: 'Worldline Global Services',
    period: 'Sept 2023 - Sept 2025',
    description: 'Lead developer for a cloud-based SaaS platform. Optimized performance by 40% and mentored junior developers.',
    projects: [
      {
        name: 'MVP/HCP',
        desc: [
          'Developed microservices for payment processing using Java, Spring Boot, Hibernate, and PostgreSQL, handling 100K+ daily transactions',
          'Implemented Resilience4j patterns (Circuit Breaker, Retry), reducing failures by 60% and achieving 99.9% availability',
          'Designed service orchestration across 5+ microservices, cutting latency by 35% and improving success rate from 92% to 99.5%',
          'Optimized XML generation using XSLT for ISO 20022 protocols, reducing code complexity by 40%',
          'Built CI/CD pipelines with automated testing and SonarQube gates, reducing deployment time by 50%',
          'Designed REST APIs with OpenAPI specs, collaborating with frontend teams to reduce payload size by 30%',
        ],
      },
      {
        name: 'M2CIP',
        desc: [
          'Migrated monolithic applications to cloud-native microservices architecture (GCP), following AWS-compatible design principles such as stateless services, externalized configuration, and managed databases.',
          'Secured microservices with Mutually authenticated TLS (MTLS) and Transport Layer Security (TLS) to ensure secure communication between services.',
          'Developed REST APIs using Spring Boot and integrated them with frontend applications (ReactJS) for end-to-end feature delivery.',
          'Implemented Kubernetes ConfigMaps to externalize configuration properties, enabling flexible and loosely coupled application deployment.',
          'Worked with messaging systems such as ActiveMQ and IBM MQ to implement reliable asynchronous communication between microservices.',
          'Used XML Schema Definition (XSD) to validate XML payloads, ensuring data integrity and compliance with schema standards.',
          'Implemented comprehensive unit test cases resulting in 80%+ code coverage across critical modules, ensuring robustness and minimising regression issues during development cycles.',
          'Successfully mitigated 12 high and 8 medium dependency vulnerabilities across multiple projects, strengthening application security and compliance with industry standards.',
        ],
      },
    ],
  },
];

const Experience: React.FC = () => {
  return (
    <Section id="experience" title="Experience">
      <div className="space-y-12">
        {experiences.map((exp, index) => (
          <div key={index} className="relative pl-8 border-l-2 border-primary-500 dark:border-primary-400">
            <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-primary-500 dark:bg-primary-400" />
            <div className="flex flex-col md:flex-row md:justify-between md:items-baseline mb-2">
              <h3 className="text-xl font-bold">{exp.role}</h3>
              <span className="text-sm font-medium text-gray-500 dark:text-gray-400">{exp.period}</span>
            </div>
            <h4 className="text-lg text-primary-600 dark:text-primary-400 mb-2">{exp.company}</h4>
            <p className="text-gray-600 dark:text-gray-300 mb-4">{exp.description}</p>
            {exp.projects && (
              <div className="space-y-6">
                <h5 className="font-semibold text-gray-900 dark:text-white border-b pb-2">Projects</h5>
                <div className="space-y-4">
                  {exp.projects.map((project, idx) => (
                    <div key={idx} className="bg-gray-50 dark:bg-gray-800/50 p-4 rounded-lg">
                      <h6 className="font-bold text-md text-primary-700 dark:text-primary-300 mb-2">{project.name}</h6>
                      <ul className="list-disc pl-5 space-y-1 text-gray-600 dark:text-gray-300 text-sm">
                        {project.desc.map((point, i) => (
                          <li key={i}>{point}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </Section>
  );
};

export default Experience;
