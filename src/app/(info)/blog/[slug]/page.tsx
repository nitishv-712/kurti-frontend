'use client';

import { use } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowLeft, Clock, Calendar, Share2, Bookmark } from 'lucide-react';
import { cn } from '@/utils';

const BLOG_POSTS = [
  { slug: 'how-to-style-your-kurta-set', title: 'How to Style Your Kurta Set for Every Occasion', category: 'Style Guide', excerpt: 'From casual brunches to festive celebrations, discover the art of styling your kurta set with the perfect accessories and footwear.', readTime: '5 min', date: 'May 15, 2025', gradient: 'linear-gradient(135deg, #B8860B 0%, #D4A853 50%, #F5F0E8 100%)' },
  { slug: '5-must-have-sarees', title: '5 Must-Have Sarees in Your Wardrobe', category: 'Wardrobe Essentials', excerpt: 'Every Indian woman deserves a curated saree collection. Here are 5 timeless picks that work for weddings, festivals, and beyond.', readTime: '7 min', date: 'May 10, 2025', gradient: 'linear-gradient(135deg, #6B1C2A 0%, #8B2E3E 50%, #D4A853 100%)' },
  { slug: 'the-art-of-bandhani', title: 'The Art of Bandhani: A Rajasthani Heritage', category: 'Craft Stories', excerpt: 'Explore the centuries-old tie-dye technique of Bandhani, its cultural significance, and how artisans in Rajasthan keep this tradition alive.', readTime: '8 min', date: 'May 5, 2025', gradient: 'linear-gradient(135deg, #EF6C00 0%, #F9A825 50%, #FBF7F0 100%)' },
  { slug: 'summer-ethnic-wear-guide', title: 'Summer Ethnic Wear Guide 2025', category: 'Seasonal', excerpt: 'Beat the heat in style with breathable fabrics, pastel hues, and lightweight silhouettes. Your complete guide to summer ethnic dressing.', readTime: '6 min', date: 'Apr 28, 2025', gradient: 'linear-gradient(135deg, #00838F 0%, #4DB6AC 50%, #E0F2F1 100%)' },
  { slug: 'choosing-perfect-festive-outfit', title: 'Choosing the Perfect Festive Outfit', category: 'Festive', excerpt: 'Diwali, Eid, or Navratri — find the perfect festive ensemble that balances tradition with modern elegance.', readTime: '6 min', date: 'Apr 20, 2025', gradient: 'linear-gradient(135deg, #6A1B9A 0%, #CE93D8 50%, #F3E5F5 100%)' },
  { slug: 'chanderi-silk-every-womans-favorite', title: "Chanderi Silk: Why It's Every Woman's Favorite", category: 'Fabric Focus', excerpt: 'Light, lustrous, and luxurious — discover why Chanderi silk has been a beloved fabric for Indian ethnic wear for centuries.', readTime: '5 min', date: 'Apr 15, 2025', gradient: 'linear-gradient(135deg, #2E7D32 0%, #81C784 50%, #E8F5E9 100%)' },
];

const ARTICLE_CONTENT: Record<string, { content: string[] }> = {
  'how-to-style-your-kurta-set': {
    content: [
      "The humble kurta set has evolved from a traditional staple to a versatile fashion powerhouse. Whether you're heading to a casual brunch, a formal office meeting, or a festive gathering, there's a way to style your kurta set that makes it perfectly appropriate — and absolutely stunning.",
      "For casual outings, pair your cotton kurta set with statement juttis and oxidized silver jewellery. A crossbody bag and oversized sunglasses complete the effortlessly chic look. Opt for lighter fabrics like cotton or mul mul, and choose prints like block print or ikat for a laid-back vibe.",
      "Transitioning to workwear? A well-fitted Chanderi silk kurta with straight-cut pants exudes quiet sophistication. Keep accessories minimal — a delicate gold chain and stud earrings work beautifully. Tuck in a structured tote bag and comfortable heels, and you're boardroom-ready.",
      "For festive occasions, go all out with a richly embroidered kurta set in silk or georgette. Layer with a statement dupatta, add a polki or kundan jewellery set, and finish with embellished potli bag and heeled sandals. Don't shy away from bold colors — emerald green, royal blue, and deep maroon are perennial favorites that photograph beautifully.",
    ],
  },
};

