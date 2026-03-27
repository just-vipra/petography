/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Menu, 
  X, 
  Globe, 
  ArrowRight, 
  Instagram, 
  Twitter, 
  Facebook, 
  Camera, 
  Heart, 
  Star,
  Mail,
  Phone,
  MapPin
} from 'lucide-react';

// --- Types ---
interface NavItem {
  label: string;
  href: string;
}

interface GalleryItem {
  id: number;
  title: string;
  category: string;
  imageUrl: string;
}

// --- Data ---
const NAV_ITEMS: NavItem[] = [
  { label: 'HOME', href: '#home' },
  { label: 'ABOUT', href: '#about' },
  { label: 'SERVICES', href: '#services' },
  { label: 'GALLERY', href: '#gallery' },
  { label: 'CONTACT', href: '#contact' },
];

const GALLERY: GalleryItem[] = [
  { id: 1, title: 'Golden Retriever', category: 'PORTRAIT', imageUrl: 'https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&q=80&w=800' },
  { id: 2, title: 'Feline Grace', category: 'EDITORIAL', imageUrl: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80&w=800' },
  { id: 3, title: 'Wild Spirit', category: 'ACTION', imageUrl: 'https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?auto=format&fit=crop&q=80&w=800' },
  { id: 4, title: 'Urban Paws', category: 'STREET', imageUrl: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&q=80&w=800' },
  { id: 5, title: 'Majestic Maine', category: 'PORTRAIT', imageUrl: 'https://images.unsplash.com/photo-1533738363-b7f9aef128ce?auto=format&fit=crop&q=80&w=800' },
  { id: 6, title: 'Park Life', category: 'ACTION', imageUrl: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&q=80&w=800' },
];

const SERVICES = [
  { title: 'STUDIO PORTRAITS', description: 'High-end lighting and backdrops for a timeless look.', price: 'FROM ₹450' },
  { title: 'EDITORIAL SESSIONS', description: 'Story-driven photography for brands and magazines.', price: 'FROM ₹800' },
  { title: 'ACTION & OUTDOOR', description: 'Capturing the raw energy of your pet in nature.', price: 'FROM ₹350' },
  { title: 'LUXURY ALBUMS', description: 'Custom designed, fine-art printed heirloom books.', price: 'FROM ₹1200' },
];

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${scrolled ? 'bg-beige/90 backdrop-blur-md py-4' : 'py-8'}`}>
      <div className="max-w-[1800px] mx-auto px-6 md:px-12 flex justify-between items-center" style={{ color: '#ffff00' }}>
        <div className="flex flex-col">
          <span className="text-[10px] font-bold tracking-widest opacity-60 uppercase">INDIA</span>
          <span className="text-[10px] font-bold tracking-widest opacity-60 uppercase">( 09:21 AM )</span>
        </div>

        <div className="hidden md:flex gap-12">
          <div className="flex flex-col items-center">
            <a href="#home" className="text-[11px] font-bold tracking-widest hover:text-accent transition-colors">HOME</a>
            <a href="#gallery" className="text-[11px] font-bold tracking-widest opacity-60 hover:opacity-100 transition-opacity">PROJECTS</a>
          </div>
          <div className="flex flex-col items-center">
            <a href="#services" className="text-[11px] font-bold tracking-widest hover:text-accent transition-colors">SERVICES</a>
            <a href="#gallery" className="text-[11px] font-bold tracking-widest opacity-60 hover:opacity-100 transition-opacity">COLLECTIONS</a>
          </div>
          <div className="flex flex-col items-center">
            <a href="#about" className="text-[11px] font-bold tracking-widest hover:text-accent transition-colors">ABOUT US</a>
            <a href="#contact" className="text-[11px] font-bold tracking-widest opacity-60 hover:opacity-100 transition-opacity">CONTACT</a>
          </div>
        </div>

        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 hover:bg-ink/5 rounded-full transition-colors"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-beige border-t border-ink/10 py-12 px-6 md:px-12 shadow-2xl"
          >
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="flex flex-col gap-6">
                {NAV_ITEMS.map((item) => (
                  <a 
                    key={item.label}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className="text-5xl md:text-7xl font-display uppercase hover:text-accent transition-colors"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
              <div className="flex flex-col justify-end gap-8">
                <p className="text-xl max-w-sm opacity-70">
                  Capturing the soul of your companions through a luxury editorial lens.
                </p>
                <div className="flex gap-6">
                  <Instagram className="cursor-pointer hover:text-accent" />
                  <Twitter className="cursor-pointer hover:text-accent" />
                  <Facebook className="cursor-pointer hover:text-accent" />
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="home" className="relative h-screen w-full overflow-hidden bg-beige md:p-6">
      <div className="relative h-full w-full rounded-[2rem] overflow-hidden">
        {/* Background Image */}
        <img 
          src="https://images.unsplash.com/photo-1534361960057-19889db9621e?auto=format&fit=crop&q=80&w=2000" 
          alt="Luxury Pet Photography"
          className="absolute inset-0 w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60" />

        {/* Content Overlay */}
        <div className="absolute inset-0 flex flex-col justify-between p-8 md:p-16">
          <div className="relative">
            <motion.h1 
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="text-[18vw] md:text-[14vw] font-display leading-[0.8] text-accent uppercase tracking-tighter"
            >
              PETO<br />GRAPHY
            </motion.h1>
            
            <div className="mt-8 flex flex-wrap gap-4 md:gap-8">
              {['PORTRAIT', 'EDITORIAL', 'ACTION', 'DOCUMENTARY'].map((cat) => (
                <span key={cat} className="text-[10px] md:text-xs font-bold text-accent tracking-widest border border-accent/30 px-3 py-1 rounded-full">
                  ( {cat} )
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-end md:items-center gap-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-white/10 backdrop-blur-md rounded-full border border-white/20">
                <Globe className="text-white" size={24} />
              </div>
              <p className="text-white/80 text-sm max-w-[200px] leading-tight">
                Who believes that photography is the ultimate form of self-expression.
              </p>
            </div>
            
            <div className="text-right">
              <span className="text-[10px] font-bold text-accent tracking-widest block uppercase">PROFESSIONAL</span>
              <span className="text-[10px] font-bold text-accent tracking-widest block uppercase">PHOTOGRAPHER</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="py-24 px-6 md:px-12 bg-beige">
      <div className="max-w-[1800px] mx-auto">
        <div className="flex flex-col md:flex-row gap-16 items-start">
          <div className="w-full md:w-1/2">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-2 h-2 bg-ink rounded-full" />
              <span className="text-xs font-bold tracking-[0.3em] uppercase opacity-60">ABOUT ME</span>
            </div>
            <h2 className="text-5xl md:text-8xl font-heading font-light leading-tight mb-12">
              WE CAPTURE THE <span className="italic font-serif">SOUL</span> OF YOUR COMPANIONS.
            </h2>
            <p className="text-xl md:text-2xl opacity-70 leading-relaxed max-w-2xl">
              Based in India, Petography is a boutique studio dedicated to elevating pet photography into a fine art form. We don't just take pictures; we create editorial masterpieces that celebrate the unique character and elegance of your pets.
            </p>
            <button className="mt-12 group flex items-center gap-4 text-xs font-bold tracking-widest uppercase border-b border-ink pb-2 hover:text-accent hover:border-accent transition-all">
              LEARN MORE <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />
            </button>
          </div>
          <div className="w-full md:w-1/2 relative">
            <div className="aspect-[3/4] rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&q=80&w=1000" 
                alt="Photographer with dog"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-8 -left-8 bg-ink text-beige p-8 rounded-2xl hidden md:block">
              <p className="text-4xl font-display mb-2">3+</p>
              <p className="text-[10px] font-bold tracking-widest uppercase opacity-60">YEARS OF EXCELLENCE</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Gallery = () => {
  return (
    <section id="gallery" className="py-24 bg-ink text-beige">
      <div className="max-w-[1800px] mx-auto px-6 md:px-12">
        <div className="flex justify-between items-end mb-16">
          <div>
            <div className="flex items-center gap-4 mb-4">
              <div className="w-2 h-2 bg-accent rounded-full" />
              <span className="text-xs font-bold tracking-[0.3em] uppercase text-accent">PORTFOLIO</span>
            </div>
            <h2 className="text-5xl md:text-7xl font-heading font-light">SELECTED WORKS</h2>
          </div>
          <p className="hidden md:block text-xs font-bold tracking-widest opacity-40 uppercase">VIEW ALL (24)</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {GALLERY.map((item, index) => (
            <motion.div 
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative aspect-[4/5] overflow-hidden rounded-2xl cursor-pointer"
            >
              <img 
                src={item.imageUrl} 
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                <span className="text-[10px] font-bold tracking-widest text-accent mb-2">{item.category}</span>
                <h3 className="text-3xl font-display">{item.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  return (
    <section id="services" className="py-24 bg-beige">
      <div className="max-w-[1800px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
          <div>
            <div className="flex items-center gap-4 mb-8">
              <div className="w-2 h-2 bg-ink rounded-full" />
              <span className="text-xs font-bold tracking-[0.3em] uppercase opacity-60">SERVICES</span>
            </div>
            <h2 className="text-5xl md:text-8xl font-heading font-light leading-tight mb-12">
              TAILORED <br />
              <span className="italic font-serif">EXPERIENCES</span>
            </h2>
            <div className="aspect-video rounded-3xl overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1544568100-847a948585b9?auto=format&fit=crop&q=80&w=1000" 
                alt="Service showcase"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
          
          <div className="flex flex-col justify-center gap-12">
            {SERVICES.map((service, index) => (
              <div key={index} className="group border-b border-ink/10 pb-8 flex justify-between items-start hover:border-accent transition-colors">
                <div>
                  <h3 className="text-2xl md:text-4xl font-heading font-medium mb-4 group-hover:text-accent transition-colors">{service.title}</h3>
                  <p className="text-lg opacity-60 max-w-md">{service.description}</p>
                </div>
                <span 
                  className="text-sm font-bold tracking-widest text-accent"
                  style={{ color: '#000000' }}
                >
                  {service.price}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  return (
    <section className="py-24 bg-ink text-beige overflow-hidden">
      <div className="max-w-[1800px] mx-auto px-6 md:px-12">
        <div className="flex flex-col items-center text-center mb-16">
          <Star className="text-accent mb-6" size={32} fill="currentColor" />
          <h2 className="text-4xl md:text-6xl font-heading font-light max-w-4xl">
            "THE MOST STUNNING PORTRAITS OF MY DOG I HAVE EVER SEEN. TRULY ARTISTIC AND PROFESSIONAL."
          </h2>
          <div className="mt-8">
            <p className="text-xl font-display uppercase tracking-widest">VIPRA R</p>
            <p className="text-xs opacity-40 tracking-widest uppercase mt-2">GRAPHIC DESIGNER & DOG MOM</p>
          </div>
        </div>
      </div>
      
      {/* Marquee effect */}
      <div className="flex whitespace-nowrap overflow-hidden border-y border-beige/10 py-8">
        <motion.div 
          animate={{ x: [0, -1000] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="flex gap-12 items-center text-8xl md:text-[12rem] font-display text-stroke opacity-20"
        >
          <span>PETOGRAPHY</span>
          <span>EDITORIAL</span>
          <span>LUXURY</span>
          <span>ARTISTIC</span>
          <span>PETOGRAPHY</span>
          <span>EDITORIAL</span>
          <span>LUXURY</span>
          <span>ARTISTIC</span>
        </motion.div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-beige">
      <div className="max-w-[1800px] mx-auto px-6 md:px-12">
        <div className="bg-ink text-beige rounded-[3rem] p-8 md:p-24 overflow-hidden relative">
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-5xl md:text-8xl font-heading font-light leading-none mb-8">
                LET'S CREATE <br />
                <span className="text-accent italic font-serif">MAGIC.</span>
              </h2>
              <p className="text-xl opacity-70 max-w-md mb-12">
                Ready to immortalize your companion? Reach out for a consultation and let's discuss your vision.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <Mail className="text-accent" />
                  <span className="text-xl">HELLO@PETOGRAPHY.COM</span>
                </div>
                <div className="flex items-center gap-4">
                  <Phone className="text-accent" />
                  <span className="text-xl">+91 1234567890</span>
                </div>
                <div className="flex items-center gap-4">
                  <MapPin className="text-accent" />
                  <span className="text-xl">MUMBAI, INDIA</span>
                </div>
              </div>
            </div>

            <form className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold tracking-widest uppercase opacity-40">YOUR NAME</label>
                  <input type="text" className="w-full bg-transparent border-b border-beige/20 py-4 focus:border-accent outline-none transition-colors" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold tracking-widest uppercase opacity-40">EMAIL ADDRESS</label>
                  <input type="email" className="w-full bg-transparent border-b border-beige/20 py-4 focus:border-accent outline-none transition-colors" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold tracking-widest uppercase opacity-40">PET TYPE & BREED</label>
                <input type="text" className="w-full bg-transparent border-b border-beige/20 py-4 focus:border-accent outline-none transition-colors" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold tracking-widest uppercase opacity-40">MESSAGE</label>
                <textarea rows={4} className="w-full bg-transparent border-b border-beige/20 py-4 focus:border-accent outline-none transition-colors resize-none" />
              </div>
              <button className="w-full py-6 bg-accent text-ink font-bold tracking-widest uppercase rounded-full hover:bg-white transition-colors">
                SEND INQUIRY
              </button>
            </form>
          </div>
          
          {/* Decorative background element */}
          <div className="absolute top-0 right-0 w-1/2 h-full bg-accent/5 -skew-x-12 translate-x-1/4 pointer-events-none" />
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-beige pt-24 pb-12 px-6 md:px-12 border-t border-ink/5">
      <div className="max-w-[1800px] mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-24">
          <div className="flex flex-col gap-6">
            <h2 className="text-4xl font-display text-accent">PETOGRAPHY</h2>
            <p className="max-w-xs opacity-60">
              Luxury editorial pet photography for the discerning owner. Based in India, available worldwide.
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 gap-16">
            <div className="flex flex-col gap-4">
              <span className="text-[10px] font-bold tracking-widest uppercase opacity-40">NAVIGATION</span>
              <a href="#home" className="text-sm font-medium hover:text-accent">HOME</a>
              <a href="#about" className="text-sm font-medium hover:text-accent">ABOUT</a>
              <a href="#gallery" className="text-sm font-medium hover:text-accent">GALLERY</a>
              <a href="#contact" className="text-sm font-medium hover:text-accent">CONTACT</a>
            </div>
            <div className="flex flex-col gap-4">
              <span className="text-[10px] font-bold tracking-widest uppercase opacity-40">SOCIAL</span>
              <a href="#" className="text-sm font-medium hover:text-accent">INSTAGRAM</a>
              <a href="#" className="text-sm font-medium hover:text-accent">TWITTER</a>
              <a href="#" className="text-sm font-medium hover:text-accent">FACEBOOK</a>
              <a href="#" className="text-sm font-medium hover:text-accent">LINKEDIN</a>
            </div>
            <div className="flex flex-col gap-4">
              <span className="text-[10px] font-bold tracking-widest uppercase opacity-40">LEGAL</span>
              <a href="#" className="text-sm font-medium hover:text-accent">PRIVACY POLICY</a>
              <a href="#" className="text-sm font-medium hover:text-accent">TERMS OF SERVICE</a>
              <a href="#" className="text-sm font-medium hover:text-accent">COOKIE POLICY</a>
            </div>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-center pt-12 border-t border-ink/10 gap-6">
          <p className="text-[10px] font-bold tracking-widest uppercase opacity-40">
            © 2026 PETOGRAPHY STUDIO. ALL RIGHTS RESERVED.
          </p>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold tracking-widest uppercase opacity-40">DESIGNED BY</span>
            <span className="text-[10px] font-bold tracking-widest uppercase">LUXE CREATIVE</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="relative">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Gallery />
        <Services />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
