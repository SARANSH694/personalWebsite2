
import Section from './Section';

const education = [
  {
    degree: 'B.Tech in Computer Science and Engineering',
    school: 'Vellore Institute of Technology Bhopal University',
    period: '2019 - 2023',
    details: 'CGPA: 8.58',
  },
];

const Education: React.FC = () => {
  return (
    <Section id="education" title="Education">
      <div className="space-y-12">
        {education.map((edu, index) => (
          <div key={index} className="flex flex-col md:flex-row md:justify-between md:items-baseline">
            <div>
              <h3 className="text-xl font-bold">{edu.degree}</h3>
              <h4 className="text-lg text-primary-600 dark:text-primary-400 mb-2">{edu.school}</h4>
              <p className="text-gray-600 dark:text-gray-300">{edu.details}</p>
            </div>
            <span className="text-sm font-medium text-gray-500 dark:text-gray-400 mt-2 md:mt-0">{edu.period}</span>
          </div>
        ))}
      </div>
    </Section>
  );
};

export default Education;
