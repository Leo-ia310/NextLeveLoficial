'use client';

import Image from '@/components/ui/site-image';
import Link from 'next/link';
import { Calendar, Clock, ArrowLeft } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { useLanguage } from '@/contexts/language-context';

interface BlogPost {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  image: string;
  youtubeId: string | null;
  category: string;
  tags: string[];
  date: string;
  readTime: string;
  author: {
    name: string;
    avatar: string;
  };
  seoTitle: string;
  seoDescription: string;
}

interface BlogPostContentProps {
  postEs: BlogPost | null;
  postEn: BlogPost | null;
}

export function BlogPostContent({ postEs, postEn }: BlogPostContentProps) {
  const { language } = useLanguage();
  
  const isEnglish = language === 'en';
  const post = isEnglish && postEn ? postEn : (postEs || postEn);
  
  if (!post) return null;

  return (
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
        </div>

        <article className="bg-blue-900/20 backdrop-blur-sm border border-blue-800/50 rounded-3xl overflow-hidden shadow-2xl">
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
  );
}
