import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ChevronRight, ThumbsUp, Star, Phone, Mail, MapPin,
  CheckCircle2, ShieldCheck, Clock, ArrowRight,
  Plus, Minus, Quote, ExternalLink, Award,
  Home, Instagram, Twitter
} from 'lucide-react';
import Navbar from './components/Navbar';
import ConsultationForm from './components/ConsultationForm';

const services = [
  {
    id: 'slate-tile',
    title: "Slate & Tile Roofing",
    desc: "Premium slate and tile installations for luxury properties. Durable, weather-resistant, and aesthetically unmatched.",
    image: "/images/slate-tile.png"
  },
  {
    id: 'flat-roofs',
    title: "Flat Roof Specialists",
    desc: "Modern EPDM and GRP flat roofing solutions. 100% waterproof, long-lasting, and perfect for extensions or garages.",
    image: "/images/flat-roof.png"
  },
  {
    id: 'soffits-fascias',
    title: "Soffits & Fascias",
    desc: "Protect your roofline with high-quality uPVC soffits and fascias. Low maintenance and improves curb appeal.",
    image: "/images/soffits-fascias.png"
  },
  {
    id: 'chimney-repairs',
    title: "Chimney Repairs",
    desc: "Expert repointing, leadwork, and structural repairs for chimneys of all sizes. Prevent leaks before they start.",
    image: "/images/chimney-repairs.png"
  }
];

const faqs = [
  {
    q: "How much does a new flat roof cost?",
    a: "Flat roof costs vary based on size and material (EPDM vs GRP). Typically, prices start from £1,200 for a standard garage. We provide fixed, no-obligation quotes with no hidden fees."
  },
  {
    q: "How long does a slate installation take?",
    a: "A full slate roof replacement usually takes 7-14 days depending on the complexity and weather conditions. We ensure your home remains watertight throughout the process."
  },
  {
    q: "Are you fully insured?",
    a: "Yes, we hold £5M Public Liability Insurance and all our work comes with a 10-25 year backed guarantee for your complete peace of mind."
  },
  {
    q: "Do you offer emergency repairs?",
    a: "Absolutely. If you have a leaking roof, call us immediately. We aim to provide same-day emergency call-outs across Staffordshire."
  }
];

const testimonials = [
  {
    name: "Sarah Jenkins",
    location: "Stafford",
    text: "G & J Roofing Ltd fixed our leaking chimney the same day we called. Professional, clean, and very reasonably priced. Highly recommend!",
    stars: 5
  },
  {
    name: "Mark Thompson",
    location: "Cannock",
    text: "The new slate roof looks incredible. The attention to detail on the leadwork is second to none. A truly premium service.",
    stars: 5
  },
  {
    name: "David Wilson",
    location: "Hanley",
    text: "Replaced our old flat roof with EPDM. No more leaks and it looks great. The team was punctual and left no mess behind.",
    stars: 5
  }
];

const areas = [
  "Stafford", "Hanley", "Burslem", "Cannock", "Lichfield",
  "Tamworth", "Newcastle-under-Lyme", "Stoke-on-Trent", "Stone", "Uttoxeter"
];

