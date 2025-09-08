import Link from 'next/link';
import Footer from '../components/Footer';
import Head from 'next/head';

const testimonials = [
  {
    quote: "Il lavoro svolto da GreenGarden è stato impeccabile. Il mio giardino è ora un vero gioiello!",
    author: "Maria Rossi",
  },
  {
    quote: "Ho apprezzato molto la professionalità e la cortesia di tutto lo staff. Consigliatissimo!",
    author: "Giovanni Bianchi",
  },
  {
    quote: "GreenGarden ha trasformato il mio spazio verde in un'oasi di pace e relax. Sono davvero soddisfatto!",
    author: "Anna Verdi",
  },
  // Add more testimonials here...
];

export default function Testimonials() {
  return (
    <div className="bg-gray-100 min-h-screen">
      <Head>
        <title>GreenGarden - Testimonianze dei nostri clienti</title>
        <meta name="description" content="Leggi le testimonianze dei nostri clienti soddisfatti. Scopri perché scegliere GreenGarden per la cura del tuo giardino." />
        <meta name="keywords" content="testimonianze, clienti, giardino, GreenGarden, recensioni, opinioni" />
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

      <main className="container mx-auto p-8">
        <h1 className="text-4xl font-bold mb-4 text-center">Testimonianze</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white shadow-md rounded-lg p-6">
              <p className="text-lg italic mb-4">{testimonial.quote}</p>
              <p className="text-gray-600 text-right">- {testimonial.author}</p>
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}