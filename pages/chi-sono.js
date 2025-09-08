import Link from 'next/link';
import Footer from '../components/Footer';
import Head from 'next/head';

export default function ChiSono() {
  return (
    <div className="bg-gray-100 min-h-screen">
      <Head>
        <title>GreenGarden - Chi Siamo</title>
        <meta name="description" content="Scopri la nostra storia, la nostra filosofia e il nostro team.  GreenGarden: passione per la natura e impegno per la qualità." />
        <meta name="keywords" content="chi siamo, GreenGarden, team, filosofia, storia, azienda, giardinaggio" />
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
        <section className="p-4">
          <h1 className="text-4xl font-bold mb-4 text-center">Chi Siamo</h1>
          <p className="text-lg">GreenGarden nasce dalla passione per la natura e la convinzione che un giardino ben curato possa migliorare la qualità della vita. Ci dedichiamo con impegno e professionalità alla progettazione e alla manutenzione di giardini di ogni dimensione, creando spazi verdi unici e personalizzati.</p>

          <p className="text-lg mt-4">La nostra filosofia si basa su tre principi fondamentali: <strong>sostenibilità, innovazione e personalizzazione.</strong>  Utilizziamo tecniche di giardinaggio eco-compatibili, integrando le ultime tecnologie per garantire risultati ottimali e duraturi.  Ascoltiamo attentamente le esigenze dei nostri clienti, creando soluzioni su misura che rispecchiano il loro stile e le loro preferenze.</p>
          <p className="text-lg mt-4">Il nostro obiettivo è quello di trasformare il tuo spazio verde in un'oasi di benessere, un luogo dove poter rilassarsi e godere della bellezza della natura.  Siamo un team di esperti giardinieri con anni di esperienza nel settore, e ci impegniamo a fornire un servizio di alta qualità ad ogni cliente.</p>
          <img src="/images/team.jpg" alt="Team GreenGarden" className="mt-8 rounded-lg shadow-lg w-full max-w-xl mx-auto" /> {/* Add an image of the team */}

        </section>
      </main>
      <Footer/>
    </div>
  );
}