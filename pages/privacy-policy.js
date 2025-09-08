import Link from 'next/link';
import Footer from '../components/Footer';
import Head from 'next/head';

export default function PrivacyPolicy() {
  return (
    <div className="bg-gray-100 min-h-screen">
      <Head>
        <title>GreenGarden - Privacy Policy</title>
        <meta name="description" content="Informativa sulla privacy di GreenGarden.  Scopri come raccogliamo, utilizziamo e proteggiamo i tuoi dati personali." />
        <meta name="keywords" content="privacy, policy, dati personali, GreenGarden, informativa privacy, GDPR" />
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
        <h1 className="text-4xl font-bold mb-4 text-center">Privacy Policy</h1>
        <p>This is a placeholder for your privacy policy. You should replace this with your actual privacy policy text. Be sure to include information about what data you collect, how you use it, and how users can access and control their data. Consider consulting with a legal professional to ensure your privacy policy complies with all applicable laws and regulations (e.g., GDPR, CCPA).</p>
        <p>This policy covers:</p>
        <ul>
          <li>What information we collect</li>
          <li>How we use your information</li>
          <li>Data security</li>
          <li>Your rights</li>
          <li>Contact information</li>
        </ul>
        <p><strong>What information we collect:</strong>  We may collect personal information such as your name, email address, and other contact details when you submit a contact form or subscribe to our newsletter.  We may also collect information about your usage of our website through cookies and other tracking technologies.</p>
        <p><strong>How we use your information:</strong> We use your information to respond to your inquiries, provide you with requested services, and improve your experience on our website.  We may also use your information to send you marketing communications if you have opted in to receive them.</p>
        <p><strong>Data security:</strong> We take reasonable measures to protect your personal information from unauthorized access, use, or disclosure.</p>
        <p><strong>Your rights:</strong> You have the right to access, correct, or delete your personal information. You can contact us to exercise these rights.</p>
        <p><strong>Contact information:</strong> If you have any questions about this privacy policy, please contact us at info@greengarden.it</p>

      </main>
      <Footer />
    </div>
  );
}