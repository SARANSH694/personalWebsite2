

interface SectionProps {
  id: string;
  title: string;
  children: React.ReactNode;
  className?: string;
}

const Section: React.FC<SectionProps> = ({ id, title, children, className = "" }) => {
  return (
    <section id={id} className={`py-16 px-6 max-w-5xl mx-auto ${className}`}>
      <h2 className="text-3xl font-bold mb-8 text-primary-600 dark:text-primary-400">
        {title}
      </h2>
      <div>{children}</div>
    </section>
  );
};

export default Section;
