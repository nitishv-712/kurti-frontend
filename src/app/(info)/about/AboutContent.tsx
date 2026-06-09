'use client';

import { motion } from 'framer-motion';
import { Heart, Gem, Leaf, Users, Sparkles, Mail, Phone, ShieldCheck, Award } from 'lucide-react';

const VALUES = [
  { 
    icon: Heart, 
    title: 'Crafted with Love', 
    desc: 'Every piece is made with passion and attention to detail, honoring traditional Indian craftsmanship.',
    color: '#e040a0',
    bg: '#ffd6ee',
  },
  { 
    icon: Gem, 
    title: 'Premium Quality', 
    desc: 'We source the finest fabrics — Chanderi silk, pure cotton, georgette — to ensure lasting elegance.',
    color: '#7c52aa',
    bg: '#eedcff',
  },
  { 
    icon: Leaf, 
    title: 'Sustainable Fashion', 
    desc: 'Committed to ethical manufacturing and eco-friendly practices for a better tomorrow.',
    color: '#0096cc',
    bg: '#c8eaff',
  },
  { 
    icon: Users, 
    title: 'Community First', 
    desc: 'We empower local artisans and weavers, keeping ancient textile traditions alive.',
    color: '#e040a0',
    bg: '#ffd6ee',
  },
];

const ARTISANS = [
  {
    name: 'Ramprasad Maurya',
    location: 'Varanasi, Uttar Pradesh',
    craft: 'Master Chanderi Silk Weaver',
    text: 'Ramprasad has been weaving silk sarees and kurta fabrics for over 35 years, carrying forward a lineage of five generations of weavers.',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&h=300&q=80'
  },
  {
    name: 'Lata Devi',
    location: 'Jaipur, Rajasthan',
    craft: 'Natural Block-Printing Expert',
    text: 'Lata leads a cooperative of 20 block-printing women in her village, using natural indigo and pomegranate dyes to stamp patterns.',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&h=300&q=80'
  },
  {
    name: 'Shabana Begum',
    location: 'Lucknow, Uttar Pradesh',
    craft: 'Chikankari Hand Embroidery Artist',
    text: 'Shabana intricately hand-stitches delicate shadow and jali work onto our cotton kurtas, representing Lucknow\'s rich heritage.',
    image: 'https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?auto=format&fit=crop&w=300&h=300&q=80'
  }
];

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Ethical Sourcing',
    desc: 'We purchase raw, organic cotton and silk fibers directly from agricultural cooperatives at fair market value.',
    color: '#e040a0'
  },
  {
    step: '02',
    title: 'Natural Dyeing',
    desc: 'Artisans boil pomegranate skin, marigold flowers, and natural indigo to dye the yarn in chemical-free vats.',
    color: '#7c52aa'
  },
  {
    step: '03',
    title: 'Hand Looming',
    desc: 'Weavers manually load the dyed yarn onto wooden looms to weave Chanderi and cotton fabrics over several weeks.',
    color: '#0096cc'
  },
  {
    step: '04',
    title: 'Artisan Finishing',
    desc: 'Expert tailors hand-embroider and finish every kurti and pajama set, checking each seam for quality.',
    color: '#e040a0'
  }
];

const BADGES = [
  { icon: ShieldCheck, title: '100% Hand handcrafted', desc: 'Certified handmade textile authenticity.', color: '#0096cc', bg: '#c8eaff' },
  { icon: Award, title: 'Fair Trade Practices', desc: 'Guaranteed fair wages and ethical workshops.', color: '#7c52aa', bg: '#eedcff' },
  { icon: Sparkles, title: 'Premium Fabric', desc: 'Chanderi silk and high-grade organic cotton.', color: '#e040a0', bg: '#ffd6ee' }
];

