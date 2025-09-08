import Link from 'next/link';

const servicesData = [
  {"name": "Manutenzione giardini", "description": "Cura periodica del verde e potature."},
  {"name": "Progettazione", "description": "Creazione di spazi verdi personalizzati."},
  {"name": "Potatura alberi", "description": "Potatura professionale di alberi di ogni dimensione."},
  {"name": "Impianto irrigazione", "description": "Installazione di sistemi di irrigazione automatici ed efficienti."},
  {"name": "Trattamenti antiparassitari", "description": "Protezione delle piante da malattie e parassiti."},
  {"name": "Pacciamatura", "description": "Applicazione di pacciamatura per migliorare la salute del suolo."},
  {"name": "Concimazione", "description": "Nutrimento delle piante con fertilizzanti specifici."},
  {"name": "Diserbo", "description": "Rimozione delle erbacce indesiderate."},
  {"name": "Creazione aiuole", "description": "Realizzazione di aiuole fiorite e ornamentali."},
  {"name": "Mantenimento prato", "description": "Cura del prato, taglio, semina e fertilizzazione."},
  {"name": "Consulenza giardino", "description": "Consulenza personalizzata per la cura e la progettazione del tuo giardino."}
];

export default function Services() {
  return (
    <div className="bg-gray-100 min-h-screen">
      <nav className="bg-primary text-white p-4">
        <ul className="flex justify-center">
          <li className="mx-4"><Link href="/">Home</Link></li>
          <li className="mx-4"><Link href="/services">Servizi</Link></li>
          <li className="mx-4"><Link href="/testimonials">Testimonianze</Link></li>
          <li className="mx-4"><Link href="/contact">Contatti</Link></li>
          <li className="mx-4"><Link href="/chi-sono">Chi Sono</Link></li>
        </ul>
      </nav>

      <main className="container mx-auto p-8">
        <section className="p-4">
          <h1 className="text-4xl font-bold mb-4 text-center">Servizi</h1>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {servicesData.map((service, index) => (
              <div key={index} className="bg-white shadow-md rounded-lg p-6">
                <h2 className="text-xl font-bold mb-2">{service.name}</h2>
                <p className="text-gray-700">{service.description}</p>
                <button className="mt-4 bg-accent hover:bg-yellow-700 text-white font-bold py-2 px-4 rounded">Prenota</button>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="bg-gray-800 text-white p-4 text-center">
        <p>&copy; 2024 GreenGarden</p>
      </footer>
    </div>
  );
}