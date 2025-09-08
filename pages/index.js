import Link from 'next/link';
import Footer from '../components/Footer';
import TestimonialCarousel from '../components/TestimonialCarousel';
import Head from 'next/head'; // Import Head for SEO


const testimonialsData = [
  { author: "Mario Rossi", quote: "Servizio eccellente e professionale!" },
  { author: "Anna Bianchi", quote: "Il mio giardino non è mai stato così bello." }
];

export default function Home() {
  return (
    <div className="bg-gray-100 min-h-screen">
      <Head>
        <title>GreenGarden - Il tuo giardino, la nostra passione</title>
        <meta name="description" content="GreenGarden: Progettazione e manutenzione di giardini. Servizi professionali per la cura del tuo spazio verde." />
        <meta name="keywords" content="giardino, progettazione, manutenzione, verde, ecologico, servizi, GreenGarden, Milano" />
        {/* Add other meta tags as needed */}
      </Head>
      <nav className="bg-primary text-white p-4">
        <ul className="flex justify-center space-x-6">
          <li><Link href="/" className="hover:underline">Home</Link></li>
          <li><Link href="/services" className="hover:underline">Servizi</Link></li>
          <li><Link href="/testimonials" className="hover:underline">Testimonianze</Link></li>
          <li><Link href="/contact" className="hover:underline">Contatti</Link></li>
          <li><Link href="/chi-sono" className="hover:underline">Chi Sono</Link></li>
          <li><Link href="/blog" className="hover:underline">Blog</Link></li>
        </ul>
      </nav>

      <header className="bg-secondary text-white p-16 text-center">
        <h1 className="text-5xl font-bold">GreenGarden</h1>
        <p className="text-2xl mt-4">Il tuo giardino, la nostra passione.</p>
      </header>

      <main className="container mx-auto p-8">
        <section className="p-4">
          <h2 className="text-3xl font-bold mb-4">Benvenuti da GreenGarden</h2>
          <p className="text-lg">Offriamo una vasta gamma di servizi per la cura del tuo giardino, dalla progettazione alla manutenzione.  Contattaci per un preventivo gratuito!</p>
          <Link href="/services" className="mt-4 bg-accent hover:bg-yellow-700 text-white font-bold py-2 px-4 rounded">Scopri i nostri servizi</Link>
        </section>

        <section className="p-4 mt-8">
          <h2 className="text-3xl font-bold mb-4">Cosa dicono i nostri clienti</h2>
          <TestimonialCarousel testimonials={testimonialsData} />
        </section>
      </main>

      <Footer />
    </div>
  );
}