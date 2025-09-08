import Link from 'next/link';

export default function TermsOfService() {
  return (
    <div className="bg-gray-100 min-h-screen">
      <nav className="bg-primary text-white p-4">
        {/* Navigation bar (same as before) */}
      </nav>
      <main className="container mx-auto p-8">
        <h1 className="text-4xl font-bold mb-4 text-center">Terms of Service</h1>
        <p>This is where your terms of service will go.</p>
      </main>
      <footer className="bg-gray-800 text-white p-4 text-center">
        <p>&copy; 2024 GreenGarden</p>
      </footer>
    </div>
  );
}