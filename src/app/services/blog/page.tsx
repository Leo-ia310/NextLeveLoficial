"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Calendar, Clock, Play, TrendingUp, Users, DollarSign, Briefcase } from 'lucide-react';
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
      introVideoUrl: 'https://youtu.be/wwSXz0JJje8?si=llt6h2kl9qnK3pIe', // Cambiado a URL completo en lugar de ID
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
    const regex = /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/;
    const match = url.match(regex);
    return match ? match[1] : null;
  };

  return (
  <>
    <Header />
    <div className="min-h-screen bg-blue-950 -mt-20 pt-20">
      {/* Hero Section - Rediseñado con animaciones */}
      <section className="container mx-auto px-4 pt-24 pb-16">
        <div className={`text-center space-y-6 mb-16 transition-all duration-1000 transform ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <Badge variant="secondary" className="mb-4 bg-teal-500 text-white shadow-lg hover:shadow-teal-500/50 transition-all duration-300">
            {t.blog.badge}
          </Badge>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold tracking-tight text-white leading-tight">
            {t.blog.title}
          </h1>
          <p className="text-xl md:text-2xl text-blue-200 max-w-3xl mx-auto leading-relaxed">
            {t.blog.description}
          </p>
        </div>

        {/* Category Filter - Mejorado con animaciones */}
        <div className={`flex flex-wrap justify-center gap-3 mb-16 transition-all duration-1000 delay-200 transform ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          {categories.map((category: CategoryItem, index: number) => (
            <Button
              key={category.value}
              variant={selectedCategory === category.value ? "default" : "outline"}
              onClick={() => setSelectedCategory(category.value)}
              style={{ transitionDelay: `${index * 50}ms` }}
              className={`rounded-full px-6 py-3 font-medium transition-all duration-300 transform hover:scale-105 ${
                selectedCategory === category.value
                  ? "bg-teal-500 hover:bg-teal-600 text-white shadow-lg shadow-teal-500/50"
                  : "border-2 border-teal-500 text-teal-400 bg-transparent hover:bg-teal-500/20 hover:border-teal-400"
              }`}
            >
              {category.label}
            </Button>
          ))}
        </div>

        {/* Video de Presentación - Mejorado con animación */}
        {selectedCategory === "todos" && t.blog.introVideoUrl && (
          <div className={`mb-20 flex justify-center transition-all duration-1000 delay-300 transform ${
            isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
          }`}>
            <div className="relative w-full max-w-5xl h-72 md:h-[500px] rounded-2xl overflow-hidden shadow-2xl group">
              <div className="absolute inset-0 bg-gradient-to-t from-blue-950/80 to-transparent z-10 pointer-events-none group-hover:from-blue-950/60 transition-all duration-500"></div>
              <iframe
                className="w-full h-full pointer-events-none"
                src={`https://www.youtube.com/embed/${getYouTubeVideoId(t.blog.introVideoUrl)}?autoplay=1&mute=1&loop=1&playlist=${getYouTubeVideoId(t.blog.introVideoUrl)}&controls=0&modestbranding=1&rel=0&disablekb=1`}
                title="Video de Presentación"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              />
            </div>
          </div>
        )}

        {/* Últimos videos de YouTube - Rediseñado */}
        {selectedCategory === "todos" && (
          <div className={`mb-20 transition-all duration-1000 delay-400 transform ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}>
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-4xl font-serif font-bold text-white">
                {language === 'es' ? 'Últimos videos de YouTube' : 'Latest YouTube Videos'}
              </h2>
              <div className="h-1 flex-grow ml-8 bg-gradient-to-r from-teal-500 to-transparent rounded"></div>
            </div>
            
            {loadingVideos ? (
              <div className="text-center py-16">
                <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-teal-500"></div>
                <p className="text-blue-200 mt-4">{language === 'es' ? 'Cargando videos...' : 'Loading videos...'}</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {youtubeVideos.map((video, index) => (
                  <Card 
                    key={video.videoId} 
                    style={{ animationDelay: `${index * 100}ms` }}
                    className={`overflow-hidden hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 rounded-2xl bg-blue-900/40 backdrop-blur-sm border-2 border-blue-800/50 hover:border-teal-500/50 animate-fade-in ${
                      video.isShort ? 'md:col-span-1' : ''
                    }`}
                  >
                    <div className={`relative overflow-hidden rounded-t-2xl group ${
                      video.isShort ? 'h-[500px] max-w-[280px] mx-auto' : 'h-56'
                    }`}>
                      <iframe
                        className="w-full h-full transform group-hover:scale-105 transition-transform duration-500"
                        src={`https://www.youtube.com/embed/${video.videoId}`}
                        title={video.title}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                      {video.isShort && (
                        <Badge className="absolute top-4 right-4 bg-red-500/90 text-white px-3 py-1.5 text-xs font-bold shadow-lg">
                          SHORT
                        </Badge>
                      )}
                    </div>
                    <CardHeader className="p-6">
                      <h3 className="text-lg font-serif font-bold line-clamp-2 text-white hover:text-teal-400 transition-colors duration-300">
                        {video.title}
                      </h3>
                      {video.description && (
                        <p className="text-sm text-blue-300 line-clamp-2 mt-2 leading-relaxed">
                          {video.description}
                        </p>
                      )}
                    </CardHeader>
                    <CardContent className="px-6 pb-4">
                      <Button 
                        asChild 
                        className="w-full bg-red-600 hover:bg-red-700 text-white rounded-full px-4 py-2 shadow-lg hover:shadow-red-500/50 transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2"
                      >
                        <Link href={`https://www.youtube.com/watch?v=${video.videoId}`} target="_blank" rel="noopener noreferrer">
                          <Play className="h-4 w-4" />
                          {language === 'es' ? 'Ver en YouTube' : 'Watch on YouTube'}
                        </Link>
                      </Button>
                    </CardContent>
                    <CardFooter className="flex items-center justify-between px-6 pb-6 pt-0 border-t border-blue-800/50 mt-2">
                      <div className="flex items-center gap-2 text-sm text-blue-300">
                        <Calendar className="h-4 w-4" />
                        {new Date(video.published).toLocaleDateString(language === 'es' ? 'es-ES' : 'en-US', {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric'
                        })}
                      </div>
                    </CardFooter>
                  </Card>
                ))}
              </div>
            )}
            
            {!loadingVideos && youtubeVideos.length === 0 && (
              <div className="text-center py-16">
                <p className="text-xl text-blue-200">{language === 'es' ? 'No hay videos disponibles' : 'No videos available'}</p>
              </div>
            )}
          </div>
        )}

        {/* Featured Post - Rediseñado */}
        {selectedCategory === "todos" && featuredPost && (
          <Card className={`mb-20 overflow-hidden border-2 border-blue-800/50 hover:border-teal-500/50 hover:shadow-2xl transition-all duration-500 rounded-2xl bg-blue-900/40 backdrop-blur-sm ${
            isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
          }`} style={{ transitionDelay: '500ms' }}>
            <div className="grid md:grid-cols-2 gap-0">
              <div className="relative h-80 md:h-full rounded-l-2xl overflow-hidden group">
                {featuredPost.youtubeId ? (
                  <div className="relative w-full h-full">
                    <iframe
                      className="w-full h-full transform group-hover:scale-105 transition-transform duration-700"
                      src={`https://www.youtube.com/embed/${featuredPost.youtubeId}?autoplay=1&mute=1&loop=1&playlist=${featuredPost.youtubeId}`}
                      title={featuredPost.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                    <Badge className="absolute top-6 left-6 z-10 bg-teal-500 text-white px-4 py-2 text-sm font-semibold shadow-lg">
                      ✨ Destacado
                    </Badge>
                  </div>
                ) : (
                  <>
                    <Image
                      src={featuredPost.image}
                      alt={featuredPost.title}
                      fill
                      className="object-cover transform group-hover:scale-105 transition-transform duration-700"
                    />
                    <Badge className="absolute top-6 left-6 bg-teal-500 text-white px-4 py-2 text-sm font-semibold shadow-lg">
                      ✨ Destacado
                    </Badge>
                  </>
                )}
              </div>
              <div className="p-10 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-6">
                    {getCategoryIcon(featuredPost.category)}
                    <Badge variant="outline" className="capitalize border-teal-500 text-teal-400 px-3 py-1">
                      {featuredPost.category}
                    </Badge>
                  </div>
                  <h2 className="text-4xl font-serif font-bold mb-6 hover:text-teal-400 transition-colors duration-300 text-white leading-tight">
                    <Link href={`/blog/${featuredPost.slug}`}>
                      {featuredPost.title}
                    </Link>
                  </h2>
                  <p className="text-blue-200 mb-8 line-clamp-3 text-lg leading-relaxed">
                    {featuredPost.excerpt}
                  </p>
                  <div className="flex items-center gap-6 text-sm text-blue-300 mb-8">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-5 w-5" />
                      {new Date(featuredPost.date).toLocaleDateString(language === 'es' ? 'es-ES' : 'en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-5 w-5" />
                      {featuredPost.readTime}
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <Image
                      src={featuredPost.author.avatar}
                      alt={featuredPost.author.name}
                      width={48}
                      height={48}
                      className="rounded-full ring-2 ring-teal-500/30"
                    />
                    <span className="font-semibold text-white text-lg">{featuredPost.author.name}</span>
                  </div>
                  <Button asChild className="bg-teal-500 hover:bg-teal-600 text-white rounded-full px-6 py-3 shadow-lg hover:shadow-teal-500/50 transition-all duration-300 transform hover:scale-105">
                    <Link href={`/blog/${featuredPost.slug}`}>
                      {t.blog.readMore} →
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        )}
      </section>

      {/* Blog Grid - Rediseñado con animaciones stagger */}
      <section className="container mx-auto px-4 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPosts.map((post: Post, index: number) => (
            <Card 
              key={post.id}
              style={{ animationDelay: `${index * 100}ms` }}
              className="overflow-hidden hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 flex flex-col rounded-2xl bg-blue-900/40 backdrop-blur-sm border-2 border-blue-800/50 hover:border-teal-500/50 animate-fade-in group"
            >
              <Link href={`/blog/${post.slug}`}>
                <div className="relative h-64 overflow-hidden rounded-t-2xl">
                  {post.isVideoOnly && post.youtubeId ? (
                    <iframe
                      className="w-full h-full transform group-hover:scale-110 transition-transform duration-700"
                      src={`https://www.youtube.com/embed/${post.youtubeId}?controls=1&modestbranding=1&rel=0`}
                      title={post.videoTitle || post.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  ) : (
                    <>
                      <Image
                        src={post.image}
                        alt={post.title}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                      {post.youtubeId && (
                        <div className="absolute inset-0 flex items-center justify-center bg-black/40 group-hover:bg-black/20 transition-all duration-300">
                          <div className="h-16 w-16 rounded-full bg-white/90 flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300 shadow-xl">
                            <Play className="h-8 w-8 text-teal-500 ml-1" />
                          </div>
                        </div>
                      )}
                    </>
                  )}
                  <div className="absolute top-4 right-4">
                    <Badge variant="secondary" className="capitalize flex items-center gap-2 bg-teal-500/90 backdrop-blur-sm text-white px-3 py-1.5 shadow-lg">
                      {getCategoryIcon(post.category)}
                      {post.category}
                    </Badge>
                  </div>
                </div>
              </Link>
              <CardHeader className="p-6">
                <Link href={`/blog/${post.slug}`}>
                  <h3 className="text-2xl font-serif font-bold line-clamp-2 hover:text-teal-400 transition-colors duration-300 text-white leading-tight">
                    {post.isVideoOnly ? (post.videoTitle || post.title) : post.title}
                  </h3>
                </Link>
              </CardHeader>
              <CardContent className="flex-grow px-6">
                {!post.isVideoOnly && (
                  <>
                    <p className="text-blue-200 line-clamp-3 leading-relaxed mb-4">
                      {post.excerpt}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {post.tags.slice(0, 2).map((tag: string) => (
                        <Badge key={tag} variant="outline" className="text-xs border-teal-500 text-teal-400 hover:bg-teal-500/10 transition-colors duration-200">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </>
                )}
                {post.isVideoOnly && (
                  <div className="flex flex-wrap gap-2">
                    {post.tags.slice(0, 2).map((tag: string) => (
                      <Badge key={tag} variant="outline" className="text-xs border-teal-500 text-teal-400 hover:bg-teal-500/10 transition-colors duration-200">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                )}
              </CardContent>
              <CardFooter className="flex items-center justify-between px-6 pb-6 pt-4 border-t border-blue-800/50">
                <div className="flex items-center gap-3">
                  <Image
                    src={post.author.avatar}
                    alt={post.author.name}
                    width={36}
                    height={36}
                    className="rounded-full ring-2 ring-teal-500/20"
                  />
                  <div className="text-sm">
                    <p className="font-semibold text-white">{post.author.name}</p>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 text-sm text-blue-300">
                  <Clock className="h-4 w-4" />
                  {post.readTime}
                </div>
              </CardFooter>
            </Card>
          ))}
        </div>

        {filteredPosts.length === 0 && (
          <div className="text-center py-20">
            <p className="text-2xl text-blue-200">
              {t.blog.noPosts}
            </p>
          </div>
        )}
      </section>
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