function FAQItem({ q, a }: { q: string; a: string }) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-white/10">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-6 flex items-center justify-between text-left group focus:outline-none focus:ring-2 focus:ring-brand-orange rounded-lg px-2 my-1"
        aria-expanded={isOpen}
      >
        <span className="text-lg font-bold uppercase tracking-wider group-hover:text-brand-orange motion-reduce:transition-none transition-colors">{q}</span>
        {isOpen ? <Minus className="text-brand-orange" /> : <Plus className="group-hover:text-brand-orange motion-reduce:transition-none transition-colors" />}
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <p className="pb-6 text-white/60 leading-relaxed">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function App() {
  return (
    <div className="relative min-h-screen bg-brand-navy overflow-x-hidden">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-32 pb-20">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1635424824849-1b09bdcc55b1?q=80&w=2070&auto=format&fit=crop"
            alt="Aerial View of Residential Roofs"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-navy/90 via-brand-navy/60 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-brand-navy via-transparent to-brand-navy/20"></div>
        </div>

        <div className="container mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            {/* Trust Badges Above the Fold */}
            <div className="flex flex-wrap items-center gap-6 mb-8">
              <div className="flex items-center gap-2 glass px-4 py-2 rounded-full">
                <div className="flex">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} className="w-3 h-3 fill-brand-orange text-brand-orange" />
                  ))}
                </div>
                <span className="text-[10px] font-bold uppercase tracking-widest">4.9/5 Google Rating</span>
              </div>
              <div className="flex items-center gap-2 glass px-4 py-2 rounded-full">
                <Award className="w-3 h-3 text-brand-orange" />
                <span className="text-[10px] font-bold uppercase tracking-widest">25+ Years Experience</span>
              </div>
              <div className="flex items-center gap-2 glass px-4 py-2 rounded-full">
                <ShieldCheck className="w-3 h-3 text-brand-orange" />
                <span className="text-[10px] font-bold uppercase tracking-widest">Checkatrade Approved</span>
              </div>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold leading-[1.1] mb-6 tracking-tight">
              PROTECT YOUR HOME WITH A <br />
              <span className="text-brand-orange">ROOF BUILT TO LAST.</span>
            </h1>

            <p className="text-lg md:text-xl text-white/70 mb-10 leading-relaxed max-w-xl">
              Stop worrying about the next rainstorm. Staffordshire's #1 rated roofing specialists delivering leak-free guarantees, premium materials, and zero hidden fees. Book your free roof inspection today.
            </p>

            <div className="flex flex-wrap gap-4">
              <button className="bg-brand-orange hover:bg-brand-orange-hover text-white px-8 py-4 rounded-lg font-bold uppercase tracking-widest flex items-center gap-2 motion-reduce:transition-none transition-all shadow-xl shadow-brand-orange/20 group focus:outline-none focus:ring-2 focus:ring-brand-orange focus:ring-offset-2 focus:ring-offset-brand-navy">
                Claim Free Inspection
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 motion-reduce:transition-none transition-transform" />
              </button>

              <a href="tel:01785123456" className="glass px-8 py-4 rounded-lg font-bold uppercase tracking-widest hover:bg-white/10 motion-reduce:transition-none transition-all flex items-center gap-2 focus:outline-none focus:ring-2 focus:ring-brand-orange focus:ring-offset-2 focus:ring-offset-brand-navy">
                <Phone className="w-5 h-5 text-brand-orange" />
                Call Now
              </a>
            </div>

            {/* De-risking signals */}
            <div className="mt-12 flex flex-wrap gap-8">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-brand-orange" />
                <span className="text-xs font-bold uppercase tracking-widest text-white/60">£5M Public Liability</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-brand-orange" />
                <span className="text-xs font-bold uppercase tracking-widest text-white/60">No Hidden Fees</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-brand-orange" />
                <span className="text-xs font-bold uppercase tracking-widest text-white/60">20 Year Guarantee</span>
              </div>
            </div>
          </motion.div>

          <div className="flex justify-center lg:justify-end">
            <ConsultationForm />
          </div>
        </div>
      </section>

      {/* How it Works Section */}
      <section className="py-24 bg-black/20 border-b border-white/5">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4 uppercase tracking-tight">Our Proven 3-Step Process</h2>
            <p className="text-white/50 text-lg max-w-2xl mx-auto leading-relaxed">We've eliminated the stress from roofing. Here's exactly what happens when you reach out.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="glass p-8 rounded-3xl relative text-center">
              <div className="w-14 h-14 bg-brand-orange text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-6 shadow-lg shadow-brand-orange/20">1</div>
              <h3 className="text-xl font-bold uppercase tracking-wider mb-4">Request a Consultation</h3>
              <p className="text-white/60 text-sm leading-relaxed">Fill out our simple form or call us directly. We'll listen to your needs and schedule a convenient time to visit.</p>
            </div>
            <div className="glass p-8 rounded-3xl relative text-center">
              <div className="w-14 h-14 bg-brand-orange text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-6 shadow-lg shadow-brand-orange/20">2</div>
              <h3 className="text-xl font-bold uppercase tracking-wider mb-4">Free Honest Inspection</h3>
              <p className="text-white/60 text-sm leading-relaxed">Our experts conduct a thorough, no-obligation inspection of your roof and provide a transparent, fixed-price quote.</p>
            </div>
            <div className="glass p-8 rounded-3xl relative text-center">
              <div className="w-14 h-14 bg-brand-orange text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-6 shadow-lg shadow-brand-orange/20">3</div>
              <h3 className="text-xl font-bold uppercase tracking-wider mb-4">We Go To Work</h3>
              <p className="text-white/60 text-sm leading-relaxed">Once approved, our trusted team completes the job on time, leaving your property spotless and fully protected.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-32 bg-brand-navy relative">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mb-20">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 uppercase tracking-tight">Services Designed For Peace Of Mind</h2>
            <p className="text-white/50 text-lg leading-relaxed">We provide dedicated expertise for every aspect of your roof. No generic solutions—just master craftsmanship tailored to your property's specific needs so you never have to worry about a leak again.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service) => (
              <motion.div
                key={service.id}
                whileHover={{ y: -10 }}
                tabIndex={0}
                className="glass-dark rounded-2xl overflow-hidden group cursor-pointer focus:outline-none focus:ring-2 focus:ring-brand-orange focus:ring-offset-2 focus:ring-offset-brand-navy"
              >
                <div className="h-48 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-110 motion-reduce:transition-none transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-8">
                  <h3 className="text-xl font-bold mb-4 uppercase tracking-wider group-hover:text-brand-orange motion-reduce:transition-none transition-colors">{service.title}</h3>
                  <p className="text-white/50 text-sm leading-relaxed mb-6">{service.desc}</p>
                  <div className="flex items-center gap-2 text-brand-orange font-bold text-xs uppercase tracking-widest">
                    Learn More <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Before & After Gallery */}
      <section id="projects" className="py-32 bg-black/20">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 uppercase tracking-tight">Before & After</h2>
            <p className="text-white/50 text-lg">See the transformation. We take pride in turning damaged, aging roofs into pristine, long-lasting assets for your home.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {[
              {
                before: "/images/slate-before.png",
                after: "/images/slate-after.png",
                title: "Slate Replacement - Stafford"
              },
              {
                before: "/images/flat-before.png",
                after: "/images/flat-after.png",
                title: "Flat Roof Overhaul - Cannock"
              }
            ].map((project, idx) => (
              <div key={idx} className="space-y-6">
                <div className="grid grid-cols-2 gap-4 h-64 md:h-80">
                  <div className="relative rounded-2xl overflow-hidden">
                    <img src={project.before} alt="Before" className="w-full h-full object-cover grayscale" referrerPolicy="no-referrer" />
                    <div className="absolute top-4 left-4 glass px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">Before</div>
                  </div>
                  <div className="relative rounded-2xl overflow-hidden">
                    <img src={project.after} alt="After" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    <div className="absolute top-4 left-4 bg-brand-orange px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">After</div>
                  </div>
                </div>
                <h3 className="text-xl font-bold uppercase tracking-wider text-center">{project.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="py-32 bg-brand-navy">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <div className="max-w-2xl">
              <h2 className="text-4xl md:text-5xl font-bold mb-6 uppercase tracking-tight">Real Customer Feedback</h2>
              <p className="text-white/50 text-lg">Don't just take our word for it. We've built a reputation for excellence across Staffordshire, one roof at a time.</p>
            </div>
            <div className="flex items-center gap-4 glass p-6 rounded-2xl">
              <div className="text-right">
                <p className="text-2xl font-bold">4.9/5</p>
                <p className="text-[10px] font-bold uppercase tracking-widest text-white/40">Average Rating</p>
              </div>
              <div className="w-px h-10 bg-white/10"></div>
              <div className="flex flex-col items-center">
                <div className="flex">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} className="w-4 h-4 fill-brand-orange text-brand-orange" />
                  ))}
                </div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-white/40 mt-1">500+ Reviews</p>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((t, idx) => (
              <div key={idx} className="glass-dark p-10 rounded-3xl relative">
                <Quote className="absolute top-6 right-8 w-12 h-12 text-white/5" />
                <div className="flex mb-6">
                  {[...Array(t.stars)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-brand-orange text-brand-orange" />
                  ))}
                </div>
                <p className="text-lg text-white/80 italic mb-8 leading-relaxed">"{t.text}"</p>
                <div>
                  <p className="font-bold uppercase tracking-widest">{t.name}</p>
                  <p className="text-xs text-brand-orange font-bold uppercase tracking-widest mt-1">{t.location}, Staffordshire</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-32 bg-black/20">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-20">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-8 uppercase tracking-tight">Common Questions</h2>
              <p className="text-white/50 text-lg mb-12 leading-relaxed">We believe in complete transparency. If you have a question that isn't answered here, feel free to give us a call or request a consultation.</p>

              <div className="glass p-8 rounded-3xl">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-full bg-brand-orange flex items-center justify-center">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-bold uppercase tracking-widest">Need immediate help?</p>
                    <a href="tel:01785123456" className="text-xl font-bold hover:text-brand-orange motion-reduce:transition-none transition-colors focus:outline-none focus:ring-2 focus:ring-brand-orange rounded px-1">01785 123 456</a>
                  </div>
                </div>
                <p className="text-xs text-white/40 uppercase tracking-widest leading-relaxed">Our experts are available 8am - 6pm for free advice and emergency call-outs.</p>
              </div>
            </div>

            <div className="space-y-2">
              {faqs.map((faq, idx) => (
                <div key={idx}>
                  <FAQItem q={faq.q} a={faq.a} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Areas We Cover */}
      <section className="py-32 bg-brand-navy border-t border-white/5">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4 uppercase tracking-tight">Areas We Cover</h2>
            <p className="text-white/40 uppercase tracking-[0.3em] text-xs font-bold">Dominating Local Roofing Across Staffordshire</p>
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            {areas.map((area) => (
              <div key={area} className="glass px-6 py-3 rounded-full text-sm font-bold uppercase tracking-widest hover:bg-brand-orange hover:border-brand-orange transition-all cursor-default">
                {area}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 bg-black/40 relative">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12 mb-20">
            <div className="col-span-2">
              <div className="flex items-center gap-2 mb-8">
                <Home className="w-8 h-8 text-brand-orange" />
                <span className="text-2xl font-bold tracking-tighter uppercase">
                  G & J <span className="text-white/70 font-light">Roofing</span>
                </span>
              </div>
              <p className="text-white/40 max-w-sm leading-relaxed mb-8">
                Staffordshire's premier roofing specialists. We combine traditional craftsmanship with modern materials to protect your most valuable asset.
              </p>
              <div className="flex gap-4">
                <a href="#" aria-label="Instagram" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-brand-orange motion-reduce:transition-none transition-colors focus:outline-none focus:ring-2 focus:ring-brand-orange focus:ring-offset-2 focus:ring-offset-brand-navy"><Instagram className="w-5 h-5" /></a>
                <a href="#" aria-label="Twitter" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-brand-orange motion-reduce:transition-none transition-colors focus:outline-none focus:ring-2 focus:ring-brand-orange focus:ring-offset-2 focus:ring-offset-brand-navy"><Twitter className="w-5 h-5" /></a>
              </div>
            </div>

            <div>
              <h4 className="font-bold uppercase tracking-widest mb-8 text-sm">Services</h4>
              <ul className="space-y-4 text-sm text-white/40 uppercase tracking-widest font-bold">
                <li><a href="#" className="hover:text-brand-orange motion-reduce:transition-none transition-colors focus:outline-none focus:ring-2 focus:ring-brand-orange rounded px-1 -ml-1">Slate & Tile</a></li>
                <li><a href="#" className="hover:text-brand-orange motion-reduce:transition-none transition-colors focus:outline-none focus:ring-2 focus:ring-brand-orange rounded px-1 -ml-1">Flat Roofs</a></li>
                <li><a href="#" className="hover:text-brand-orange motion-reduce:transition-none transition-colors focus:outline-none focus:ring-2 focus:ring-brand-orange rounded px-1 -ml-1">Soffits & Fascias</a></li>
                <li><a href="#" className="hover:text-brand-orange motion-reduce:transition-none transition-colors focus:outline-none focus:ring-2 focus:ring-brand-orange rounded px-1 -ml-1">Chimney Repair</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold uppercase tracking-widest mb-8 text-sm">Contact</h4>
              <ul className="space-y-4 text-sm text-white/40 font-bold uppercase tracking-widest">
                <li className="flex items-center gap-3"><Phone className="w-4 h-4 text-brand-orange" /> 01785 123 456</li>
                <li className="flex items-center gap-3"><Mail className="w-4 h-4 text-brand-orange" /> info@eliteroofing.co.uk</li>
                <li className="flex items-center gap-3"><MapPin className="w-4 h-4 text-brand-orange" /> Stafford, ST16 2QE</li>
              </ul>
            </div>
          </div>

          <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
            <p className="text-[10px] uppercase tracking-[0.2em] text-white/20 font-bold">
              © 2024 G & J Roofing Ltd Staffordshire. All Rights Reserved.
            </p>
            <div className="flex gap-8 text-[10px] uppercase tracking-widest text-white/20 font-bold">
              <a href="#" className="hover:text-white motion-reduce:transition-none transition-colors focus:outline-none focus:ring-2 focus:ring-brand-orange rounded px-1">Privacy Policy</a>
              <a href="#" className="hover:text-white motion-reduce:transition-none transition-colors focus:outline-none focus:ring-2 focus:ring-brand-orange rounded px-1">Terms of Service</a>
              <a href="#" className="hover:text-white motion-reduce:transition-none transition-colors focus:outline-none focus:ring-2 focus:ring-brand-orange rounded px-1">Cookie Policy</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}


