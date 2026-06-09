'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { Clock, Calendar, ArrowRight, Heart, Sparkles, Send } from 'lucide-react';
import { formatDate, cn } from '@/utils';

const BLOG_POSTS = [
  {
    slug: 'the-art-of-hand-block-printing',
    title: 'The Art of Hand-Block Printing',
    excerpt: 'Dive into the colorful world of our master craftsmen. Discover how generations of skill translate into the vibrant patterns that bring every Kurti to life.',
    category: 'Artisan Stories',
    readTime: '5 min read',
    date: '2026-05-24',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBVH8LsKAS6p1bbIJWuGGPxTKAPwBhL3hJIhNJoPYYPTomu-RO4efNjkt8POMTbZfi_kTmdMVwmebamsoujtnE-VrE1z-qhCLp3DSYSa2iWsC888BKo-X7HkdmTTQO3B3Z3Ykuw6mi6E82F_3F2bdbB_BZ8uZLtrUKtkavokXD0qRZr1IJlUNyit74LiTE9KGT7exm8oYvlYl3zXSpS2yzvvg_Lk5KVBDiqDPMLjGel-uskixu8T1cVRtLdEGeSWdlL9C-0EA5qkSTV',
    featured: true,
    shadowClass: 'shadow-[0_8px_32px_rgba(224,64,160,0.15)]',
    color: '#e040a0',
  },
  {
    slug: '5-ways-to-style-your-everyday-kurti',
    title: '5 Ways to Style Your Everyday Kurti',
    excerpt: 'From casual coffee runs to festive evenings, discover versatile ways to elevate your comfort without compromising on joy.',
    category: 'Style Guides',
    readTime: '4 min read',
    date: '2026-05-22',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDDXmzH_ztzjKOt5SUosfy4-5QT9bfl4vdgXMky5PsYl9qjf4ty0p-GEJQAqIE5QOLz43I3JwR5n17eC0JpVK3RW3GNgIH66tFqY3MW37tF09SzcWpzg5V3C6SV4m6vJhUBOrOQY0cFDKkL1mp2w0VLeNsQxAvtqb7KrYbH6n56BdTUGi6Ktusbwu7AT56YWE_kG4DFL15qo4TZIbDJtlplG9OJn10-sMSE6QwjJhfHp4GizUiB__FYvm4ftH8Ly5WewDLqw82IYX_v',
    shadowClass: 'shadow-[0_8px_24px_rgba(124,82,170,0.12)]',
    color: '#7c52aa',
  },
  {
    slug: 'meet-meera-the-hands-behind-the-threads',
    title: 'Meet Meera: The Hands Behind the Threads',
    excerpt: 'A candid conversation with one of our lead weavers about finding joy in every stitch and the community that supports her.',
    category: 'Behind the Scenes',
    readTime: '6 min read',
    date: '2026-05-18',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBiH6I-8Bndxp-FFXL5SsxtaMx3tq7pYfRSPZuutqgF5_kMOFm3H-_0jy8uGgMxgpoS6NreWHRp5CpjuNmpwwpxSNVLkz3LTdq0HFfjp-fWTpWcPeMVnC42oS0AzkZkSgdl0wM3eh4OPCOcxxrHgNqc85yX3JN0nr_hBDPk3FaMftFKQSJCsMtHt44k9J_WFcc9aXvMfKoy1gPpkfFszYp73xBRqLEnwEmayAdliCOnxaQAQLpzixCimkm1LgmmwSAA4T2UJW9Qui02',
    shadowClass: 'shadow-[0_8px_24px_rgba(0,150,204,0.12)]',
    color: '#0096cc',
  },
  {
    slug: 'why-cozy-is-our-favorite-color',
    title: "Why 'Cozy' is Our Favorite Color",
    excerpt: 'Exploring the science and soul of comfortable clothing, and why feeling good is the first step to looking good.',
    category: 'Comfort First',
    readTime: '5 min read',
    date: '2026-05-12',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCz81M3GRzQaSvBRD8TRfUTWSxuLc9Iz3wcvlZO8lJcsi8tu6cWPyKIk33hEYpk6WYowOg4Zy2mmTjgTtDYNtxpigU28vbtu3cdEzC9XRH4IqUMQgbHnCn54Q-hx7MJ6klkePm4hszg2zjgru0FRaVWF2AgJHBPLdwe6cqBBLx1nU7Qzv9ab5pN1Em2EgrMN3BtDTMlrl5tkLnSQDNZ49eHipceDDTps_r4H24umaeorui2r7PiWNxXoMNr1WoylBi5ZkzeHtRSZ3b4',
    shadowClass: 'shadow-[0_8px_24px_rgba(224,64,160,0.12)]',
    color: '#e040a0',
  },
  {
    slug: 'chanderi-silk-why-it-is-every-womans-favorite',
    title: "Chanderi Silk: Why It Is Every Woman's Favorite",
    excerpt: 'Lightweight, lustrous, and effortlessly elegant — discover why Chanderi silk from Madhya Pradesh continues to captivate fashion lovers across India.',
    category: 'Behind the Scenes',
    readTime: '5 min read',
    date: '2026-05-05',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuANBR07oDeOpndm7UMt-o0qL0Gl3rN3yx4zmNgL_G1tiL_9zt9KCwYAyPkmKtvKGobdz2H5xcptq97Ie2TET_0iFVurm90I8MA08_AwKIaVlSLU5djTDogpdA9JfWgVh-pQeZtZ8O189ecBuZX2Nl5YFRwuciAF-CIbojzoSREQ5M1fLRQTGVbrsWmO4Fv2o34V-JdC3eZEQqYoV7jmxqubbROZs7GFNP5JOWTAX17VBZYqZqTg8t-gBXqv0wCo2rytQWXGTBTCzsSL',
    shadowClass: 'shadow-[0_8px_24px_rgba(124,82,170,0.12)]',
    color: '#7c52aa',
  },
];

