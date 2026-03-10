/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Menu, 
  X, 
  ChevronRight, 
  Instagram, 
  Send, 
  Mail, 
  Phone, 
  ExternalLink,
  TrendingUp,
  Palette,
  Search,
  Zap,
  CheckCircle2,
  ArrowRight
} from 'lucide-react';

// --- Components ---

const GlassCard = ({ children, className = "", delay = 0 }: { children: React.ReactNode, className?: string, delay?: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6, delay }}
    whileHover={{ y: -5, transition: { duration: 0.2 } }}
    className={`glass rounded-[24px] p-[26px] ${className}`}
  >
    {children}
  </motion.div>
);

const IconContainer = ({ children, className = "" }: { children: React.ReactNode, className?: string }) => (
  <div className={`w-12 h-12 rounded-full glass flex items-center justify-center text-ios-blue mb-4 ${className}`}>
    {children}
  </div>
);

const SectionTitle = ({ children, subtitle }: { children: React.ReactNode, subtitle?: string }) => (
  <div className="text-center mb-12">
    {subtitle && (
      <motion.span 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="text-ios-blue font-semibold tracking-wider uppercase text-xs mb-2 block"
      >
        {subtitle}
      </motion.span>
    )}
    <motion.h2 
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      className="text-3xl md:text-4xl font-bold text-ios-text-primary"
    >
      {children}
    </motion.h2>
  </div>
);

