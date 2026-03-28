const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-800 text-gray-300 mt-auto">
      <div className="container mx-auto px-4 py-6">
        <div className="text-center">
          <p>© {currentYear} Hotel Management. All rights reserved.</p>
          <p className="text-sm text-gray-400 mt-2">
            Developed with Next.js & Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;