const CATEGORIES = ['All Stories', 'Artisan Stories', 'Style Guides', 'Behind the Scenes', 'Comfort First'] as const;

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState<string>('All Stories');
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    setSubscribed(true);
    setEmail('');
    setTimeout(() => setSubscribed(false), 5000);
  };

  const featuredPost = BLOG_POSTS.find(p => p.featured) || BLOG_POSTS[0];
  
  const filteredPosts = activeCategory === 'All Stories' 
    ? BLOG_POSTS.filter(p => !p.featured)
    : BLOG_POSTS.filter(p => p.category === activeCategory && !p.featured);

  return (
    <div className="min-h-screen pb-16" style={{ background: '#fef7ff' }}>
      
      {/* Page Header */}
      <section className="px-6 py-12 md:py-20 text-center max-w-2xl mx-auto space-y-4">
        <h1 className="text-4xl md:text-6xl font-black tracking-tight" style={{ color: '#e040a0' }}>
          Stories of Joy
        </h1>
        <p className="text-base md:text-lg font-bold" style={{ color: '#604868' }}>
          Explore the vibrant threads that connect our artisans, our styles, and you.
        </p>
      </section>

      <div className="max-w-6xl mx-auto px-6 space-y-16">
        
        {/* 1. Hero Story Banner */}
        <section className="relative rounded-[2rem] overflow-hidden shadow-[0_12px_40px_rgba(224,64,160,0.15)] bg-[#fbf2fb] group cursor-pointer border border-[#dcc8e0]/30">
          <Link href={`/blog/${featuredPost.slug}`} className="block">
            <div className="absolute inset-0 z-0">
              <img 
                alt="Hand block printing" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                src={featuredPost.image}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2e1a28]/90 via-[#2e1a28]/40 to-transparent" />
            </div>
            
            <div className="relative z-10 flex flex-col justify-end min-h-[460px] p-8 md:p-12">
              <div className="flex items-center gap-3 mb-4">
                <span className="bg-[#e040a0] text-white px-4 py-1.5 rounded-full text-xs font-black tracking-wider uppercase shadow-sm">
                  Featured
                </span>
                <span className="text-[#fef7ff] font-bold text-xs flex items-center gap-1">
                  <Clock className="w-4 h-4 text-[#ffd6ee]" /> {featuredPost.readTime}
                </span>
              </div>
              
              <h2 className="text-3xl md:text-5xl font-black text-white mb-4 leading-tight group-hover:text-[#ffd6ee] transition-colors tracking-tight">
                {featuredPost.title}
              </h2>
              
              <p className="text-white/95 text-base md:text-lg max-w-2xl mb-8 font-semibold leading-relaxed">
                {featuredPost.excerpt}
              </p>
              
              <div>
                <button className="bg-[#e040a0] text-white px-8 py-3.5 rounded-full font-black text-base bouncy-hover shadow-[0_4px_16px_rgba(224,64,160,0.25)] flex items-center gap-2">
                  Read Story
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </Link>
        </section>

        {/* 2. Category Filter */}
        <section className="py-2 border-y border-[#dcc8e0]/30">
          <div className="flex overflow-x-auto gap-4 pb-2 w-full scrollbar-none snap-x">
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className="snap-start shrink-0 px-6 py-3 rounded-full font-black text-sm transition-all bouncy-hover shadow-sm"
                  style={{
                    background: isActive ? '#e040a0' : '#f8eef8',
                    color: isActive ? '#fff' : '#604868',
                    boxShadow: isActive ? '0 4px 12px rgba(224, 64, 160, 0.25)' : 'none'
                  }}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </section>

        {/* 3. Editorial Grid */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredPosts.map((post) => (
              <motion.article 
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                key={post.slug} 
                className={cn(
                  "bg-white rounded-[2rem] overflow-hidden flex flex-col h-full cursor-pointer group border border-[#dcc8e0]/30 bouncy-hover shadow-sm hover:shadow-md",
                  post.shadowClass
                )}
              >
                <Link href={`/blog/${post.slug}`} className="flex flex-col h-full">
                  <div className="relative h-56 overflow-hidden bg-[#ffd6ee]">
                    <img 
                      alt={post.title} 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                      src={post.image}
                    />
                    <div className="absolute top-4 left-4">
                      <span className="bg-[#eedcff] text-[#7c52aa] px-3.5 py-1 rounded-full text-xs font-black uppercase tracking-wider shadow-sm">
                        {post.category}
                      </span>
                    </div>
                  </div>
                  
                  <div className="p-6 flex flex-col flex-grow gap-4">
                    <h3 className="text-xl font-black group-hover:text-primary transition-colors leading-snug" style={{ color: '#2e1a28' }}>
                      {post.title}
                    </h3>
                    
                    <p className="font-semibold text-sm leading-relaxed flex-grow" style={{ color: '#604868' }}>
                      {post.excerpt}
                    </p>
                    
                    <div className="flex items-center justify-between mt-auto pt-4 border-t border-[#f8eef8]">
                      <span className="text-xs font-black" style={{ color: '#604868' }}>
                        {formatDate(post.date)}
                      </span>
                      <button className="text-white p-2 rounded-full transition-colors flex items-center justify-center bg-[#eedcff] group-hover:bg-[#e040a0]">
                        <ArrowRight className="w-4 h-4 text-[#7c52aa] group-hover:text-white" />
                      </button>
                    </div>
                  </div>
                </Link>
              </motion.article>
            ))}
          </AnimatePresence>
        </section>

        {/* 4. 'Meet the Artisan' Spotlight */}
        <section className="bg-[#eedcff] rounded-[2.5rem] p-8 md:p-12 lg:p-16 flex flex-col lg:flex-row items-center gap-12 relative overflow-hidden shadow-[0_8px_32px_rgba(124,82,170,0.06)] border border-[#dcc8e0]/30">
          {/* Decorative blobs */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#ffd6ee] rounded-full mix-blend-multiply filter blur-3xl opacity-50 -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#c8eaff] rounded-full mix-blend-multiply filter blur-3xl opacity-50 translate-y-1/2 -translate-x-1/2" />
          
          <div className="lg:w-1/2 relative z-10 flex justify-center">
            <div className="relative w-60 h-60 md:w-72 md:h-72">
              <div className="absolute inset-0 bg-[#e040a0] rounded-full translate-x-3 translate-y-3 shadow-[0_4px_16px_rgba(224,64,160,0.2)]" />
              <img 
                alt="Artisan Portrait" 
                className="relative z-10 w-full h-full object-cover rounded-full border-4 border-white shadow-md" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCKeyscYC_Lrh4PhEVUtNRZwvOe2wTKNvcyuN4_EubCt4-7g6jkbFL0eQb9Xv1DSA_sGkblou4C6qQ0QN4_yIPbWvgaFeFNtL-ViaTunNI7Wr_vCXXAmlLGuZXTi3_ZA1rsN9CyRphxP1PzvAOHDDmuqCl8UFiJ3uBHFFrovRYkleWTU4LePwOJp3cyY8aJ09a2NAR0YMD90HXaenRDvBOVR4Vz0N_AgCYSoliiuD2Z-xCJeISxTPDxPXD-uCsIyC7CCDksijP4sut0"
              />
            </div>
          </div>
          
          <div className="lg:w-1/2 space-y-6 relative z-10 text-center lg:text-left">
            <span className="text-[#7c52aa] font-black tracking-widest uppercase text-xs">Artisan Spotlight</span>
            <h2 className="text-3xl md:text-4xl font-black" style={{ color: '#2e1a28' }}>Priya&apos;s Colorful Journey</h2>
            <p className="text-base font-bold leading-relaxed italic" style={{ color: '#604868' }}>
              &ldquo;Every block I place, every color I mix, carries a little piece of my heart. When you wear these prints, I hope you feel the joy we felt making them.&rdquo;
            </p>
            <div className="pt-2">
              <Link href="/about">
                <button className="bg-[#7c52aa] text-white px-8 py-3.5 rounded-full font-black bouncy-hover shadow-[0_4px_16px_rgba(124,82,170,0.2)] flex items-center justify-center gap-2 mx-auto lg:mx-0">
                  Read Priya&apos;s Full Story
                  <ArrowRight className="w-5 h-5" />
                </button>
              </Link>
            </div>
          </div>
        </section>

        {/* 5. Newsletter Signup */}
        <section className="bg-white rounded-[2.5rem] p-10 md:p-16 text-center shadow-[0_12px_40px_rgba(224,64,160,0.06)] border border-[#dcc8e0]/30 max-w-4xl mx-auto relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-br from-[#ffd6ee]/30 to-[#eedcff]/30 transition-transform duration-700 group-hover:scale-110 pointer-events-none" />
          
          <div className="relative z-10 space-y-6 flex flex-col items-center">
            <div className="w-16 h-16 rounded-full bg-[#ffd6ee] flex items-center justify-center text-3xl shadow-sm border border-[#dcc8e0]/20 mb-2">
              💖
            </div>
            
            <h2 className="text-3xl md:text-4xl font-black" style={{ color: '#2e1a28' }}>Join the Joy</h2>
            
            <p className="text-sm md:text-base font-semibold max-w-lg mx-auto" style={{ color: '#604868' }}>
              Subscribe to our newsletter for the latest stories, exclusive styling tips, and early access to new collections.
            </p>
            
            <form onSubmit={handleSubscribe} className="w-full mt-4 flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
              <input 
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-grow bg-[#fef7ff] rounded-full px-6 py-4 border-2 border-transparent focus:border-[#e040a0] focus:ring-0 text-[#2e1a28] placeholder-[#604868]/70 font-bold text-base transition-colors shadow-inner" 
                placeholder="Enter your email address" 
                type="email"
              />
              <button 
                type="submit"
                className="bg-[#e040a0] text-white px-8 py-4 rounded-full font-black text-base bouncy-hover shadow-[0_4px_16px_rgba(224,64,160,0.25)] whitespace-nowrap flex items-center justify-center gap-2"
              >
                <span>Subscribe</span>
                <Send className="w-4 h-4" />
              </button>
            </form>

            <AnimatePresence>
              {subscribed && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="bg-[#c8eaff] text-[#005580] px-6 py-2.5 rounded-full font-bold text-sm"
                >
                  🎉 Thank you for subscribing! Keep an eye on your inbox.
                </motion.div>
              )}
            </AnimatePresence>
            
            <p className="text-xs font-semibold" style={{ color: '#604868' }}>We respect your inbox. No spam, just joy.</p>
          </div>
        </section>

      </div>
    </div>
  );
}

