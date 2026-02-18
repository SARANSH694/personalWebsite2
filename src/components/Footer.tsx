

const Footer: React.FC = () => {
  return (
    <footer className="py-12 border-t border-gray-100 dark:border-gray-800 text-center">
      <div className="max-w-5xl mx-auto px-6">
        <p className="text-gray-500 dark:text-gray-400">
          © {new Date().getFullYear()} Built with React, Tailwind CSS and Jules AI.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
