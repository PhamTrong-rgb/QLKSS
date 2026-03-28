import Link from "next/link";

const Header = () => {
  return (
    <header className="bg-blue-600 text-white shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <div className="text-xl font-bold">
            <Link href="/" className="hover:text-blue-200 transition">
              🏨 Hotel Management
            </Link>
          </div>
          <nav className="flex gap-6">
            <Link href="/" className="hover:text-blue-200 transition">
              Home
            </Link>
            <Link href="/dashboard" className="hover:text-blue-200 transition">
              Dashboard
            </Link>
            <Link href="/about" className="hover:text-blue-200 transition">
              About
            </Link>
            <Link href="/contact" className="hover:text-blue-200 transition">
              Contact
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;