export default function AboutContent() {
  return (
    <div className="min-h-screen pb-16" style={{ background: '#fef7ff' }}>
      
      {/* SECTION 1: Hero Header Section */}
      <header className="relative w-full min-h-[550px] flex items-center justify-center overflow-hidden rounded-b-[3rem] shadow-[0_8px_32px_rgba(224,64,160,0.1)]">
        <div className="absolute inset-0 z-0">
          <img 
            alt="Artisan at work" 
            className="w-full h-full object-cover object-center" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuANBR07oDeOpndm7UMt-o0qL0Gl3rN3yx4zmNgL_G1tiL_9zt9KCwYAyPkmKtvKGobdz2H5xcptq97Ie2TET_0iFVurm90I8MA08_AwKIaVlSLU5djTDogpdA9JfWgVh-pQeZtZ8O189ecBuZX2Nl5YFRwuciAF-CIbojzoSREQ5M1fLRQTGVbrsWmO4Fv2o34V-JdC3eZEQqYoV7jmxqubbROZs7GFNP5JOWTAX17VBZYqZqTg8t-gBXqv0wCo2rytQWXGTBTCzsSL"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#fef7ff] via-[#fef7ff]/60 to-transparent" />
        </div>
        
        <div className="relative z-10 text-center max-w-4xl px-6 pt-16 flex flex-col items-center">
          <span className="inline-block py-2 px-6 rounded-full bg-[#ffd6ee] text-[#a02070] font-black text-xs mb-6 uppercase tracking-wider shadow-sm bouncy-hover">
            Heart & Soul ✨
          </span>
          <h1 className="text-4xl md:text-6xl font-black mb-6 leading-tight tracking-tight text-[#2e1a28]">
            The Hands That Craft Your Joy
          </h1>
          <p className="text-lg md:text-xl font-bold mb-10 max-w-2xl mx-auto leading-relaxed text-[#604868]">
            Every thread tells a story of heritage, passion, and vibrant tradition.
          </p>
          <a href="#our-story">
            <button className="bg-[#e040a0] text-white px-8 py-3.5 rounded-full font-black bouncy-hover shadow-[0_4px_16px_rgba(224,64,160,0.25)] hover:scale-105 active:scale-95 transition-all">
              Discover Their Magic
            </button>
          </a>
        </div>
      </header>

      {/* SECTION 2: Story Section */}
      <section id="our-story" className="max-w-6xl mx-auto px-6 py-16 md:py-24">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }} 
            whileInView={{ opacity: 1, scale: 1 }} 
            viewport={{ once: true }} 
            className="aspect-[4/5] rounded-[2rem] overflow-hidden shadow-[0_12px_36px_rgba(124,82,170,0.15)] border border-[#dcc8e0]/30 relative flex items-center justify-center" 
            style={{ background: 'linear-gradient(135deg, #7c52aa 0%, #e040a0 100%)' }}
          >
            {/* Soft decorative background circles */}
            <div className="absolute top-10 left-10 w-24 h-24 bg-white/10 rounded-full" />
            <div className="absolute bottom-10 right-10 w-36 h-36 bg-white/10 rounded-full" />
            
            <div className="relative z-10 text-center flex flex-col items-center gap-4">
              <span className="text-8xl animate-pulse" style={{ animationDuration: '3s' }}>🪷</span>
              <span className="text-white font-black text-xl tracking-wide bg-white/20 px-6 py-2 rounded-full backdrop-blur-sm">
                Made in India
              </span>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            viewport={{ once: true }}
            className="flex flex-col gap-6"
          >
            <h2 className="text-3xl md:text-4xl font-black tracking-tight" style={{ color: '#2e1a28' }}>
              Where Tradition Meets Tomorrow
            </h2>
            <div className="space-y-4 font-semibold text-sm md:text-base leading-relaxed" style={{ color: '#604868' }}>
              <p>
                Born from a deep love for India&apos;s rich textile heritage, Kurti Pajama was founded with a simple vision: to make luxury ethnic fashion accessible, modern, and effortlessly elegant.
              </p>
              <p>
                We work directly with skilled artisans across Jaipur, Lucknow, and Varanasi, preserving centuries-old techniques like Chikankari embroidery, Bandhani tie-dye, and Chanderi weaving — while infusing them with contemporary silhouettes that the modern Indian woman loves.
              </p>
              <p>
                Every garment is a canvas of cultural storytelling. From the vibrant hues of Rajasthan to the delicate threadwork of Uttar Pradesh, our collections celebrate the diversity and artistry of Indian craftsmanship.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SECTION 3: Values Section */}
      <section className="bg-white py-16 md:py-24 border-y border-[#dcc8e0]/30 shadow-sm">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 mb-4 rounded-full bg-[#eedcff] text-[#7c52aa] font-black text-xs uppercase tracking-wider shadow-sm">
              What We Believe
            </span>
            <h2 className="text-3xl md:text-4xl font-black mt-2" style={{ color: '#2e1a28' }}>Our Values</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUES.map((v, i) => {
              const Icon = v.icon;
              return (
                <motion.div 
                  key={v.title} 
                  initial={{ opacity: 0, y: 20 }} 
                  whileInView={{ opacity: 1, y: 0 }} 
                  viewport={{ once: true }} 
                  transition={{ delay: i * 0.1 }} 
                  className="bg-[#fef7ff] rounded-[2rem] p-6 text-center border border-[#dcc8e0]/30 shadow-[0_4px_16px_rgba(124,82,170,0.02)] bouncy-hover"
                >
                  <div 
                    className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm"
                    style={{ backgroundColor: v.bg, color: v.color }}
                  >
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-black mb-3" style={{ color: '#2e1a28' }}>{v.title}</h3>
                  <p className="text-sm font-semibold leading-relaxed" style={{ color: '#604868' }}>{v.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 4: Artisan Spotlight Section */}
      <section className="max-w-6xl mx-auto px-6 py-16 md:py-24">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 mb-4 rounded-full bg-[#ffd6ee] text-[#e040a0] font-black text-xs uppercase tracking-wider shadow-sm">
            Meet the Makers
          </span>
          <h2 className="text-3xl md:text-4xl font-black mt-2" style={{ color: '#2e1a28' }}>Artisan Spotlight</h2>
          <p className="text-sm font-semibold mt-2" style={{ color: '#604868' }}>Bringing you closer to the creators behind every stitch.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {ARTISANS.map((a, i) => (
            <motion.div
              key={a.name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white rounded-[2rem] p-6 border border-[#dcc8e0]/30 shadow-card bouncy-hover"
            >
              <div className="w-24 h-24 rounded-full overflow-hidden mx-auto mb-6 border-4 border-[#ffd6ee] shadow-sm">
                <img src={a.image} alt={a.name} className="w-full h-full object-cover" />
              </div>
              <h3 className="text-xl font-black text-center" style={{ color: '#2e1a28' }}>{a.name}</h3>
              <p className="text-xs font-black text-center" style={{ color: '#e040a0' }}>{a.craft}</p>
              <p className="text-xs font-semibold text-center mt-1" style={{ color: '#7c52aa' }}>📍 {a.location}</p>
              <p className="text-sm font-semibold text-center mt-4 leading-relaxed" style={{ color: '#604868' }}>
                &ldquo;{a.text}&rdquo;
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* SECTION 5: Craftsmanship Process Section */}
      <section className="bg-white py-16 md:py-24 border-y border-[#dcc8e0]/30">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 mb-4 rounded-full bg-[#c8eaff] text-[#0096cc] font-black text-xs uppercase tracking-wider shadow-sm">
              Our Journey
            </span>
            <h2 className="text-3xl md:text-4xl font-black mt-2" style={{ color: '#2e1a28' }}>The Craftsmanship Process</h2>
            <p className="text-sm font-semibold mt-2" style={{ color: '#604868' }}>How a simple thread transforms into pure joy.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            {PROCESS_STEPS.map((s, i) => (
              <motion.div
                key={s.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative pl-6 border-l-2"
                style={{ borderColor: s.color }}
              >
                <div 
                  className="absolute -left-[17px] top-0 w-8 h-8 rounded-full flex items-center justify-center font-black text-xs text-white"
                  style={{ backgroundColor: s.color }}
                >
                  {s.step}
                </div>
                <h3 className="text-lg font-black mb-2" style={{ color: '#2e1a28' }}>{s.title}</h3>
                <p className="text-sm font-semibold leading-relaxed" style={{ color: '#604868' }}>{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: Premium Trust Badges Section */}
      <section className="max-w-6xl mx-auto px-6 py-16 md:py-24">
        <div className="bg-[#fbf2fb] border border-[#dcc8e0]/30 rounded-[2.5rem] p-8 md:p-12 shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {BADGES.map((b, i) => {
              const Icon = b.icon;
              return (
                <motion.div
                  key={b.title}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-start gap-4"
                >
                  <div 
                    className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0"
                    style={{ backgroundColor: b.bg, color: b.color }}
                  >
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-black" style={{ color: '#2e1a28' }}>{b.title}</h3>
                    <p className="text-sm font-semibold mt-1 leading-relaxed" style={{ color: '#604868' }}>{b.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 7: Contact / Artisan Support CTA */}
      <section className="max-w-4xl mx-auto px-6 pb-8 text-center flex flex-col items-center gap-6">
        <h2 className="text-3xl font-black tracking-tight" style={{ color: '#2e1a28' }}>
          Connect with the Craft
        </h2>
        <p className="font-semibold text-sm max-w-lg mx-auto" style={{ color: '#604868' }}>
          Have ideas, partnership inquiries, or want to learn more about our artisans? We would love to talk!
        </p>
        <div className="mt-4 flex flex-col sm:flex-row gap-6 justify-center items-center text-sm font-black">
          <a href="tel:+918929725016" className="flex items-center gap-2 text-[#7c52aa] hover:underline decoration-2 underline-offset-4">
            <Phone className="w-4 h-4" />
            +91 89297 25016
          </a>
          <a href="mailto:kurtipajama6@gmail.com" className="flex items-center gap-2 text-[#e040a0] hover:underline decoration-2 underline-offset-4">
            <Mail className="w-4 h-4" />
            kurtipajama6@gmail.com
          </a>
        </div>
      </section>

    </div>
  );
}
