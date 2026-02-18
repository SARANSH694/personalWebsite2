import Section from './Section';
import { Github } from 'lucide-react';

const projects = [
  {
    title: 'Stock Portfolio Tracker',
    description: [
      'Designed and developed a real-time Stock Portfolio Management system enabling users to add, update, and remove stock holdings, while dynamically calculating portfolio valuation using live market price integration.',
      'Build a secure, scalable backend using Spring Boot and layered architecture (Controller-Service-Repository) with JWT-based stateless authentication, BCrypt password hashing, DTO pattern and global exception handling for robust API design',
      'Achieved more than 80%+ code coverage by implementing comprehensive unit and integration tests using SpringBootTest, MockMvc, and Testcontainers/H2, ensuring high reliability, maintainability, and regression safety.'
    ],
    tags: ['Java', 'SpringBoot', 'Spring Security', 'PostgreSQL', 'Docker', 'JWT', 'OpenAPI', 'Maven', 'Junit testing'],
    github: '#',
  },
  {
    title: 'Task Management App',
    description: ['A productivity tool for managing daily tasks and projects with real-time updates.'],
    tags: ['TypeScript', 'Next.js', 'Tailwind', 'Firebase'],
    github: '#',
  },
  {
    title: 'Weather Dashboard',
    description: ['Real-time weather data visualization using OpenWeather API.'],
    tags: ['React', 'Chart.js', 'API Integration'],
    github: '#',
  },
];

const Projects: React.FC = () => {
  return (
    <Section id="projects" title="Projects">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <div key={index} className="group bg-white dark:bg-gray-800 rounded-2xl overflow-hidden border border-gray-100 dark:border-gray-700 hover:shadow-xl transition-shadow">
            <div className="h-48 bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center p-6 text-center">
              <h3 className="text-2xl font-bold text-white mb-0">{project.title}</h3>
            </div>
            <div className="p-6">
              <ul className="list-disc pl-5 space-y-1 text-gray-600 dark:text-gray-400 mb-4 text-sm">
                {project.description.map((point, i) => (
                  <li key={i}>{point}</li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-2 mb-6">
                {project.tags.map((tag, i) => (
                  <span key={i} className="text-[10px] uppercase tracking-wider font-bold text-primary-600 dark:text-primary-400 bg-primary-50 dark:bg-primary-900/30 px-2 py-1 rounded">
                    {tag}
                  </span>
                ))}
              </div>
              <div className="flex gap-4">
                <a href={project.github} className="text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors">
                  <Github className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
};

export default Projects;
