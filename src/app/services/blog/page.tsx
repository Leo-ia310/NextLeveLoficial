"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Calendar, Clock, Play, TrendingUp, Users, DollarSign, Briefcase, ArrowRight, Sparkles } from 'lucide-react';
import Header from '@/components/sections/header';
import Footer from '@/components/sections/footer';
import { useLanguage } from '@/contexts/language-context';

// Definir tipos para evitar errores de TypeScript
type Category = 'todos' | 'finanzas' | 'consultoria' | 'tendencias';

type Post = {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  image: string;
  youtubeId: string | null;
  category: Category;
  tags: string[];
  date: string;
  readTime: string;
  author: {
    name: string;
    avatar: string;
  };
  isVideoOnly?: boolean; // Nuevo: indica si el post es solo video (como un short)
  videoTitle?: string; // Nuevo: título específico para el video si es solo video
};

type CategoryItem = {
  label: string;
  value: Category;
};

// Declarar todas las traducciones y datos arriba (todo en una sola hoja)
const translations = {
  es: {
    blog: {
      badge: 'Blog de Consultoría',
      title: 'Insights y Tendencias',
      description: 'Mantente actualizado con noticias reales, análisis profundos y estrategias basadas en datos.',
      noPosts: 'No hay posts en esta categoría todavía',
      introVideoUrl: 'https://www.youtube.com/shorts/YUwDgc-gW2g',
      readMore: 'Leer más',
      categories: [
        { label: 'Todos', value: 'todos' as Category },
        { label: 'Finanzas', value: 'finanzas' as Category },
        { label: 'Consultoría', value: 'consultoria' as Category },
        { label: 'Tendencias', value: 'tendencias' as Category },
      ] as CategoryItem[],
      posts: [
        {
          id: 1,
          title: 'Proyecciones Económicas Globales para 2025',
          slug: 'proyecciones-economicas-2025',
          excerpt: 'Un análisis respaldado por datos del FMI y el Banco Mundial sobre el crecimiento económico esperado para 2025.',
          image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1920&q=80',
          youtubeId: null,
          category: 'finanzas' as Category,
          tags: ['economía', 'macroeconomía', 'global'],
          date: '2024-12-01',
          readTime: '6 min',
          author: {
            name: 'María Fernández',
            avatar: 'https://randomuser.me/api/portraits/women/44.jpg',
          },
          isVideoOnly: false, // Nuevo: indica que no es solo video
        },
        {
          id: 2,
          title: 'IA en Consultoría: Cómo las Empresas Están Transformando su Estrategia',
          slug: 'ia-consultoria-transformacion',
          excerpt: 'Un vistazo al impacto real de la inteligencia artificial en firmas de consultoría como McKinsey, BCG y Deloitte.',
          image: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/project-uploads/1e59a2b4-1255-4495-a26b-2e5ea7a74660/generated_images/financial-advisory-concept-illustration--17047cd6-20251029233035.jpg',
          youtubeId: 'dQw4w9WgXcQ',
          category: 'consultoria' as Category,
          tags: ['IA', 'consultoría', 'negocios'],
          date: '2024-11-20',
          readTime: '8 min',
          author: {
            name: 'Carlos López',
            avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
          },
          isVideoOnly: false, // Nuevo: indica que no es solo video
        },
        {
          id: 3,
          title: 'Tendencias Empresariales que Dominarán 2025',
          slug: 'tendencias-empresariales-2025',
          excerpt: 'Automatización, análisis predictivo y sostenibilidad serán los pilares claves del crecimiento.',
          image: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/project-uploads/1e59a2b4-1255-4495-a26b-2e5ea7a74660/generated_images/accounting-and-business-management-conce-8c2a96f2-20251029233035.jpg',
          youtubeId: null,
          category: 'tendencias' as Category,
          tags: ['tendencias', 'negocios', 'innovación'],
          date: '2024-10-15',
          readTime: '5 min',
          author: {
            name: 'Laura Gómez',
            avatar: 'https://randomuser.me/api/portraits/women/68.jpg',
          },
          isVideoOnly: false, // Nuevo: indica que no es solo video
        },
        // Ejemplo de post solo video (como un short)
        {
          id: 4,
          title: 'Short: Tendencia Rápida en Finanzas 2025',
          slug: 'short-tendencia-finanzas-2025',
          excerpt: '', // Vacío para posts solo video
          image: '', // Vacío para posts solo video
          youtubeId: 'dQw4w9WgXcQ', // ID del video short
          category: 'finanzas' as Category,
          tags: ['short', 'finanzas', 'tendencia'],
          date: '2024-11-25',
          readTime: '1 min', // Tiempo de lectura corto para shorts
          author: {
            name: 'Ana Ruiz',
            avatar: 'https://randomuser.me/api/portraits/women/50.jpg',
          },
          isVideoOnly: true, // Nuevo: indica que es solo video
          videoTitle: 'Tendencia Rápida en Finanzas 2025', // Nuevo: título específico para el video
        },
      ] as Post[],
    },
  },

  en: {
    blog: {
      badge: 'Consulting Blog',
      title: 'Insights and Trends',
      description: 'Stay updated with real news, in-depth analysis, and data-driven strategies.',
      noPosts: 'No posts in this category yet',
      introVideoUrl: 'https://www.youtube.com/watch?v=YOUR_VIDEO_ID_HERE', // Cambiado a URL completo en lugar de ID
      readMore: 'Read more',
      categories: [
        { label: 'All', value: 'todos' as Category },
        { label: 'Finance', value: 'finanzas' as Category },
        { label: 'Consulting', value: 'consultoria' as Category },
        { label: 'Trends', value: 'tendencias' as Category },
      ] as CategoryItem[],
      posts: [
        {
          id: 1,
          title: 'Global Economic Outlook for 2025',
          slug: 'global-economic-outlook-2025',
          excerpt: 'A data-based analysis from IMF and World Bank forecasts for 2025 global growth.',
          image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1920&q=80',
          youtubeId: null,
          category: 'finanzas' as Category,
          tags: ['economy', 'macroeconomics', 'global'],
          date: '2024-12-01',
          readTime: '6 min',
          author: {
            name: 'Maria Fernandez',
            avatar: 'https://randomuser.me/api/portraits/women/44.jpg',
          },
          isVideoOnly: false, // Nuevo: indica que no es solo video
        },
        {
          id: 2,
          title: 'AI in Consulting: How Firms Are Transforming Strategy',
          slug: 'ai-consulting-strategy',
          excerpt: 'A look into how AI is reshaping consulting firms like McKinsey, BCG, and Deloitte.',
          image: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/project-uploads/1e59a2b4-1255-4495-a26b-2e5ea7a74660/generated_images/financial-advisory-concept-illustration--17047cd6-20251029233035.jpg',
          youtubeId: 'dQw4w9WgXcQ',
          category: 'consultoria' as Category,
          tags: ['AI', 'consulting', 'business'],
          date: '2024-11-20',
          readTime: '8 min',
          author: {
            name: 'Carlos Lopez',
            avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
          },
          isVideoOnly: false, // Nuevo: indica que no es solo video
        },
        {
          id: 3,
          title: 'Business Trends That Will Dominate 2025',
          slug: 'business-trends-2025',
          excerpt: 'Automation, predictive analytics, and sustainability will drive the next wave of growth.',
          image: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/project-uploads/1e59a2b4-1255-4495-a26b-2e5ea7a74660/generated_images/accounting-and-business-management-conce-8c2a96f2-20251029233035.jpg',
          youtubeId: null,
          category: 'tendencias' as Category,
          tags: ['trends', 'innovation', 'business'],
          date: '2024-10-15',
          readTime: '5 min',
          author: {
            name: 'Laura Gomez',
            avatar: 'https://randomuser.me/api/portraits/women/68.jpg',
          },
          isVideoOnly: false, // Nuevo: indica que no es solo video
        },
        // Ejemplo de post solo video (como un short)
        {
          id: 4,
          title: 'Short: Quick Finance Trend 2025',
          slug: 'short-quick-finance-trend-2025',
          excerpt: '', // Vacío para posts solo video
          image: '', // Vacío para posts solo video
          youtubeId: 'dQw4w9WgXcQ', // ID del video short
          category: 'finanzas' as Category,
          tags: ['short', 'finance', 'trend'],
          date: '2024-11-25',
          readTime: '1 min', // Tiempo de lectura corto para shorts
          author: {
            name: 'Ana Ruiz',
            avatar: 'https://randomuser.me/api/portraits/women/50.jpg',
          },
          isVideoOnly: true, // Nuevo: indica que es solo video
          videoTitle: 'Quick Finance Trend 2025', // Nuevo: título específico para el video
        },
      ] as Post[],
    },
  },
};


