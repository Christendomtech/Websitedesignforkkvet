import { motion } from 'motion/react';
import { useState } from 'react';
import {
  Phone,
  Mail,
  MapPin,
  ArrowRight,
  Check,
  Star,
  Users,
  Award,
  TrendingUp,
  Shield,
  Truck,
  Headphones,
  MessageCircle,
  Menu,
  X,
} from 'lucide-react';

import logoImg from '../assets/brand/kk-vet-logo.png';
import christendomLogo from '../assets/brand/christendom-logo.svg';
import heroImg from '../assets/images/hero-hatchery.png';
import chicksImg from '../assets/images/day-old-chicks.png';
import feedsImg from '../assets/images/poultry-feeds.png';
import vetImg from '../assets/images/vet-supplies.png';
import truckImg from '../assets/images/delivery-truck.png';
import farmerImg from '../assets/images/farmer-portrait.png';
import opsImg from '../assets/images/hatchery-ops.png';

const PHONE_PRIMARY = '0704 155 424';
const PHONE_SECONDARY = '0777 905 424';
const WHATSAPP = '256704155424';

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.6, ease: 'easeOut' },
};

const stagger = {
  initial: {},
  whileInView: {},
  viewport: { once: true, margin: '-80px' },
  transition: { staggerChildren: 0.1 },
};

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white font-sans text-foreground overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 inset-x-0 bg-white/95 backdrop-blur-md shadow-sm z-50 border-b border-border/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <a href="#main" className="flex items-center gap-3 group" aria-label="KK VET & FEED SUPPLIES home">
              <img
                src={logoImg}
                alt="KK VET & FEED SUPPLIES"
                className="h-12 lg:h-14 w-auto object-contain transition-transform group-hover:scale-105"
              />
              <div className="hidden sm:flex flex-col leading-tight">
                <span className="text-base lg:text-lg font-bold text-primary tracking-tight">
                  KK VET &amp; FEED SUPPLIES
                </span>
                <span className="text-[11px] text-muted-foreground uppercase tracking-[0.18em] font-semibold">
                  HiBreed Solutions Uganda
                </span>
              </div>
            </a>

            <div className="hidden md:flex items-center gap-3">
              <a
                href={`tel:${PHONE_PRIMARY.replace(/\s/g, '')}`}
                className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2.5 rounded-lg font-semibold text-sm hover:bg-primary/90 transition-colors"
              >
                <Phone className="w-4 h-4" />
                {PHONE_PRIMARY}
              </a>
              <a
                href={`https://wa.me/${WHATSAPP}`}
                className="flex items-center gap-2 bg-accent text-accent-foreground px-4 py-2.5 rounded-lg font-bold text-sm hover:bg-accent/90 transition-colors shadow-sm"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp
              </a>
            </div>

            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden p-2 -mr-2 text-primary"
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
            >
              {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {menuOpen && (
            <div id="mobile-menu" className="md:hidden pb-4 pt-2 space-y-2 border-t border-border/60">
              <a
                href={`tel:${PHONE_PRIMARY.replace(/\s/g, '')}`}
                className="flex items-center justify-center gap-2 bg-primary text-primary-foreground px-4 py-3 rounded-lg font-semibold"
                onClick={() => setMenuOpen(false)}
              >
                <Phone className="w-4 h-4" />
                Call {PHONE_PRIMARY}
              </a>
              <a
                href={`https://wa.me/${WHATSAPP}`}
                className="flex items-center justify-center gap-2 bg-accent text-accent-foreground px-4 py-3 rounded-lg font-bold"
                onClick={() => setMenuOpen(false)}
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp Us
              </a>
            </div>
          )}
        </div>
      </nav>

      <main id="main">
      {/* Hero */}
      <section className="relative pt-20 bg-gradient-to-br from-primary via-primary to-[#0A1530] text-white overflow-hidden">
        <div className="absolute inset-0 opacity-15">
          <img src={heroImg} alt="" aria-hidden="true" className="w-full h-full object-cover" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-br from-primary/85 via-primary/80 to-[#0A1530]/90" />
        {/* Warm radial highlight for depth */}
        <div
          aria-hidden="true"
          className="absolute -top-32 -right-24 w-[40rem] h-[40rem] rounded-full opacity-30 blur-3xl"
          style={{ background: 'radial-gradient(circle, hsl(var(--accent) / 0.7), transparent 60%)' }}
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-40 -left-24 w-[36rem] h-[36rem] rounded-full opacity-20 blur-3xl"
          style={{ background: 'radial-gradient(circle, hsl(var(--destructive) / 0.6), transparent 60%)' }}
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="space-y-7"
            >
              <div className="inline-flex items-center gap-2 bg-accent text-accent-foreground px-4 py-2 rounded-full text-sm font-bold shadow-md">
                <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
                Uganda&apos;s Trusted Poultry Partner
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[3.75rem] xl:text-[4.25rem] font-bold leading-[1.05] text-balance">
                Quality Day-Old Chicks, Feeds &amp;{' '}
                <span className="text-accent">Veterinary Solutions</span>
              </h1>

              <p className="text-lg sm:text-xl text-white/85 leading-relaxed">
                Imported HiBreed Broilers &amp; Layers · Premium Feeds · Expert Veterinary Support
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="#products"
                  className="inline-flex items-center justify-center gap-2 bg-accent text-accent-foreground px-7 py-4 rounded-lg font-bold hover:bg-accent/90 transition-all hover:scale-[1.02] shadow-lg"
                >
                  Order Chicks Now
                  <ArrowRight className="w-5 h-5" />
                </a>
                <a
                  href={`tel:${PHONE_PRIMARY.replace(/\s/g, '')}`}
                  className="inline-flex items-center justify-center gap-2 bg-white text-primary px-7 py-4 rounded-lg font-bold hover:bg-white/90 transition-all"
                >
                  <Phone className="w-5 h-5" />
                  Call {PHONE_PRIMARY}
                </a>
              </div>

              <div className="flex flex-wrap gap-x-6 gap-y-3 pt-2">
                {[
                  'High-Quality Imported Chicks',
                  'Fast Growth Performance',
                  'Reliable Delivery',
                ].map((t) => (
                  <div key={t} className="flex items-center gap-2 text-white/90">
                    <Check className="w-5 h-5 text-accent" />
                    <span className="font-medium">{t}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative hidden lg:block"
            >
              <div className="absolute -inset-4 bg-gradient-to-br from-accent/40 to-destructive/30 rounded-3xl blur-2xl" />
              <div className="relative rounded-2xl overflow-hidden shadow-2xl ring-1 ring-white/10">
                <img
                  src={chicksImg}
                  alt="Day-old chicks"
                  className="w-full h-[500px] object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Trust Stats */}
      <section className="py-10 bg-muted/40 border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={stagger}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6"
          >
            {[
              { v: '5000+', l: 'Happy Farmers' },
              { v: '100%', l: 'Imported Chicks' },
              { v: '24/7', l: 'Support Available' },
              { v: '10+', l: 'Years Experience' },
            ].map((s) => (
              <motion.div
                key={s.l}
                variants={fadeUp}
                className="text-center"
              >
                <div className="nums-tabular text-3xl sm:text-4xl lg:text-5xl font-bold text-primary">
                  {s.v}
                </div>
                <div className="text-sm sm:text-base text-muted-foreground mt-1 font-medium">
                  {s.l}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Products */}
      <section id="products" className="scroll-mt-24 py-20 sm:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} className="text-center mb-14">
            <div className="inline-block bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-bold mb-4">
              Our Products
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4 tracking-tight">
              Premium Poultry Solutions
            </h2>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto">
              Everything you need for successful poultry farming in Uganda
            </p>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8"
          >
            {[
              {
                img: chicksImg,
                badge: 'Best Seller',
                title: 'HiBreed Day-Old Chicks',
                desc: 'Premium imported broilers & layers with excellent growth performance',
                bullets: ['High survival rate', 'Fast growth', 'Vaccinated & healthy'],
                cta: 'Order Now',
              },
              {
                img: feedsImg,
                title: 'Premium Poultry Feeds',
                desc: 'Nutritionally balanced feeds for all growth stages',
                bullets: ['Starter, grower & finisher', 'Layer feeds', 'Affordable prices'],
                cta: 'Get Quote',
              },
              {
                img: vetImg,
                title: 'Veterinary Drugs & Supplies',
                desc: 'Complete veterinary solutions for your farm',
                bullets: ['Vaccines & medications', 'Farm equipment', 'Expert consultation'],
                cta: 'Learn More',
              },
              {
                img: opsImg,
                title: 'Fish & Livestock Feeds',
                desc: 'Quality feeds for all your livestock needs',
                bullets: ['Fish pellets', 'Cattle feeds', 'Bulk pricing available'],
                cta: 'Contact Us',
              },
            ].map((p) => (
              <motion.article
                key={p.title}
                variants={fadeUp}
                className="bg-white rounded-2xl shadow-md hover:shadow-2xl border border-border/60 overflow-hidden hover:-translate-y-1.5 transition-all duration-300 group flex flex-col"
              >
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={p.img}
                    alt={p.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  {p.badge && (
                    <div className="absolute top-4 right-4 bg-accent text-accent-foreground px-3 py-1.5 rounded-full text-[11px] uppercase tracking-wider font-bold shadow-lg ring-1 ring-white/40">
                      {p.badge}
                    </div>
                  )}
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-lg font-bold text-foreground mb-2 tracking-tight">
                    {p.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4 leading-relaxed">{p.desc}</p>
                  <ul className="space-y-2 mb-5">
                    {p.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2 text-sm text-foreground/80">
                        <Check className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                  <a
                    href={`tel:${PHONE_PRIMARY.replace(/\s/g, '')}`}
                    className="mt-auto block w-full bg-primary text-primary-foreground text-center py-3 rounded-lg font-bold hover:bg-primary/90 transition-colors"
                  >
                    {p.cta}
                  </a>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 sm:py-28 bg-gradient-to-br from-muted/40 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} className="text-center mb-14">
            <div className="inline-block bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-bold mb-4">
              Why Choose Us
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4 tracking-tight">
              Your Success Is Our Priority
            </h2>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto">
              We provide everything you need to succeed in poultry farming
            </p>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
          >
            {[
              { icon: Award, title: 'High-Quality Imported Chicks', desc: '100% imported HiBreed day-old chicks with excellent genetics and high survival rates.', color: 'primary' },
              { icon: TrendingUp, title: 'Fast Growth Performance', desc: 'Our chicks are bred for optimal growth rates and feed conversion efficiency.', color: 'primary' },
              { icon: Shield, title: 'Affordable Prices', desc: 'Competitive pricing with flexible payment options for farmers of all scales.', color: 'accent' },
              { icon: Truck, title: 'Reliable Delivery', desc: 'Fast and safe delivery across Uganda to ensure chick health and farmer satisfaction.', color: 'primary' },
              { icon: Headphones, title: 'Expert Veterinary Support', desc: '24/7 access to our veterinary experts for consultations and farm support.', color: 'primary' },
              { icon: Users, title: 'Farm Visits & Training', desc: 'Free farm visits, demonstrations, and training to help you maximize profits.', color: 'accent' },
            ].map((f) => {
              const Icon = f.icon;
              const ringClasses =
                f.color === 'accent'
                  ? 'bg-gradient-to-br from-accent to-destructive text-white'
                  : 'bg-gradient-to-br from-primary to-[#0A1530] text-white';
              return (
                <motion.div
                  key={f.title}
                  variants={fadeUp}
                  className="bg-white p-7 rounded-2xl shadow-md hover:shadow-xl border border-border/60 transition-all hover:-translate-y-1"
                >
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-5 shadow-md ${ringClasses}`}>
                    <Icon className="w-7 h-7" />
                  </div>
                  <h3 className="text-lg font-bold text-foreground mb-3 tracking-tight">{f.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{f.desc}</p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 sm:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} className="text-center mb-14">
            <div className="inline-block bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-bold mb-4">
              Success Stories
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4 tracking-tight">
              Farmers Trust Us
            </h2>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto">
              Join thousands of successful poultry farmers across Uganda
            </p>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-6 sm:gap-8"
          >
            {[
              {
                quote: 'KK VET supplied me with 500 HiBreed broilers. The survival rate was 98% and they reached market weight in just 6 weeks. Best investment I ever made!',
                initials: 'JM',
                name: 'Joseph Mukasa',
                location: 'Kampala, Uganda',
              },
              {
                quote: "I've been buying day-old layers from KK VET for 3 years now. Their customer service is excellent and they always deliver on time. Highly recommended!",
                initials: 'SA',
                name: 'Sarah Auma',
                location: 'Jinja, Uganda',
              },
              {
                quote: 'The veterinary support from KK VET helped me prevent a disease outbreak on my farm. They saved my entire flock. Forever grateful!',
                initials: 'DK',
                name: 'David Kato',
                location: 'Mbarara, Uganda',
              },
            ].map((t) => (
              <motion.div
                key={t.name}
                variants={fadeUp}
                className="bg-gradient-to-br from-muted/30 to-white p-7 rounded-2xl shadow-md border border-border/60"
              >
                <div className="flex items-center gap-1 mb-4">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} className="w-5 h-5 fill-accent text-accent" />
                  ))}
                </div>
                <p className="text-foreground/80 mb-6 italic leading-relaxed">&ldquo;{t.quote}&rdquo;</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary to-[#0A1530] rounded-full flex items-center justify-center text-white font-bold shadow-md">
                    {t.initials}
                  </div>
                  <div>
                    <div className="font-bold text-foreground">{t.name}</div>
                    <div className="text-sm text-muted-foreground">{t.location}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-16 sm:py-20 bg-muted/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4 tracking-tight">
              Our Happy Chicks &amp; Farms
            </h2>
            <p className="text-lg text-muted-foreground">
              See the quality and health of our poultry
            </p>
          </motion.div>
          <motion.div
            variants={stagger}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4"
          >
            {[
              { src: chicksImg, alt: 'Healthy day-old chicks at our hatchery' },
              { src: opsImg, alt: 'Inside KK VET hatchery operations' },
              { src: farmerImg, alt: 'A Ugandan poultry farmer with his flock' },
              { src: truckImg, alt: 'Reliable delivery truck serving farms across Uganda' },
            ].map((g, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                className="relative h-56 sm:h-64 rounded-xl overflow-hidden shadow-lg group"
              >
                <img
                  src={g.src}
                  alt={g.alt}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="scroll-mt-24 py-20 sm:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div {...fadeUp} className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-primary/30 to-accent/30 rounded-3xl blur-2xl" />
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src={farmerImg}
                  alt="Ugandan poultry farmer"
                  className="w-full h-[500px] object-cover"
                />
              </div>
            </motion.div>

            <motion.div {...fadeUp} className="space-y-6">
              <div className="inline-block bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-bold">
                About KK VET &amp; FEED SUPPLIES
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground tracking-tight leading-tight">
                Empowering Ugandan Farmers with Quality Chicks &amp; Feeds
              </h2>
              <p className="text-lg text-foreground/80 leading-relaxed">
                KK VET &amp; FEED SUPPLIES (HiBreed Ltd) is a trusted agribusiness leader in Uganda,
                specializing in the supply of top-quality day-old chicks, premium animal feeds, and
                comprehensive veterinary services.
              </p>
              <p className="text-lg text-foreground/80 leading-relaxed">
                With over 10 years of experience, we have helped thousands of farmers across Uganda
                build successful and profitable poultry farming businesses. Our commitment to
                quality, affordability, and farmer support sets us apart.
              </p>
              <div className="grid grid-cols-2 gap-5 pt-4">
                {[
                  { title: '100% Imported', sub: 'HiBreed genetics' },
                  { title: 'Expert Team', sub: 'Veterinary support' },
                ].map((b) => (
                  <div key={b.title} className="flex items-start gap-3">
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center shrink-0">
                      <Check className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <div className="font-bold text-foreground">{b.title}</div>
                      <div className="text-sm text-muted-foreground">{b.sub}</div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section
        id="contact"
        className="scroll-mt-24 py-20 sm:py-28 bg-gradient-to-br from-primary via-primary to-[#0A1530] text-white relative overflow-hidden"
      >
        <div className="absolute inset-0 opacity-10">
          <img src={opsImg} alt="" className="w-full h-full object-cover" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 tracking-tight">
              Get In Touch
            </h2>
            <p className="text-lg sm:text-xl text-white/85 max-w-2xl mx-auto">
              Ready to start your successful poultry farming journey? Contact us today.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 sm:gap-12 max-w-5xl mx-auto">
            <motion.div {...fadeUp} className="space-y-5">
              <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/15">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-accent rounded-xl flex items-center justify-center shrink-0">
                    <Phone className="w-6 h-6 text-accent-foreground" />
                  </div>
                  <div>
                    <div className="font-bold mb-2">Call or WhatsApp</div>
                    <a
                      href={`tel:${PHONE_PRIMARY.replace(/\s/g, '')}`}
                      className="text-lg hover:text-accent transition-colors block"
                    >
                      {PHONE_PRIMARY}
                    </a>
                    <a
                      href={`tel:${PHONE_SECONDARY.replace(/\s/g, '')}`}
                      className="text-lg hover:text-accent transition-colors block"
                    >
                      {PHONE_SECONDARY}
                    </a>
                  </div>
                </div>
              </div>

              <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/15">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-accent rounded-xl flex items-center justify-center shrink-0">
                    <MapPin className="w-6 h-6 text-accent-foreground" />
                  </div>
                  <div>
                    <div className="font-bold mb-2">Location</div>
                    <p className="text-white/90">Uganda</p>
                    <p className="text-sm text-white/75 mt-1">Serving farmers nationwide</p>
                  </div>
                </div>
              </div>

              <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/15">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-accent rounded-xl flex items-center justify-center shrink-0">
                    <Mail className="w-6 h-6 text-accent-foreground" />
                  </div>
                  <div>
                    <div className="font-bold mb-2">Social Media</div>
                    <a
                      href="https://www.tiktok.com/@hibreedltd"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white/90 hover:text-accent transition-colors block"
                    >
                      TikTok: @hibreedltd
                    </a>
                    <a
                      href="https://www.youtube.com/@hibreedltd"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white/90 hover:text-accent transition-colors block"
                    >
                      YouTube: HiBreed Ltd
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div {...fadeUp} className="bg-white rounded-2xl p-6 sm:p-8 shadow-2xl text-foreground">
              <h3 className="text-2xl font-bold mb-6 tracking-tight">Send Us a Message</h3>
              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <div>
                  <label htmlFor="name" className="block text-sm font-bold text-foreground mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    required
                    className="w-full px-4 py-3 rounded-lg border border-border bg-white focus:ring-2 focus:ring-primary/40 focus:border-primary outline-none transition-all placeholder:text-muted-foreground/70"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-bold text-foreground mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    required
                    inputMode="tel"
                    className="w-full px-4 py-3 rounded-lg border border-border bg-white focus:ring-2 focus:ring-primary/40 focus:border-primary outline-none transition-all placeholder:text-muted-foreground/70"
                    placeholder="07XX XXX XXX"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-bold text-foreground mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-border bg-white focus:ring-2 focus:ring-primary/40 focus:border-primary outline-none transition-all resize-none placeholder:text-muted-foreground/70"
                    placeholder="Tell us how we can help..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-primary text-primary-foreground py-4 rounded-lg font-bold hover:bg-primary/90 transition-colors flex items-center justify-center gap-2"
                >
                  Send Message
                  <ArrowRight className="w-5 h-5" />
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>
      </main>

      {/* Footer */}
      <footer className="bg-[#070F22] text-white/70 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-10 mb-10">
            <div className="md:col-span-2">
              <div className="mb-5">
                <img
                  src={logoImg}
                  alt="KK VET & FEED SUPPLIES"
                  className="h-16 w-auto object-contain"
                />
              </div>
              <p className="text-white/60 mb-5 max-w-md leading-relaxed">
                Empowering Ugandan farmers with quality day-old chicks, premium feeds, and trusted
                veterinary support across East Africa.
              </p>
              <div className="flex gap-3">
                <a
                  href="https://www.tiktok.com/@hibreedltd"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit our TikTok @hibreedltd"
                  className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-colors text-sm font-bold"
                >
                  TT
                </a>
                <a
                  href="https://www.youtube.com/@hibreedltd"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                  className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-colors text-sm font-bold"
                >
                  YT
                </a>
                <a
                  href={`https://wa.me/${WHATSAPP}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Chat with us on WhatsApp"
                  className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div>
              <h4 className="text-white font-bold mb-5">Quick Links</h4>
              <ul className="space-y-3 text-white/60">
                <li><a href="#products" className="hover:text-accent transition-colors">Products</a></li>
                <li><a href="#about" className="hover:text-accent transition-colors">About Us</a></li>
                <li><a href="#contact" className="hover:text-accent transition-colors">Contact</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-5">Contact</h4>
              <ul className="space-y-3 text-white/60">
                <li><a href={`tel:${PHONE_PRIMARY.replace(/\s/g, '')}`} className="hover:text-accent transition-colors">{PHONE_PRIMARY}</a></li>
                <li><a href={`tel:${PHONE_SECONDARY.replace(/\s/g, '')}`} className="hover:text-accent transition-colors">{PHONE_SECONDARY}</a></li>
                <li>Uganda</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-white/50 text-sm">
            <p>&copy; {new Date().getFullYear()} KK VET &amp; FEED SUPPLIES (HiBreed Ltd). All rights reserved.</p>
            <a
              href="https://christendomtech.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 text-white/60 hover:text-accent transition-colors"
              aria-label="Crafted by Christendom Technologies"
            >
              <span>Crafted by</span>
              <img
                src={christendomLogo}
                alt="Christendom Technologies"
                className="h-5 w-auto opacity-80 group-hover:opacity-100 transition-opacity [filter:brightness(0)_invert(1)]"
              />
              <span className="font-semibold text-white/80 group-hover:text-accent">Christendom Technologies</span>
            </a>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp */}
      <a
        href={`https://wa.me/${WHATSAPP}`}
        target="_blank"
        rel="noopener noreferrer"
        className="group fixed bottom-6 right-6 z-50 bg-accent text-accent-foreground w-14 h-14 rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-transform ring-4 ring-accent/20"
        aria-label="Chat with us on WhatsApp"
      >
        <span aria-hidden="true" className="absolute inset-0 rounded-full bg-accent/40 animate-ping opacity-60 group-hover:opacity-0" />
        <MessageCircle className="relative w-7 h-7" />
      </a>
    </div>
  );
}
