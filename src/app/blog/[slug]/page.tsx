import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Header from '@/components/sections/header';
import Footer from '@/components/sections/footer';
import { blogPosts } from '@/lib/blog-data';
import { BlogPostContent } from '@/components/blog/blog-post-content';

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

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  
  const postEs = blogPosts.es.posts.find(p => p.slug === slug) || null;
  const postEn = blogPosts.en.posts.find(p => p.slug === slug) || null;

  if (!postEs && !postEn) {
    notFound();
  }

  const post = postEs || postEn;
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
      <BlogPostContent postEs={postEs} postEn={postEn} />
      <Footer />
    </>
  );
}
