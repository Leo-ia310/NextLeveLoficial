
import { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import Header from '@/components/sections/header';
import Footer from '@/components/sections/footer';
import { blogPosts } from '@/lib/blog-data';
import { Badge } from '@/components/ui/badge';
import { Calendar, Clock, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { LanguageSwitcher } from '@/components/blog/language-switcher';

type Props = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ lang?: string }>;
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
  
  const postEs = blogPosts.es.posts.find(p => p.slug === slug);
  const postEn = blogPosts.en.posts.find(p => p.slug === slug);
  const post = postEs || postEn;

  if (!post) return { title: 'Post Not Found' };

  const baseUrl = 'https://www.nextlevelbusinessco.com';

  return {
    title: post.seoTitle,
    description: post.seoDescription,
    keywords: post.tags.concat(['bookkeeping', 'teneduría de libros', 'contabilidad', 'finanzas empresariales', 'qué es bookkeeping', 'what is bookkeeping']),
    alternates: {
      canonical: `${baseUrl}/blog/${post.slug}`,
    },
    openGraph: {
      type: 'article',
      title: post.seoTitle,
      description: post.seoDescription,
      url: `${baseUrl}/blog/${post.slug}`,
      siteName: 'Next Level Business Consulting',
      images: [
        {
          url: post.image,
          width: 1200,
          height: 630,
          alt: post.title,
        }
      ],
      publishedTime: post.date,
      authors: [post.author.name],
      tags: post.tags,
    },
    twitter: {
      card: 'summary_large_image',
      title: post.seoTitle,
      description: post.seoDescription,
      images: [post.image],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
  };
}

function generateArticleSchema(post: any, baseUrl: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.seoDescription,
    image: post.image,
    datePublished: post.date,
    dateModified: post.date,
    author: {
      '@type': 'Person',
      name: post.author.name,
    },
    publisher: {
      '@type': 'Organization',
      name: 'Next Level Business Consulting',
      logo: {
        '@type': 'ImageObject',
        url: `${baseUrl}/Logo.jpg`,
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${baseUrl}/blog/${post.slug}`,
    },
    keywords: post.tags.join(', '),
    articleSection: post.category,
    wordCount: post.content.split(' ').length,
  };
}

function generateBreadcrumbSchema(post: any, baseUrl: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: baseUrl,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Blog',
        item: `${baseUrl}/services/blog`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: post.title,
        item: `${baseUrl}/blog/${post.slug}`,
      },
    ],
  };
}

function generateFAQSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: '¿Qué es Bookkeeping?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Bookkeeping, o teneduría de libros, es el proceso de seguimiento de las transacciones financieras de una empresa. Incluye el registro del dinero que entra y sale, como pagos de clientes y pagos a proveedores.',
        },
      },
      {
        '@type': 'Question',
        name: '¿Cuál es la diferencia entre bookkeeper y contable?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Los bookkeepers se centran en tareas administrativas como completar nóminas y registrar transacciones. Los contables ayudan a comprender el panorama general de la situación financiera, realizan auditorías y preparan declaraciones de impuestos.',
        },
      },
      {
        '@type': 'Question',
        name: '¿Cuánto gana un bookkeeper?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'El salario anual medio de los bookkeepers en México es de aproximadamente 169,223 MXN según datos de Salary Expert.',
        },
      },
    ],
  };
}

export default async function BlogPostPage({ params, searchParams }: Props) {
  const { slug } = await params;
  const { lang } = await searchParams;
  
  const postEs = blogPosts.es.posts.find(p => p.slug === slug);
  const postEn = blogPosts.en.posts.find(p => p.slug === slug);
  
  const hasSpanish = !!postEs;
  const hasEnglish = !!postEn;
  
  let post;
  let isEnglish = false;
  
  if (lang === 'en' && hasEnglish) {
    post = postEn;
    isEnglish = true;
  } else if (lang === 'es' && hasSpanish) {
    post = postEs;
    isEnglish = false;
  } else {
    post = postEs || postEn;
    isEnglish = !postEs && !!postEn;
  }

  if (!post) {
    notFound();
  }

  const baseUrl = 'https://www.nextlevelbusinessco.com';
  const articleSchema = generateArticleSchema(post, baseUrl);
  const breadcrumbSchema = generateBreadcrumbSchema(post, baseUrl);
  const faqSchema = slug.includes('bookkeeping') ? generateFAQSchema() : null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
<Header />
        <main className="min-h-screen bg-blue-950 pt-32 pb-20">
          <div className="container mx-auto px-4 max-w-4xl">
            <div className="flex items-center justify-between mb-8">
              <Link 
                href="/services/blog" 
                className="inline-flex items-center gap-2 text-teal-400 hover:text-teal-300 transition-colors group"
              >
                <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
                {isEnglish ? 'Back to Blog' : 'Volver al Blog'}
              </Link>
              <LanguageSwitcher hasSpanish={hasSpanish} hasEnglish={hasEnglish} slug={slug} />
            </div>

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
                    <Calendar className="h-5 w-5 text-teal-500" />
                    <span>{new Date(post.date).toLocaleDateString(isEnglish ? 'en-US' : 'es-ES', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-5 w-5 text-teal-500" />
                    <span>{post.readTime} {isEnglish ? 'read' : 'de lectura'}</span>
                  </div>
                </div>

              {/* Content */}
              <div 
                className="text-white prose prose-invert prose-teal max-w-none 
                prose-headings:font-serif prose-headings:text-white prose-headings:mb-6 prose-headings:mt-10
                prose-p:text-white prose-p:leading-relaxed prose-p:text-lg prose-p:text-justify prose-p:mb-6
                prose-li:text-white prose-li:mb-2
                prose-strong:text-teal-400
                [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:my-6 [&_ul]:marker:text-teal-500
                [&_ol]:list-decimal [&_ol]:pl-6 [&_ol]:my-6 [&_ol]:marker:text-teal-500
                [&_blockquote]:border-l-4 [&_blockquote]:border-teal-500 [&_blockquote]:pl-6 [&_blockquote]:italic [&_blockquote]:my-8
                [&_h3]:mt-12 [&_h3]:mb-6 [&_h3]:text-2xl [&_h3]:font-bold"
                dangerouslySetInnerHTML={{ __html: post.content }}
              />

              {/* Call to Action */}
              <div className="mt-12 pt-8 border-t border-blue-800/50">
                <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-blue-950 via-blue-900 to-blue-800 p-8 md:p-10 shadow-xl">
                  <div className="absolute top-0 right-0 -mt-4 -mr-4 h-32 w-32 rounded-full bg-teal-500/20 blur-2xl" />
                  <div className="absolute bottom-0 left-0 -mb-4 -ml-4 h-24 w-24 rounded-full bg-teal-500/20 blur-xl" />
                  <div className="relative z-10 text-center">
                    <h3 className="text-2xl md:text-3xl font-serif font-bold text-white mb-4">
                      {isEnglish ? 'Need help with your accounting?' : '¿Necesitas ayuda con tu contabilidad?'}
                    </h3>
                    <p className="text-white/90 text-lg mb-6 max-w-xl mx-auto">
                      {isEnglish 
                        ? 'Let our experts handle your finances while you focus on growing your business.'
                        : 'Deja que nuestros expertos se encarguen de tus finanzas mientras tú te enfocas en hacer crecer tu negocio.'}
                    </p>
                    <Link 
                      href="/services/accounting"
                      className="inline-flex items-center gap-2 bg-teal-500 text-white font-semibold px-8 py-4 rounded-full hover:bg-teal-400 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
                    >
                      {isEnglish ? 'View Accounting Service' : 'Ver Servicio de Contabilidad'}
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                      </svg>
                    </Link>
                  </div>
                </div>
              </div>

              {/* Tags */}
              <div className="mt-8 pt-8 border-t border-blue-800/50">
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
