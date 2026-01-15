
import { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import Header from '@/components/sections/header';
import Footer from '@/components/sections/footer';
import { blogPosts } from '@/lib/blog-data';
import { Badge } from '@/components/ui/badge';
import { Calendar, Clock, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const allSlugs = [
    ...blogPosts.es.posts.map(p => ({ slug: p.slug })),
    ...blogPosts.en.posts.map(p => ({ slug: p.slug })),
  ];
  const uniqueSlugs = Array.from(new Set(allSlugs.map(s => s.slug))).map(slug => ({ slug }));
  return uniqueSlugs;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  
  // Buscamos en ambos idiomas para la metadata
  const postEs = blogPosts.es.posts.find(p => p.slug === slug);
  const postEn = blogPosts.en.posts.find(p => p.slug === slug);
  const post = postEs || postEn;

  if (!post) return { title: 'Post Not Found' };

  return {
    title: post.seoTitle,
    description: post.seoDescription,
    openGraph: {
      title: post.seoTitle,
      description: post.seoDescription,
      images: [post.image],
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  
  // Por ahora, como no tenemos un hook de idioma en el servidor fácilmente sin cookies,
  // intentaremos encontrar el post. En una app real usaríamos i18n routing.
  // Buscamos el post en español por defecto o inglés si no existe.
  const post = blogPosts.es.posts.find(p => p.slug === slug) || blogPosts.en.posts.find(p => p.slug === slug);

  if (!post) {
    notFound();
  }

  return (
    <>
      <Header />
      <main className="min-h-screen bg-blue-950 pt-32 pb-20">
        <div className="container mx-auto px-4 max-w-4xl">
          <Link 
            href="/services/blog" 
            className="inline-flex items-center gap-2 text-teal-400 hover:text-teal-300 transition-colors mb-8 group"
          >
            <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
            Volver al Blog
          </Link>

          <article className="bg-blue-900/20 backdrop-blur-sm border border-blue-800/50 rounded-3xl overflow-hidden shadow-2xl">
            {/* Hero Image */}
            <div className="relative h-[400px] w-full">
              <Image
                src={post.image}
                alt={post.title}
                fill
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-950 via-transparent to-transparent" />
              <div className="absolute bottom-8 left-8 right-8">
                <Badge className="mb-4 bg-teal-500 hover:bg-teal-600 text-white border-none px-4 py-1">
                  {post.category.toUpperCase()}
                </Badge>
                <h1 className="text-4xl md:text-5xl font-serif font-bold text-white leading-tight">
                  {post.title}
                </h1>
              </div>
            </div>

            {/* Post Info */}
            <div className="p-8 md:p-12">
              <div className="flex flex-wrap items-center gap-6 mb-12 pb-8 border-b border-blue-800/50 text-blue-200">
                <div className="flex items-center gap-2">
                  <Image
                    src={post.author.avatar}
                    alt={post.author.name}
                    width={40}
                    height={40}
                    className="rounded-full ring-2 ring-teal-500/20"
                  />
                  <span className="font-medium text-white">{post.author.name}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-teal-500" />
                  <span>{new Date(post.date).toLocaleDateString('es-ES', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-5 w-5 text-teal-500" />
                  <span>{post.readTime} de lectura</span>
                </div>
              </div>

              {/* Content */}
              <div 
                className="prose prose-invert prose-teal max-w-none 
                prose-headings:font-serif prose-headings:text-white 
                prose-p:text-blue-100 prose-p:leading-relaxed prose-p:text-lg
                prose-li:text-blue-100 prose-strong:text-teal-400"
                dangerouslySetInnerHTML={{ __html: post.content }}
              />

              {/* Tags */}
              <div className="mt-12 pt-8 border-t border-blue-800/50">
                <div className="flex flex-wrap gap-2">
                  {post.tags.map(tag => (
                    <Badge key={tag} variant="outline" className="border-blue-700 text-blue-300 hover:bg-blue-800/30 transition-colors">
                      #{tag}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </article>
        </div>
      </main>
      <Footer />
    </>
  );
}