export default function BlogDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const post = BLOG_POSTS.find(p => p.slug === slug) || BLOG_POSTS[0];
  const article = ARTICLE_CONTENT[slug] || ARTICLE_CONTENT['how-to-style-your-kurta-set'];
  const relatedPosts = BLOG_POSTS.filter(p => p.slug !== slug).slice(0, 3);

  return (
    <div className="min-h-screen bg-ivory">
      {/* Hero */}
      <div className="relative h-[40vh] md:h-[50vh]" style={{ background: post.gradient }}>
        <div className="absolute inset-0 bg-black/20" />
        <div className="container-luxury relative h-full flex flex-col justify-end pb-8 md:pb-12">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-sm text-white text-xs font-accent rounded-full mb-3">{post.category}</span>
            <h1 className="font-display text-3xl md:text-5xl text-white max-w-3xl">{post.title}</h1>
          </motion.div>
        </div>
      </div>

      <div className="container-luxury py-8 md:py-12">
        {/* Breadcrumbs */}
        <div className="text-xs font-accent text-warm-gray mb-6 flex items-center gap-2">
          <Link href="/" className="hover:text-gold transition-colors">Home</Link>
          <span>/</span>
          <Link href="/blog" className="hover:text-gold transition-colors">Blog</Link>
          <span>/</span>
          <span className="text-charcoal">{post.title}</span>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Article */}
          <motion.article initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }} className="lg:col-span-3">
            {/* Meta */}
            <div className="flex items-center gap-4 text-sm text-warm-gray font-accent mb-8 pb-6 border-b border-sand">
              <span className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5" /> {post.date}</span>
              <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" /> {post.readTime} read</span>
              <span>By <span className="text-gold">Kurti Pajama Editorial</span></span>
            </div>

            {/* Content */}
            <div className="space-y-6 font-body text-charcoal leading-relaxed text-[15px]">
              {article.content.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>

            {/* Tags */}
            <div className="mt-10 pt-6 border-t border-sand">
              <div className="flex flex-wrap gap-2">
                {['Styling', 'Kurta Sets', 'Fashion Tips', 'Indian Wear', 'Ethnic Fashion'].map(tag => (
                  <span key={tag} className="px-3 py-1.5 bg-beige/50 text-warm-gray text-xs font-accent rounded-full hover:bg-gold/10 hover:text-gold transition-colors cursor-pointer">
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Share */}
            <div className="mt-6 flex items-center gap-3">
              <span className="text-sm font-accent text-warm-gray">Share:</span>
              {['WhatsApp', 'Twitter', 'Pinterest'].map(platform => (
                <button key={platform} className="px-4 py-2 bg-beige/50 text-warm-gray text-xs font-accent rounded-lg hover:bg-gold/10 hover:text-gold transition-colors flex items-center gap-1.5">
                  <Share2 className="w-3 h-3" /> {platform}
                </button>
              ))}
            </div>
          </motion.article>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-6">
              <div className="bg-white rounded-xl p-5 shadow-soft">
                <h3 className="font-accent text-xs uppercase tracking-wider text-gold mb-4">About the Author</h3>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-full bg-gold/20 flex items-center justify-center font-accent text-gold text-sm">KP</div>
                  <div>
                    <p className="font-accent text-sm text-charcoal">Kurti Pajama Editorial</p>
                    <p className="text-xs text-warm-gray">Fashion & Style</p>
                  </div>
                </div>
                <p className="text-xs text-warm-gray font-body">Curating style guides and fashion inspiration for the modern Indian woman.</p>
              </div>

              <button className="w-full flex items-center justify-center gap-2 py-3 border border-sand rounded-lg text-sm font-accent text-charcoal hover:border-gold hover:text-gold transition-colors">
                <Bookmark className="w-4 h-4" /> Save Article
              </button>
            </div>
          </div>
        </div>

        {/* Related Articles */}
        <div className="mt-16">
          <h2 className="font-heading text-2xl text-soft-black mb-6">Related Articles</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {relatedPosts.map((rp, i) => (
              <motion.div key={rp.slug} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                <Link href={`/blog/${rp.slug}`} className="group block">
                  <div className="aspect-[16/10] rounded-xl overflow-hidden mb-3" style={{ background: rp.gradient }}>
                    <div className="w-full h-full group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <span className="text-xs font-accent text-gold">{rp.category}</span>
                  <h3 className="font-heading text-lg text-soft-black group-hover:text-gold transition-colors mt-1 line-clamp-2">{rp.title}</h3>
                  <p className="text-xs text-warm-gray font-accent mt-2">{rp.readTime} • {rp.date}</p>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
