import Link from 'next/link';

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white p-4 text-center">
      <div className="container mx-auto flex justify-between items-center"> {/* Added flexbox for better layout */}

        <p>&copy; {new Date().getFullYear()} GreenGarden</p>
        <div className="flex space-x-4">
          <Link href="/privacy-policy" className="hover:underline">Privacy Policy</Link>
          <Link href="/cookie-policy" className="hover:underline">Cookie Policy</Link>
          <Link href="/terms-of-service" className="hover:underline">Terms of Service</Link> {/* Added Terms of Service link */}
        </div>
      </div>
    </footer>
  );
};

export default Footer;