function getCategoryIcon(category: Category) {
  switch (category) {
    case 'finanzas':
      return <DollarSign className="h-4 w-4" />;
    case 'consultoria':
      return <Briefcase className="h-4 w-4" />;
    case 'tendencias':
      return <TrendingUp className="h-4 w-4" />;
    default:
      return <Users className="h-4 w-4" />;
  }
}

export default function BlogPage() {
  const { language } = useLanguage();
  const t = translations[language];

  const categories = t.blog.categories;
  const posts = t.blog.posts;
  const [selectedCategory, setSelectedCategory] = useState<Category>('todos');
  const [isVisible, setIsVisible] = useState(false);
  
  const [youtubeVideos, setYoutubeVideos] = useState<Array<{
    videoId: string;
    title: string;
    published: string;
    description: string;
    thumbnail: string;
    isShort?: boolean;
  }>>([]);
  const [loadingVideos, setLoadingVideos] = useState(true);

  useEffect(() => {
    setIsVisible(true);
    const fetchYouTubeVideos = async () => {
      try {
        setLoadingVideos(true);
        const channelId = 'UC-8YLhyQlCnvoJWRX81PuSg';
        const response = await fetch(`/api/youtube-rss?channelId=${channelId}`);
        const data = await response.json();
        
        if (data.videos) {
          // Detectar shorts basado en keywords en título o descripción
          const videosWithShortDetection = data.videos.map((video: any) => ({
            ...video,
            isShort: video.title.toLowerCase().includes('#shorts') || 
                     video.title.toLowerCase().includes('#short') ||
                     video.description.toLowerCase().includes('#shorts')
          }));
          setYoutubeVideos(videosWithShortDetection);
        }
      } catch (error) {
        console.error('Error fetching YouTube videos:', error);
      } finally {
        setLoadingVideos(false);
      }
    };

    fetchYouTubeVideos();
  }, []);

  const filteredPosts = selectedCategory === 'todos'
    ? posts
    : posts.filter((post: Post) => post.category === selectedCategory);

  const featuredPost = posts.find((post: Post) => post.category === 'finanzas');

  const getYouTubeVideoId = (url: string): string | null => {
    // Manejo especial para shorts
    if (url.includes('/shorts/')) {
      const shortsMatch = url.match(/\/shorts\/([^?&\/\s]{11})/);
      return shortsMatch ? shortsMatch[1] : null;
    }
    
    // Regex original para otros tipos de URLs de YouTube
    const regex = /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/;
    const match = url.match(regex);
    return match ? match[1] : null;
  };

  return (
  <>
    <Header />
    <div className="min-h-screen bg-gradient-to-br from-blue-950 via-blue-900 to-blue-950 -mt-20 pt-20 relative overflow-hidden">
      {/* Animated background effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-1/2 -left-40 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-teal-400/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      {/* Hero Section - Magazine style */}
      <section className="container mx-auto px-4 pt-32 pb-12 relative z-10">
        <div className={`max-w-4xl mx-auto text-center transition-all duration-1000 transform ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <div className="flex items-center justify-center gap-3 mb-6">
            <Sparkles className="h-6 w-6 text-teal-400 animate-pulse" />
            <Badge variant="secondary" className="bg-gradient-to-r from-teal-500 to-teal-600 text-white px-4 py-2 text-sm font-semibold">
              {t.blog.badge}
            </Badge>
          </div>
          <h1 className="text-6xl md:text-8xl font-serif font-black tracking-tight text-white leading-[0.9] mb-8 bg-clip-text">
            {t.blog.title}
          </h1>
          <p className="text-2xl md:text-3xl text-blue-200 font-light leading-relaxed mx-auto">
            {t.blog.description}
          </p>
        </div>

        {/* Floating category pills */}
        <div className={`flex flex-wrap justify-center gap-3 mt-12 transition-all duration-1000 delay-200 transform ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          {categories.map((category: CategoryItem, index: number) => (
            <button
              key={category.value}
              onClick={() => setSelectedCategory(category.value)}
              style={{ transitionDelay: `${index * 50}ms` }}
              className={`group relative px-8 py-4 rounded-full font-semibold transition-all duration-300 overflow-hidden ${
                selectedCategory === category.value
                  ? "text-white"
                  : "text-teal-300 hover:text-white"
              }`}
            >
              <div className={`absolute inset-0 transition-all duration-300 ${
                selectedCategory === category.value
                  ? "bg-gradient-to-r from-teal-500 to-teal-600 opacity-100 scale-100"
                  : "bg-teal-500/20 opacity-0 group-hover:opacity-100 scale-95 group-hover:scale-100"
              }`}></div>
              <span className="relative z-10 flex items-center gap-2">
                {getCategoryIcon(category.value)}
                {category.label}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Blog Posts - Masonry Style Grid */}
      <section className="container mx-auto px-4 pb-20 relative z-10">
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {filteredPosts.map((post: Post, index: number) => (
            <div
              key={post.id}
              style={{ animationDelay: `${index * 100}ms` }}
              className="break-inside-avoid animate-fade-in"
            >
              <Card className="group relative overflow-hidden rounded-2xl transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-teal-500/20 bg-blue-900/40 backdrop-blur-sm border-2 border-blue-800/50 hover:border-teal-500/50">
                <Link href={`/blog/${post.slug}`}>
                  <div className="relative overflow-hidden">
                    {post.isVideoOnly && post.youtubeId ? (
                      <div className="relative h-96">
                        <iframe
                          className="w-full h-full"
                          src={`https://www.youtube.com/embed/${post.youtubeId}?controls=1&modestbranding=1&rel=0`}
                          title={post.videoTitle || post.title}
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                        />
                      </div>
                    ) : (
                      <>
                        <div className="relative h-72">
                          <Image
                            src={post.image}
                            alt={post.title}
                            fill
                            className="object-cover group-hover:scale-110 transition-transform duration-700"
                          />
                          {post.youtubeId && (
                            <div className="absolute inset-0 flex items-center justify-center bg-black/30 group-hover:bg-black/10 transition-all duration-300">
                              <div className="h-16 w-16 rounded-full bg-white/90 flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300">
                                <Play className="h-8 w-8 text-teal-500 ml-1" />
                              </div>
                            </div>
                          )}
                        </div>
                        <div className="absolute top-4 right-4">
                          <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-teal-400 to-teal-600 flex items-center justify-center shadow-lg">
                            {getCategoryIcon(post.category)}
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                </Link>
                <CardHeader className="p-6">
                  <Link href={`/blog/${post.slug}`}>
                    <h3 className="text-2xl font-serif font-bold text-white leading-tight hover:text-teal-400 transition-colors duration-300 line-clamp-3">
                      {post.isVideoOnly ? (post.videoTitle || post.title) : post.title}
                    </h3>
                  </Link>
                </CardHeader>
                {!post.isVideoOnly && (
                  <CardContent className="px-6 pb-6">
                    <p className="text-blue-200 leading-relaxed line-clamp-3">
                      {post.excerpt}
                    </p>
                    <div className="flex flex-wrap gap-2 mt-4">
                      {post.tags.slice(0, 3).map((tag: string) => (
                        <Badge key={tag} variant="outline" className="text-xs border-teal-500/50 text-teal-400 hover:bg-teal-500/10 transition-colors">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                )}
                <CardFooter className="flex items-center justify-between px-6 pb-6 pt-4 border-t border-blue-800/50">
                  <div className="flex items-center gap-3">
                    <Image
                      src={post.author.avatar}
                      alt={post.author.name}
                      width={40}
                      height={40}
                      className="rounded-xl ring-2 ring-teal-500/20"
                    />
                    <span className="font-semibold text-white text-sm">{post.author.name}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-blue-300">
                    <Clock className="h-4 w-4" />
                    {post.readTime}
                  </div>
                </CardFooter>
              </Card>
            </div>
          ))}
        </div>

        {filteredPosts.length === 0 && (
          <div className="text-center py-32">
            <div className="inline-block p-8 rounded-3xl bg-blue-900/40 backdrop-blur-sm border-2 border-blue-800/50">
              <p className="text-3xl font-serif font-bold text-blue-200">
                {t.blog.noPosts}
              </p>
            </div>
          </div>
        )}
      </section>

      {/* Video Hero - Full Width Immersive */}
      {selectedCategory === "todos" && t.blog.introVideoUrl && (
        <section className={`container mx-auto px-4 mb-20 relative z-10 transition-all duration-1000 delay-300 transform ${
          isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
        }`}>
          <div className="relative w-full h-[60vh] rounded-3xl overflow-hidden shadow-2xl ring-2 ring-teal-500/20">
            <iframe
              className="w-full h-full"
              src={`https://www.youtube.com/embed/${getYouTubeVideoId(t.blog.introVideoUrl)}?controls=1&modestbranding=1&rel=0`}
              title="Video de Presentación"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </section>
      )}

      {/* YouTube Videos - Asymmetric Grid */}
      {selectedCategory === "todos" && (
        <section className={`container mx-auto px-4 mb-20 relative z-10 transition-all duration-1000 delay-500 transform ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <div className="flex items-center gap-4 mb-12">
            <h2 className="text-5xl font-serif font-black text-white">
              {language === 'es' ? 'Últimos Videos' : 'Latest Videos'}
            </h2>
            <div className="h-2 flex-grow bg-gradient-to-r from-teal-500/50 to-transparent rounded-full"></div>
          </div>
          
          {loadingVideos ? (
            <div className="flex items-center justify-center py-32">
              <div className="relative">
                <div className="h-24 w-24 rounded-full border-4 border-teal-500/20 border-t-teal-500 animate-spin"></div>
                <Sparkles className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 h-8 w-8 text-teal-400 animate-pulse" />
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 auto-rows-[280px]">
              {youtubeVideos.map((video, index) => {
                const isLarge = index % 5 === 0;
                const isTall = index % 7 === 0;
                return (
                  <div
                    key={video.videoId}
                    style={{ animationDelay: `${index * 100}ms` }}
                    className={`group relative rounded-2xl overflow-hidden hover:shadow-2xl hover:shadow-teal-500/20 transition-all duration-500 hover:scale-[1.02] animate-fade-in ${
                      isLarge ? 'md:col-span-2 md:row-span-2' : isTall ? 'row-span-2' : ''
                    } ${video.isShort ? 'max-w-[280px] mx-auto' : ''}`}
                  >
                    <div className="absolute inset-0 bg-gradient-to-t from-blue-950 via-blue-950/50 to-transparent z-10 opacity-60 group-hover:opacity-80 transition-opacity duration-300"></div>
                    <div className={`relative w-full h-full ${video.isShort ? 'aspect-[9/16]' : ''}`}>
                      <iframe
                        className="w-full h-full object-cover"
                        src={`https://www.youtube.com/embed/${video.videoId}`}
                        title={video.title}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 p-6 z-20">
                      <h3 className="text-lg font-bold text-white line-clamp-2 group-hover:text-teal-400 transition-colors duration-300">
                        {video.title}
                      </h3>
                      <div className="flex items-center gap-2 mt-2 text-sm text-blue-200">
                        <Calendar className="h-4 w-4" />
                        {new Date(video.published).toLocaleDateString(language === 'es' ? 'es-ES' : 'en-US', { month: 'short', day: 'numeric' })}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      )}

      {/* Featured Post - Bento Box Style */}
      {selectedCategory === "todos" && featuredPost && (
        <section className="container mx-auto px-4 pb-32 relative z-10">
          <div className={`group relative rounded-3xl overflow-hidden transition-all duration-700 hover:shadow-2xl hover:shadow-teal-500/20 ${
            isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
          }`} style={{ transitionDelay: '400ms' }}>
            <div className="absolute inset-0 bg-gradient-to-br from-blue-900/90 to-blue-950/90 backdrop-blur-sm"></div>
            <div className="relative grid lg:grid-cols-5 gap-8 p-8 lg:p-12">
              <div className="lg:col-span-3 space-y-6">
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-teal-400 to-teal-600 flex items-center justify-center">
                    {getCategoryIcon(featuredPost.category)}
                  </div>
                  <div>
                    <Badge variant="outline" className="capitalize border-teal-400 text-teal-400 mb-1">
                      {featuredPost.category}
                    </Badge>
                    <div className="flex items-center gap-3 text-sm text-blue-300">
                      <span>{new Date(featuredPost.date).toLocaleDateString(language === 'es' ? 'es-ES' : 'en-US', { month: 'short', day: 'numeric' })}</span>
                      <span>•</span>
                      <span>{featuredPost.readTime}</span>
                    </div>
                  </div>
                </div>
                <h2 className="text-5xl lg:text-6xl font-serif font-black text-white leading-tight hover:text-teal-400 transition-colors duration-300 cursor-pointer">
                  <Link href={`/blog/${featuredPost.slug}`}>
                    {featuredPost.title}
                  </Link>
                </h2>
                <p className="text-xl text-blue-200 leading-relaxed">
                  {featuredPost.excerpt}
                </p>
                <div className="flex items-center justify-between pt-6">
                  <div className="flex items-center gap-4">
                    <Image
                      src={featuredPost.author.avatar}
                      alt={featuredPost.author.name}
                      width={56}
                      height={56}
                      className="rounded-2xl ring-2 ring-teal-500/30"
                    />
                    <div>
                      <p className="font-bold text-white text-lg">{featuredPost.author.name}</p>
                      <p className="text-sm text-blue-300">Author</p>
                    </div>
                  </div>
                  <Button asChild className="bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white rounded-2xl px-8 py-6 text-lg font-semibold shadow-lg hover:shadow-teal-500/50 transition-all duration-300">
                    <Link href={`/blog/${featuredPost.slug}`} className="flex items-center gap-2">
                      {t.blog.readMore}
                      <ArrowRight className="h-5 w-5" />
                    </Link>
                  </Button>
                </div>
              </div>
              <div className="lg:col-span-2">
                <div className="relative h-full min-h-[400px] rounded-2xl overflow-hidden">
                  {featuredPost.youtubeId ? (
                    <iframe
                      className="w-full h-full"
                      src={`https://www.youtube.com/embed/${featuredPost.youtubeId}?autoplay=1&mute=1&loop=1&playlist=${featuredPost.youtubeId}`}
                      title={featuredPost.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  ) : (
                    <Image
                      src={featuredPost.image}
                      alt={featuredPost.title}
                      fill
                      className="object-cover"
                    />
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
    <Footer />
    <style jsx global>{`
      @keyframes fade-in {
        from {
          opacity: 0;
          transform: translateY(20px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }
      .animate-fade-in {
        animation: fade-in 0.6s ease-out forwards;
      }
    `}</style>
  </>
  );
}