
import Section from './Section';

const skills = [
  {
    category: 'Languages',
    items: [
      'Java', 'Python', 'JavaScript',
      'HTML', 'CSS', 'XML', 'XSD', 'XSLT', 'Markdown'
    ],
  },
  {
    category: 'Frameworks & Libraries',
    items: [
      'Spring Boot', 'Hibernate', 'Spring Data JPA',
      'ReactJS', 'JUnit 5', 'Mockito', 'WireMock'
    ],
  },
  {
    category: 'Databases',
    items: [
      'MySQL', 'PostgreSQL', 'MongoDB'
    ],
  },
  {
    category: 'Cloud & DevOps',
    items: [
      'Google Cloud Platform',
      'Docker', 'Kubernetes', 'AWS (EC2, S3, IAM, RDS)',
    ],
  },
  {
    category: 'Development Tools',
    items: [
      'Git', 'GitLab', 'Maven', 'IntelliJ IDEA', 'VS Code',
      'Swagger API', 'SonarQube', 'Dependency Tracker',
      'ActiveMQ', 'Jira', 'Confluence'
    ],
  },
  {
    category: 'Concepts & Methodologies',
    items: [
      'Data Structures & Algorithms', 'Object-Oriented Programming',
      'Design Patterns', 'SOLID Principles',
      'Agile Methodologies', 'ACID Properties', 'Microservices', 'Distributed Systems', 'Low-level Design', 'MVC Architecture', 'RESTful API Design'
    ],
  },
];

const Skills: React.FC = () => {
  return (
    <Section id="skills" title="Skills">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {skills.map((skillGroup, index) => (
          <div key={index} className="group bg-white dark:bg-gray-800 rounded-2xl overflow-hidden border border-gray-100 dark:border-gray-700 hover:shadow-xl transition-all duration-300">
            <div className="h-32 bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center p-6 text-center">
              <h3 className="text-xl font-bold text-white mb-0">{skillGroup.category}</h3>
            </div>
            <div className="p-6">
              <div className="flex flex-wrap gap-2 justify-center">
                {skillGroup.items.map((skill, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 bg-gray-100 dark:bg-gray-700 rounded-full text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-primary-50 dark:hover:bg-primary-900/30 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
};

export default Skills;