// --- Sections ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'Process', href: '#process' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'py-4' : 'py-6'}`}>
      <div className="max-w-7xl mx-auto px-6">
        <div className={`glass-nav rounded-full px-6 py-3 flex items-center justify-between transition-all duration-300 ${isScrolled ? 'shadow-lg' : ''}`}>
          <a href="#home" className="text-xl font-bold tracking-tight text-ios-text-primary flex items-center gap-2">
            <div className="w-8 h-8 bg-ios-blue rounded-lg flex items-center justify-center text-white text-sm">A</div>
            Alok Gfx
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                className="text-sm font-medium text-ios-text-secondary hover:text-ios-blue transition-colors relative group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-ios-blue transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
            <a 
              href="#contact" 
              className="bg-ios-blue text-white px-5 py-2 rounded-full text-sm font-semibold hover:bg-ios-blue/90 transition-all glow-button"
            >
              Hire Me
            </a>
          </div>

          {/* Mobile Toggle */}
          <button 
            className="md:hidden text-ios-text-primary"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-24 left-6 right-6 md:hidden z-40"
          >
            <div className="glass rounded-3xl p-6 flex flex-col gap-4">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-lg font-medium text-ios-text-primary py-2 border-b border-black/5 last:border-0"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen pt-32 pb-20 overflow-hidden flex items-center">
      {/* Background Glows */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-ios-blue/10 blur-[120px] rounded-full"></div>
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-ios-accent-glow/10 blur-[120px] rounded-full"></div>

      <div className="max-w-7xl mx-auto px-6 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span className="text-xs font-semibold text-ios-text-secondary uppercase tracking-widest">Available for Projects</span>
            </motion.div>
            
            <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6 text-ios-text-primary">
              High CTR <br />
              <span className="text-gradient">YouTube Thumbnail</span> <br />
              Designer
            </h1>
            
            <p className="text-xl text-ios-text-secondary mb-10 max-w-lg leading-relaxed">
              I design scroll-stopping thumbnails that help creators get more clicks and views. Elevate your channel with premium visuals.
            </p>

            <div className="flex flex-wrap gap-4">
              <a 
                href="#portfolio" 
                className="bg-ios-blue text-white px-8 py-4 rounded-2xl font-bold text-lg flex items-center gap-2 glow-button"
              >
                View Portfolio <ChevronRight size={20} />
              </a>
              <a 
                href="#contact" 
                className="glass text-ios-text-primary px-8 py-4 rounded-2xl font-bold text-lg hover:bg-white/30 transition-all"
              >
                Let's Talk
              </a>
            </div>

            <div className="mt-12 flex items-center gap-6">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <img 
                    key={i}
                    src={`https://picsum.photos/seed/user${i}/100/100`} 
                    alt="Client" 
                    className="w-10 h-10 rounded-full border-2 border-white"
                    referrerPolicy="no-referrer"
                  />
                ))}
              </div>
              <p className="text-sm text-ios-text-secondary">
                Trusted by <span className="font-bold text-ios-text-primary">50+</span> creators worldwide
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative"
          >
            <div className="relative z-10 glass p-4 rounded-[32px] rotate-3 hover:rotate-0 transition-transform duration-500">
              <img 
                src="https://picsum.photos/seed/thumbnail-hero/800/450" 
                alt="Featured Thumbnail" 
                className="rounded-[24px] shadow-2xl w-full"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-6 -left-6 glass p-4 rounded-2xl shadow-xl animate-bounce-slow">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-emerald-500/20 rounded-full flex items-center justify-center text-emerald-600">
                    <TrendingUp size={20} />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-ios-text-secondary uppercase">Average CTR</p>
                    <p className="text-lg font-bold text-ios-text-primary">+12.5%</p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Decorative elements */}
            <div className="absolute -top-10 -right-10 w-32 h-32 glass rounded-full blur-2xl opacity-50"></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-ios-blue/5 blur-3xl -z-10"></div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="py-20 bg-white/30">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="glass p-3 rounded-[32px] inline-block">
              <img 
                src="https://picsum.photos/seed/alok/600/800" 
                alt="Alok Gfx" 
                className="rounded-[24px] w-full max-w-md"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 glass p-6 rounded-3xl max-w-[200px]">
              <p className="text-sm italic text-ios-text-secondary">
                "Design is not just how it looks, but how it converts."
              </p>
            </div>
          </motion.div>

          <div>
            <SectionTitle subtitle="The Designer">Meet Alok Gfx</SectionTitle>
            <motion.p 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-lg text-ios-text-secondary leading-relaxed mb-8"
            >
              My name is Alok Gfx. I specialize in creating high click-through-rate YouTube thumbnails designed to capture attention and increase video views. 
            </motion.p>
            <motion.p 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-lg text-ios-text-secondary leading-relaxed mb-10"
            >
              My design approach focuses on bold visuals, curiosity-driven composition, and strong emotional reactions. I understand the psychology of the click and how to make your content stand out in a crowded feed.
            </motion.p>

            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="text-ios-blue" size={20} />
                <span className="font-medium">Psychology-driven</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="text-ios-blue" size={20} />
                <span className="font-medium">High Contrast</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="text-ios-blue" size={20} />
                <span className="font-medium">Fast Delivery</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="text-ios-blue" size={20} />
                <span className="font-medium">Unlimited Revisions</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Stats = () => {
  const stats = [
    { label: "Thumbnails Designed", value: "150+", icon: <Palette size={24} /> },
    { label: "Content Niches", value: "Multiple", icon: <Search size={24} /> },
    { label: "Design Specialist", value: "Creative", icon: <Zap size={24} /> },
  ];

  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stats.map((stat, i) => (
            <div key={i}>
              <GlassCard delay={i * 0.1} className="text-center group">
                <div className="flex justify-center">
                  <IconContainer className="group-hover:scale-110 transition-transform">
                    {stat.icon}
                  </IconContainer>
                </div>
                <h3 className="text-4xl font-bold mb-2 text-ios-text-primary">{stat.value}</h3>
                <p className="text-ios-text-secondary font-medium uppercase tracking-wider text-xs">{stat.label}</p>
              </GlassCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Portfolio = () => {
  const projects = [
    { title: "Gaming Mastery", category: "Gaming", desc: "High energy gaming thumbnail with dynamic lighting.", img: "https://picsum.photos/seed/game1/800/450" },
    { title: "Finance Secrets", category: "Finance", desc: "Clean, professional look for high-value finance content.", img: "https://picsum.photos/seed/finance1/800/450" },
    { title: "Tech Review", category: "Technology", desc: "Sleek product showcase with premium text effects.", img: "https://picsum.photos/seed/tech1/800/450" },
    { title: "Vlog Adventure", category: "Lifestyle", desc: "Emotional storytelling through vibrant color grading.", img: "https://picsum.photos/seed/vlog1/800/450" },
    { title: "Cooking Challenge", category: "Food", desc: "Mouth-watering visuals that drive instant clicks.", img: "https://picsum.photos/seed/food1/800/450" },
    { title: "Fitness Journey", category: "Health", desc: "Motivational imagery with bold, impactful typography.", img: "https://picsum.photos/seed/fitness1/800/450" },
  ];

  return (
    <section id="portfolio" className="py-20">
      <div className="max-w-7xl mx-auto px-6">
        <SectionTitle subtitle="My Work">Featured Portfolio</SectionTitle>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group"
            >
              <div className="glass rounded-[32px] p-4 overflow-hidden h-full flex flex-col">
                <div className="relative overflow-hidden rounded-[24px] mb-6 aspect-video">
                  <img 
                    src={project.img} 
                    alt={project.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="glass px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider text-ios-text-primary">
                      {project.category}
                    </span>
                  </div>
                  <div className="absolute inset-0 bg-ios-blue/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-ios-blue shadow-xl">
                      <ExternalLink size={20} />
                    </div>
                  </div>
                </div>
                <h3 className="text-xl font-bold mb-2 group-hover:text-ios-blue transition-colors">{project.title}</h3>
                <p className="text-ios-text-secondary text-sm leading-relaxed mb-4 flex-grow">
                  {project.desc}
                </p>
                <div className="pt-4 border-t border-black/5 flex items-center justify-between">
                  <span className="text-xs font-bold text-ios-blue uppercase tracking-widest">View Details</span>
                  <ArrowRight size={16} className="text-ios-blue group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <button className="glass px-10 py-4 rounded-2xl font-bold text-ios-text-primary hover:bg-white/40 transition-all flex items-center gap-2 mx-auto">
            Load More Projects <Zap size={18} className="text-ios-blue" />
          </button>
        </div>
      </div>
    </section>
  );
};

const Process = () => {
  const steps = [
    { title: "Research", desc: "Understanding video topic and audience to find the perfect angle.", icon: <Search size={24} /> },
    { title: "Concept", desc: "Developing scroll-stopping thumbnail ideas that spark curiosity.", icon: <Palette size={24} /> },
    { title: "Design", desc: "Creating high contrast visual design with premium assets.", icon: <Zap size={24} /> },
    { title: "Optimize", desc: "Final tweaks to ensure maximum click-through rate across all devices.", icon: <TrendingUp size={24} /> },
  ];

  return (
    <section id="process" className="py-20 bg-white/30">
      <div className="max-w-7xl mx-auto px-6">
        <SectionTitle subtitle="Workflow">My Design Process</SectionTitle>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, i) => (
            <div key={i} className="relative group">
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-12 left-full w-full h-[2px] bg-linear-to-r from-ios-blue/30 to-transparent -z-10"></div>
              )}
              <GlassCard className="h-full text-center">
                <div className="flex justify-center">
                  <IconContainer className="group-hover:bg-ios-blue group-hover:text-white transition-all duration-300">
                    {step.icon}
                  </IconContainer>
                </div>
                <h3 className="text-xl font-bold mb-3">{i + 1}. {step.title}</h3>
                <p className="text-ios-text-secondary text-sm leading-relaxed">
                  {step.desc}
                </p>
              </GlassCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  const contacts = [
    { name: "Email", value: "uralokgfx@gmail.com", href: "mailto:uralokgfx@gmail.com", icon: <Mail size={20} />, color: "bg-blue-500" },
    { name: "Telegram", value: "@uralokgfx", href: "https://t.me/uralokgfx", icon: <Send size={20} />, color: "bg-sky-500" },
    { name: "Instagram", value: "@uralokgfx", href: "https://www.instagram.com/uralokgfx", icon: <Instagram size={20} />, color: "bg-pink-500" },
    { name: "Phone", value: "+91 7562874360", href: "tel:+917562874360", icon: <Phone size={20} />, color: "bg-emerald-500" },
  ];

  return (
    <section id="contact" className="py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="glass rounded-[40px] p-8 md:p-16 overflow-hidden relative">
          {/* Background Decor */}
          <div className="absolute -top-20 -right-20 w-80 h-80 bg-ios-blue/10 blur-[100px] rounded-full"></div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to boost <br /><span className="text-gradient">your views?</span></h2>
              <p className="text-lg text-ios-text-secondary mb-10 leading-relaxed">
                Let's collaborate and create something amazing for your channel. I'm currently accepting new projects and would love to hear from you.
              </p>
              
              <div className="space-y-4">
                {contacts.map((contact, i) => (
                  <motion.a
                    key={i}
                    href={contact.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ x: 10 }}
                    className="flex items-center gap-4 p-4 glass rounded-2xl hover:bg-white/40 transition-all group"
                  >
                    <div className={`w-10 h-10 rounded-xl ${contact.color} text-white flex items-center justify-center shadow-lg`}>
                      {contact.icon}
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-ios-text-secondary uppercase tracking-widest">{contact.name}</p>
                      <p className="font-semibold text-ios-text-primary">{contact.value}</p>
                    </div>
                    <ExternalLink size={16} className="ml-auto text-ios-text-secondary opacity-0 group-hover:opacity-100 transition-opacity" />
                  </motion.a>
                ))}
              </div>
            </div>

            <div className="glass p-8 rounded-[32px]">
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-ios-text-secondary uppercase tracking-widest ml-1">Name</label>
                    <input type="text" placeholder="Your Name" className="w-full bg-white/50 border border-black/5 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-ios-blue/50 transition-all" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-ios-text-secondary uppercase tracking-widest ml-1">Email</label>
                    <input type="email" placeholder="your@email.com" className="w-full bg-white/50 border border-black/5 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-ios-blue/50 transition-all" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-ios-text-secondary uppercase tracking-widest ml-1">Channel Link</label>
                  <input type="text" placeholder="youtube.com/@yourchannel" className="w-full bg-white/50 border border-black/5 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-ios-blue/50 transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-ios-text-secondary uppercase tracking-widest ml-1">Message</label>
                  <textarea rows={4} placeholder="Tell me about your project..." className="w-full bg-white/50 border border-black/5 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-ios-blue/50 transition-all resize-none"></textarea>
                </div>
                <button className="w-full bg-ios-blue text-white py-4 rounded-2xl font-bold text-lg glow-button flex items-center justify-center gap-2">
                  Send Message <Send size={18} />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-12 border-t border-black/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-ios-blue rounded-lg flex items-center justify-center text-white text-sm">A</div>
            <span className="text-xl font-bold tracking-tight">Alok Gfx</span>
          </div>
          
          <p className="text-ios-text-secondary text-sm">
            © {new Date().getFullYear()} Alok Gfx. All rights reserved. Designed with ❤️ for high CTR.
          </p>
          
          <div className="flex items-center gap-6">
            <a href="https://t.me/uralokgfx" target="_blank" rel="noopener noreferrer" className="text-ios-text-secondary hover:text-ios-blue transition-colors">
              <Send size={20} />
            </a>
            <a href="https://www.instagram.com/uralokgfx" target="_blank" rel="noopener noreferrer" className="text-ios-text-secondary hover:text-ios-blue transition-colors">
              <Instagram size={20} />
            </a>
            <a href="mailto:uralokgfx@gmail.com" className="text-ios-text-secondary hover:text-ios-blue transition-colors">
              <Mail size={20} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen selection:bg-ios-blue/20">
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <About />
        <Portfolio />
        <Process />
        <Contact />
      </main>
      <Footer />
      
      {/* Floating Action Button for Mobile */}
      <motion.a
        href="https://t.me/uralokgfx"
        target="_blank"
        rel="noopener noreferrer"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-6 right-6 w-14 h-14 bg-ios-blue text-white rounded-full flex items-center justify-center shadow-2xl z-40 md:hidden glow-button"
      >
        <Send size={24} />
      </motion.a>
    </div>
  );
}
