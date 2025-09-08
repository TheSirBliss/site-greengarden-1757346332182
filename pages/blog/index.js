import Link from 'next/link';
import Footer from '../../components/Footer';
import Head from 'next/head';

const blogPosts = [
  { title: "Post 1", slug: "post-1", summary: "Summary of post 1" },
  { title: "Post 2", slug: "post-2", summary: "Summary of post 2" },
  { title: "Post 3", slug: "post-3", summary: "Summary of post 3" },
  // Add more blog posts here
];

export default function Blog() {
  return (
    <div className="bg-gray-100 min-h-screen">
      <Head>
        <title>GreenGarden - Blog</title>
        <meta name="description" content="Leggi gli ultimi articoli del nostro blog sul giardinaggio, consigli e suggerimenti per la cura del tuo spazio verde." />
        <meta name="keywords" content="blog, giardinaggio, consigli, suggerimenti, GreenGarden, articoli" />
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
        <h1 className="text-4xl font-bold mb-4 text-center">Blog</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post) => (
            <div key={post.slug} className="bg-white shadow-md rounded-lg p-6">
              <Link href={`/blog/${post.slug}`} className="hover:underline">
                <h2 className="text-xl font-bold mb-2">{post.title}</h2>
              </Link>
              <p className="text-gray-700">{post.summary}</p>
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}