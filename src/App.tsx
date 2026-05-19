/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { 
  Menu, 
  Search, 
  ShoppingCart, 
  ArrowRight, 
  Instagram, 
  Facebook, 
  MapPin, 
  Phone, 
  Mail, 
  BadgeCheck, 
  Compass, 
  Smile, 
  ShieldCheck, 
  Users,
  Send,
  Twitter
} from 'lucide-react';
import { motion } from 'motion/react';
import { useState, useEffect } from 'react';

const CATEGORIES = [
  { id: 1, title: 'Rods & Reels', subtitle: 'Precision Engineered', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD5zqjjdwpKhyiHytw-S5rMZvRg8Q3bKEZBj217Ohf1GvVCXoXhsGJiLwlmMsQBE9Z37EWMuyLOYpHbcdoNNGFzj3OaXeCBo-xMQL1JmN6F2EqtpxxWf5vjp3H7Tb58QGkIYI--Hj6tLhghekK6D0M8owRgtrvQcRRNFv1e857pbFUgT1MFyzZHFM9JNSQRjpHnnvCPz3yYshiwKfDZuKIG6K9CAEzY1_LzZkEnD03KI80zPWALQ8f5gN7K3dp_9P0xy1mjHjq6ixnZ' },
  { id: 2, title: 'Fishing Tackle', subtitle: 'Essential Hardware', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCKz1-1-ajcn2RZVu98wHr4rzHqQS4TREkLm4M-bRJ6HlOSYaAn-3Vz1J-C7KN4JJ3R5jKiElcIm89xXk2ls-4TbAbw2ugZw8gW2o6EgOhrr0JCPLhYAkqAb5XAvzkkTU5VatyC8hDWa_jn6a6Yg8TKQubPNd91zDtM9b1BuSqd1TpNflU7i61YoFDvXoe4SHDzxdUQ0Dnh8pwFLTXrZWqzMnLpFZJcegIEaPqOezkPm71_Ui6hedMNAZnbhe7-doHZx7XPKm2usfA_' },
  { id: 3, title: 'Bait & Accessories', subtitle: 'Field Tested', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDtpQqZXcHk2qOJvhLKdTrnGdH2YBFFNqXme6UJ4X0Gv7Y4xVlp48epv6rkXlVxDKRg6zo3TKec1903tDBXYx3HF4b1WTy43P2eURRXTFXr4A_fpHajDwZJytz6Mdz7Iez6a2p__jiJX_DRxbmisX-ta00eYvsaRFkGL5N6vnMd_3701sWDo8fVMx-6RYgaR28PxXo9-hEvmhv0RHYhQvSMafPLN6fn6FPEdPbDE-SEIKytVDvepjhZDwluNp9tsdRIggL5nU7FOemW' },
  { id: 4, title: 'Outdoor Gear', subtitle: 'All-Weather Utility', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA1S6Mow9uoEglFqVz5e0b5k492R8Xo7NgZUwwxMV3et5e1TUiAOCWz88uGcu8yaRL07kajK64Z2jyH7IUCwJc4YiT19YcXP1vH1vUuX7SPCbbvFv5XIsjv1D-QAGvGZzgdu__ZhXUYEQWHgraN3bvN4krUFO5iSqP3WOOSkBsVBRJL72qWyrxt9VVpYzE7WQOE5JUANg1IYWAeAFh54NetCF8XGNRn4jgmQONbWIX-PWBqSXlLmYXnQK1Amx3Ff7wruQYKOkSZbpS9' },
  { id: 5, title: 'Saltwater Fishing', subtitle: 'Ocean Grade', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB4ynSZ2McSdC28gW7a_y4hhBpBjRXBJH0RcHqdSLLLUDSoU8VH_l6i7H0mso7HZoaSsDMlxPMUv1R7xEe5yB5zuNbk5gTZZYJh1DK_hBJWo7MFl15h5bRC3s6OwC9SI20MVHnrt7JblFHpmslvCBN_tZlgOvwEKBdD96HT6LzY2MW7EP_soSTYRuR3g1bsvGbNznVBnwY4rPManjSjePv41cSL4E8ckCx5AczarwtUEC9krb8MfkEJq0c1f0MWkC_ot7X3JfgfIqMf' },
  { id: 6, title: 'Freshwater Fishing', subtitle: 'Inland Mastery', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC1PUS1ADvseXANIDRbFftWZa5KNQQCob6ZyADJuYNfrKDlZPbRY_mc_chLm6YtFPdftsN_nvSIZbK8utqB3xd_x-P1CTXFHwO4J3wBrsYlampG9ZbabainOc5JOv2i1xLNCGmLAXMWD-ari2GmB4NLoOPdJg1p9kmjYPchQHwr4pUQrT70a5AEuXtAxCivDxLTonziVGRTqugDspvK7M75fAWxiTexws7K7qXEdcVP1JURISk051I5D2nAuzSuLlXi_YZMwf7YF0Pv' },
];

const FEATURES = [
  { icon: BadgeCheck, title: 'Quality Equipment', desc: 'Only the most durable gear from world-class manufacturers.' },
  { icon: Compass, title: 'Local Expertise', desc: 'Decades of knowledge about South African waters.' },
  { icon: Smile, title: 'Friendly Service', desc: 'Real advice from people who actually fish.' },
  { icon: ShieldCheck, title: 'Trusted Gear', desc: 'Battle-tested in the toughest conditions imaginable.' },
  { icon: Users, title: 'Passionate Community', desc: 'Join a network of anglers sharing stories and tips.' },
];

export default function App() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      {/* Navbar */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-background/95 backdrop-blur-md py-4 shadow-xl' : 'bg-transparent py-5 md:py-8'}`}>
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="brand-text text-2xl md:text-3xl tracking-tighter"
          >
            JESSIAH ANGLING
          </motion.div>
          
          <div className="hidden md:flex items-center gap-8 font-mono text-[10px] uppercase tracking-widest">
            {['Gear', 'About', 'Community', 'Contact'].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="text-[#808080] hover:text-white transition-colors">
                {item}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <Search className="w-5 h-5 cursor-pointer hover:text-primary transition-colors" />
            <ShoppingCart className="w-5 h-5 cursor-pointer hover:text-primary transition-colors" />
            <button className="hidden md:block bg-[#1A1A1A] text-white border border-outline px-6 py-2 text-xs font-mono uppercase tracking-widest hover:bg-primary transition-all active:scale-95">
              Shop Gear
            </button>
            <Menu className="md:hidden w-6 h-6 cursor-pointer" />
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <motion.img 
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.5 }}
            className="w-full h-full object-cover brightness-[0.3]" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBa4ywEDuvdZxrQpkQKB_n1F2fQNJuKVzo3dLx9LTuam0zROz1KqDzXFqkT1aPbtBIh7DyEfc53Pquk7DZYTV-2imEZMatPmGFKw1tiUI1FdKLs7s647ykiVpYipwS05nlWfW3olhi0LYbRpn7xdL9nT1RCud1WmD9XTjPo_hD88VvJ1C47j1FZXsR08NRuircSy4sDLNqX1wf3FmoHfntIBdr433qQBa4_cV85HETFpDb8yAVvFVpnqVAtO3BWHZkXl2-iAgedmOKQ" 
            alt="Hero background"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 text-center pt-32 md:pt-0 pb-12">

          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="font-display text-4xl sm:text-5xl md:text-8xl font-black mb-8 leading-[1.1] tracking-tight max-w-5xl mx-auto"
          >
            Built for Anglers Who <span className="text-primary text-glow">Live for the Catch</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-[#808080] max-w-2xl mx-auto mb-10 text-lg md:text-xl font-body leading-relaxed"
          >
            Quality fishing gear, trusted equipment, and everything you need for your next adventure. Engineered for performance, designed for the elements.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex flex-col md:flex-row gap-4 justify-center items-center"
          >
            <button className="w-full md:w-auto bg-primary text-on-primary px-10 py-4 font-mono text-xs uppercase tracking-[0.2em] hover:bg-zinc-100 hover:text-background transition-all active:scale-95 shadow-2xl">
              Shop Gear
            </button>
            <button className="w-full md:w-auto glass px-10 py-4 font-mono text-xs uppercase tracking-[0.2em] hover:bg-white/10 transition-all border border-white/10">
              Contact Us
            </button>
          </motion.div>
        </div>
      </section>

      {/* Featured Categories */}
      <section id="gear" className="py-32 px-6 md:px-12 max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-20 gap-6">
          <div>
            <span className="text-primary font-mono text-[10px] tracking-[0.4em] uppercase mb-3 block">Collections</span>
            <h2 className="text-5xl font-display font-black tracking-tight">Featured Equipment</h2>
          </div>
          <a href="#" className="flex items-center gap-2 text-primary font-mono text-xs uppercase tracking-widest hover:gap-4 transition-all pb-1 border-b border-primary/20">
            View All <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {CATEGORIES.map((cat, idx) => (
            <motion.div 
              key={cat.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group relative h-96 overflow-hidden transition-transform duration-500 cursor-pointer"
            >
              <img src={cat.image} alt={cat.title} className="absolute inset-0 w-full h-full object-cover grayscale brightness-75 group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent group-hover:opacity-60 transition-opacity" />
              <div className="absolute bottom-0 left-0 p-8 w-full">
                <div className="glass p-6 group-hover:bg-white/10 transition-all">
                  <h3 className="text-2xl font-display font-bold mb-1">{cat.title}</h3>
                  <p className="text-[10px] font-mono text-[#808080] uppercase tracking-widest">{cat.subtitle}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-40 bg-zinc-900/40 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-24 items-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="glass aspect-[4/5] overflow-hidden relative z-10 border border-white/5 shadow-2xl">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuA7MvmuJ1Ea1zmpOGF7NpzTjtHHedge2NwWecYikzzMFH0zB1F1MVmRqyjxQaP7aMz_kwWObTMKKj1pgKT5aWZzba_rdrssYvLV3wYERmsr7M9vDRQ8Kd-rl6KD6E9p467Kxm5UnHZslQE0ELzPbPYaVEoE1Gt0NNqws0F_N9d1DCq-RK9mUG6veDhKeDjmccBuQyBA0DfK3YzdeVnHlHxlx_xgvgXGi-WPmjxjmzJCShqwDCYO2kMhBl1bshLhBGr1SkV9OpolYx9J" 
                className="w-full h-full object-cover scale-105" 
                alt="Portrait"
              />
            </div>
            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-primary/20 blur-[100px] -z-0" />
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <span className="text-primary font-mono text-[10px] tracking-[0.3em] uppercase">Our Heritage</span>
            <h2 className="text-5xl font-display font-bold leading-tight">Your Adventure, Our Mission.</h2>
            <p className="text-[#808080] text-lg font-body leading-relaxed">
              Jessiah Angling is dedicated to providing anglers with quality fishing equipment, reliable advice, and gear built for every adventure. Whether you're fishing competitively or just enjoying a weekend on the water, we’ve got you covered.
            </p>
            <div className="grid grid-cols-2 gap-12 pt-6 border-t border-outline">
              <div>
                <p className="text-4xl font-display font-bold text-white mb-1">15+</p>
                <p className="text-[10px] font-mono text-[#808080] uppercase tracking-widest">Years Experience</p>
              </div>
              <div>
                <p className="text-4xl font-display font-bold text-white mb-1">1k+</p>
                <p className="text-[10px] font-mono text-[#808080] uppercase tracking-widest">Local Anglers</p>
              </div>
            </div>
            <button className="bg-[#1A1A1A] border border-outline text-white px-10 py-4 font-mono text-xs uppercase tracking-widest hover:bg-primary transition-all">
              Read Our Story
            </button>
          </motion.div>
        </div>
      </section>

      {/* Social Showcase */}
      <section id="community" className="py-32 bg-background overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-16 text-center mb-16">
          <span className="text-primary font-mono text-[10px] tracking-[0.3em] uppercase mb-4 block">Follow the journey</span>
          <div className="flex items-center justify-center gap-4">
            <h2 className="text-4xl font-display font-bold">@Jessiahangling</h2>
            <div className="flex gap-3">
              <a href="#" className="hover:text-primary transition-colors">
                <Instagram className="w-6 h-6" />
              </a>
              <a href="#" className="hover:text-primary transition-colors">
                <Facebook className="w-6 h-6" />
              </a>
            </div>
          </div>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
          {[
            'https://lh3.googleusercontent.com/aida-public/AB6AXuCeVyQ7fUUnCjfDPGaXwdT0C8qRaf_4JKTxOOAGhGVf1zffkMmtxV5-Rs1bCt3_wGwalx-k3ro4kAD-d6-5v6GPWo2Muh4alWtor3dpAjNohe74k1J96DupUZ0Y19pBIoOQOS65Y2Uc3olm9M7bALkQBdY5D-TXltM-laiaS-nql2r_vfPNISVYdKc_TSCKGDPKEEpCz4hFidBnduNFN7v8HZzAAEgEfUDCPca5qoxxsKXDARJ9sSwYp0rAyQihI8f4PyFWTDXRBfE9',
            'https://lh3.googleusercontent.com/aida-public/AB6AXuCtcsSVh6f4xABJ4_GR_QLZNQjQsHqfTmlpNl9ghEJU2vTbynrWGEqNP_a50mIxjpHnf9EgydHFXJ6HBX4xYCHMTGAecCXmy-viOK64VqjTC0pIjkttYlIHW08NRtZ-n4a40UUx2cvLOkR3DXKPtP_yKsXLDhy5eetkRDlazlIvj91MVD6yoXE26MOjjrSF_LbnxTV5rEGLO-ZkBWWLBO6yP78kwz3TJWulmmLDFtVGPsO9Ta_YL0REq0XRhDxvmgD9BXgjeuF7Vv9Q',
            'https://lh3.googleusercontent.com/aida-public/AB6AXuCAtNMx2a3gsN4gp8XdvcZKBOdXbasexzOLowLERsc14ocOGbGgd69sYj8NI4xuAgUGMfmJly1p1pPWeQ8rwuaoyCdaVFkxOfsYfNDzDBJ4B_5YnVutGhosTYl9Z8Dq-RbwXrgrNcPeHIo8gxqT3iw0qYamXvPcfnfuwtQcou56TJ9qxQ9pNa1-12qfUFmzJ6RcLNUGuVSxfnC69yVJpeUGQVkQ72lE4ZvT3scGppTXn7mQJ39jBDgtXIEtKUuSg_qc_mjcaH7-TL44',
            'https://lh3.googleusercontent.com/aida-public/AB6AXuD4mycQ1NlesAAZkynwU5lua3C8D5fQCPsiR2Zbj2dvLH9k1-gZrCtbArl9K-3SXiApjTKH-ZkApdRUnl2_B1zHYOnN8mq0fXw33mQoJUWNxxGqgIhAqHLqN0XSeIP4RSi-XdQn8HxDizTPaMpFVqLML7qZAJoyLtSVYehxEBQnhRZwWYEyYomRB10dOaUm7hDG6AFFvhq_6x6TUNV9k4c1gqPkLksIc1qNBRRIpqr0Z7fdP07P82kd8H3yoRTLoVE_OOLN71wUoijn'
          ].map((img, i) => (
            <motion.div 
              key={i}
              whileHover={{ scale: 0.98 }}
              className="aspect-square relative group overflow-hidden cursor-pointer"
            >
              <img src={img} alt="Social" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <Instagram className="w-8 h-8 text-white" />
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-32 bg-zinc-900/30">
        <div className="max-w-7xl mx-auto px-6 md:px-16">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {FEATURES.map((feat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass p-8 group hover:bg-white/10 transition-all border border-white/5"
              >
                <feat.icon className="w-8 h-8 text-primary mb-6 transition-transform group-hover:scale-110" />
                <h4 className="font-display font-bold text-sm uppercase tracking-[0.1em] mb-4">{feat.title}</h4>
                <p className="text-[#808080] text-sm leading-relaxed">{feat.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 max-w-7xl mx-auto px-6 md:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div className="space-y-12">
            <div>
              <span className="text-primary font-mono text-[10px] tracking-[0.3em] uppercase mb-4 block">Get in touch</span>
              <h2 className="text-5xl font-display font-bold leading-tight">Find Us At The Water's Edge</h2>
            </div>
            
            <div className="space-y-8">
              {[
                { icon: MapPin, label: 'Our Store', value: '8 Tulshi Rd, Raisethorpe, Pietermaritzburg, South Africa' },
                { icon: Phone, label: 'Phone', value: '067 017 8552' },
                { icon: Mail, label: 'Email', value: 'hello@jessiahangling.com' }
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-6 group">
                  <div className="w-12 h-12 glass flex items-center justify-center group-hover:bg-primary/20 transition-all border border-white/5">
                    <item.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#808080] mb-1">{item.label}</p>
                    <p className="text-white font-body">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="h-64 glass relative overflow-hidden grayscale contrast-125 opacity-20 border border-white/10">
              <div className="absolute inset-0 bg-primary/5" />
              <div className="absolute inset-0 flex items-center justify-center">
                <MapPin className="w-12 h-12 text-primary animate-bounce" />
              </div>
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass p-12 relative overflow-hidden border border-white/10"
          >
            <form className="space-y-8 relative z-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-[10px] font-mono uppercase tracking-widest text-zinc-500">First Name</label>
                  <input className="w-full bg-zinc-800/50 border-b border-zinc-700 focus:border-primary outline-none py-3 text-zinc-100 transition-all" placeholder="John" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-mono uppercase tracking-widest text-zinc-500">Last Name</label>
                  <input className="w-full bg-zinc-800/50 border-b border-zinc-700 focus:border-primary outline-none py-3 text-zinc-100 transition-all" placeholder="Doe" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-mono uppercase tracking-widest text-zinc-500">Email Address</label>
                <input className="w-full bg-zinc-800/50 border-b border-zinc-700 focus:border-primary outline-none py-3 text-zinc-100 transition-all" placeholder="john@example.com" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-mono uppercase tracking-widest text-zinc-500">Subject</label>
                <select className="w-full bg-zinc-800/50 border-b border-zinc-700 focus:border-primary outline-none py-3 text-zinc-100 transition-all appearance-none cursor-pointer">
                  <option>Product Inquiry</option>
                  <option>Gear Advice</option>
                  <option>Partnership</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-mono uppercase tracking-widest text-zinc-500">Message</label>
                <textarea rows={4} className="w-full bg-zinc-800/50 border-b border-zinc-700 focus:border-primary outline-none py-3 text-zinc-100 transition-all resize-none" placeholder="Tell us how we can help..." />
              </div>
              <button className="w-full bg-primary text-on-primary py-5 font-mono text-xs uppercase tracking-[0.2em] hover:bg-white hover:text-black transition-all active:scale-[0.98] shadow-2xl">
                Send Message
              </button>
            </form>
            <div className="absolute -top-20 -right-20 w-64 h-64 bg-primary/5 blur-[80px] -z-0" />
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-zinc-950 border-t border-white/5 py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-16 grid grid-cols-1 md:grid-cols-4 gap-16 md:gap-8">
          <div className="space-y-8">
            <div className="brand-text text-2xl tracking-tighter">JESSIAH ANGLING</div>
            <p className="text-[#808080] font-body text-sm leading-relaxed max-w-xs">
              Premium fishing equipment for the serious angler. Built to withstand the elements, designed for the win.
            </p>
            <div className="flex gap-4">
              {[Instagram, Facebook, Twitter].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 glass border border-outline flex items-center justify-center hover:bg-primary hover:text-white transition-all">
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          <div className="space-y-8">
            <h5 className="font-mono text-[10px] font-bold uppercase tracking-[0.3em] text-white">Quick Links</h5>
            <ul className="space-y-4">
              {['Gear Shop', 'About Us', 'Community', 'Contact'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-[#808080] hover:text-primary transition-colors text-sm font-body">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-8">
            <h5 className="font-mono text-[10px] font-bold uppercase tracking-[0.3em] text-white">Support</h5>
            <ul className="space-y-4">
              {['Privacy Policy', 'Terms of Service', 'Shipping Info', 'Returns'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-[#808080] hover:text-primary transition-colors text-sm font-body">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-8">
            <h5 className="font-mono text-[10px] font-bold uppercase tracking-[0.3em] text-white">Join the List</h5>
            <p className="text-[#808080] text-sm font-body leading-relaxed">
              Receive exclusive offers and early access to new collections.
            </p>
            <div className="flex glass overflow-hidden border border-outline">
              <input className="bg-transparent border-none outline-none text-sm font-body px-4 py-3 w-full" placeholder="Email Address" />
              <button className="bg-primary text-on-primary px-6 hover:bg-white hover:text-black transition-colors">
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 md:px-16 pt-24 mt-24 border-t border-white/5 text-center md:text-left flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-zinc-600 text-xs font-mono uppercase tracking-widest">
            © 2024 Jessiah Angling. Fresh Water Heroes.
          </p>
          <div className="brand-text text-sm opacity-50">JESSIAH ANGLING</div>
        </div>
      </footer>
    </div>
  );
}
