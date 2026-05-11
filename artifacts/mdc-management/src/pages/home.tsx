import React, { useState, useEffect } from "react";
import { Link } from "wouter";
import { motion, useScroll, useTransform } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, PlayCircle, Star, Sparkles, MoveRight } from "lucide-react";
import heroImg from "@/assets/images/hero.png";
import skincareImg from "@/assets/images/skincare.png";
import makeupImg from "@/assets/images/makeup.png";

export default function Home() {
  const { scrollYProgress } = useScroll();
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const fadeIn = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  return (
    <div className="bg-background min-h-screen text-foreground overflow-hidden selection:bg-primary selection:text-primary-foreground">
      {/* Navbar */}
      <header className={`fixed top-0 w-full z-50 transition-all duration-500 border-b border-transparent ${scrolled ? "bg-background/90 backdrop-blur-md border-border py-4" : "bg-transparent py-6"}`}>
        <div className="container mx-auto px-6 flex items-center justify-between">
          <div className="font-serif text-2xl font-bold tracking-widest text-primary">
            MDC<span className="text-foreground">MANAGEMENT</span>
          </div>
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium tracking-wide">
            <a href="#about" className="hover:text-primary transition-colors">About</a>
            <a href="#services" className="hover:text-primary transition-colors">Services</a>
            <a href="#specialization" className="hover:text-primary transition-colors">Specialization</a>
            <a href="#brands" className="hover:text-primary transition-colors">For Brands</a>
            <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground rounded-none">
              Contact
            </Button>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center pt-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <motion.div style={{ y: heroY }} className="w-full h-[120%]">
            <img 
              src={heroImg} 
              alt="Beauty Reviewer" 
              className="w-full h-full object-cover object-center opacity-40 mix-blend-luminosity"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-background via-background/50 to-transparent" />
          </motion.div>
        </div>

        <div className="container relative z-10 mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <motion.div 
            className="lg:col-span-8 flex flex-col items-start"
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
          >
            <motion.div variants={fadeIn} className="flex items-center gap-3 mb-6">
              <span className="h-[1px] w-12 bg-primary"></span>
              <span className="text-primary font-medium tracking-[0.2em] uppercase text-xs">Beauty Talent Review Agency</span>
            </motion.div>
            
            <motion.h1 variants={fadeIn} className="font-serif text-5xl md:text-7xl lg:text-8xl leading-[1.1] mb-6 text-foreground">
              Mencerahkan Brand Anda <br/>
              <span className="text-primary italic">Melalui Review</span> <br/>
              yang Jujur dan Memukau
            </motion.h1>
            
            <motion.p variants={fadeIn} className="text-muted-foreground text-lg md:text-xl max-w-2xl mb-10 font-light leading-relaxed">
              Kami menghadirkan wajah-wajah terpilih yang berbicara dengan kulit mereka — autentik, estetik, dan penuh dampak.
            </motion.p>
            
            <motion.div variants={fadeIn} className="flex flex-wrap gap-4">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-none px-8 h-14 text-sm tracking-widest uppercase">
                Let's Glow Together
              </Button>
              <Button size="lg" variant="outline" className="border-border hover:border-primary hover:text-primary rounded-none px-8 h-14 text-sm tracking-widest uppercase">
                Get a Quote
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Our Beauty Standards */}
      <section id="about" className="py-32 relative bg-background border-y border-border">
        <div className="container mx-auto px-6">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeIn}
            className="mb-20 text-center max-w-3xl mx-auto"
          >
            <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-6">Standar Kecantikan Kami</h2>
            <div className="h-[1px] w-24 bg-primary mx-auto"></div>
          </motion.div>

          <motion.div 
            className="grid grid-cols-1 md:grid-cols-3 gap-12"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
          >
            {[
              {
                title: "Kualitas Kulit",
                subtitle: "Skin Quality",
                desc: "Kami mengkurasi reviewer dengan kondisi kulit yang sehat, terawat, dan fotogenik — karena kulit yang baik adalah kanvas terbaik.",
                icon: <Sparkles className="w-6 h-6" />
              },
              {
                title: "Kejujuran Review",
                subtitle: "Review Honesty",
                desc: "Setiap ulasan mencerminkan pengalaman nyata. Tidak ada hype yang berlebihan — hanya narasi yang membangun kepercayaan.",
                icon: <CheckCircle2 className="w-6 h-6" />
              },
              {
                title: "Produksi HD",
                subtitle: "HD Production",
                desc: "Setiap konten direkam dalam resolusi tinggi dengan pencahayaan sinematik. Visual yang memukau, pesan yang tersampaikan.",
                icon: <PlayCircle className="w-6 h-6" />
              }
            ].map((feature, i) => (
              <motion.div key={i} variants={fadeIn} className="group p-8 border border-border hover:border-primary/50 transition-colors duration-500 bg-card">
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-8 group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-500">
                  {feature.icon}
                </div>
                <h3 className="font-serif text-2xl mb-2">{feature.title}</h3>
                <span className="text-xs uppercase tracking-widest text-primary mb-6 block">{feature.subtitle}</span>
                <p className="text-muted-foreground font-light leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Specialization */}
      <section id="specialization" className="py-32 relative">
        <div className="container mx-auto px-6">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeIn}
            className="mb-20"
          >
            <h2 className="font-serif text-4xl md:text-6xl text-foreground mb-6">Spesialisasi Kami</h2>
            <div className="h-[1px] w-24 bg-primary"></div>
          </motion.div>

          <div className="space-y-32">
            {/* Skincare */}
            <motion.div 
              className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
            >
              <motion.div variants={fadeIn} className="relative aspect-[3/4] lg:aspect-[4/5] overflow-hidden group">
                <div className="absolute inset-0 bg-primary/20 mix-blend-overlay z-10"></div>
                <img 
                  src={skincareImg} 
                  alt="Skincare Review" 
                  className="object-cover w-full h-full transition-transform duration-1000 group-hover:scale-105"
                />
              </motion.div>
              <motion.div variants={fadeIn} className="flex flex-col">
                <span className="text-primary tracking-widest uppercase text-sm mb-4">Focus Track 01</span>
                <h3 className="font-serif text-4xl md:text-5xl mb-8">Skincare Review</h3>
                <p className="text-muted-foreground text-lg font-light leading-relaxed mb-10">
                  Focus on ingredients transparency & before-after results. We break down formulations and document genuine skin transformations over time.
                </p>
                <ul className="space-y-6">
                  {["Ingredients Analysis", "Before & After Documentation", "Skin Type Matching", "Long-term Testing"].map((item, i) => (
                    <li key={i} className="flex items-center gap-4 text-foreground/80">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                      <span className="tracking-wide">{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </motion.div>

            {/* Makeup */}
            <motion.div 
              className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
            >
              <motion.div variants={fadeIn} className="flex flex-col lg:order-1 order-2">
                <span className="text-primary tracking-widest uppercase text-sm mb-4">Focus Track 02</span>
                <h3 className="font-serif text-4xl md:text-5xl mb-8">Makeup Review</h3>
                <p className="text-muted-foreground text-lg font-light leading-relaxed mb-10">
                  Focus on swatches & durability. We demonstrate true-to-life colors, full-day wear tests, and flawless application techniques under cinematic lighting.
                </p>
                <ul className="space-y-6">
                  {["True-to-Life Swatches", "Full-day Wear Test", "Shade Range Coverage", "Application Technique"].map((item, i) => (
                    <li key={i} className="flex items-center gap-4 text-foreground/80">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                      <span className="tracking-wide">{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
              <motion.div variants={fadeIn} className="relative aspect-[3/4] lg:aspect-[4/5] overflow-hidden group lg:order-2 order-1">
                <div className="absolute inset-0 bg-primary/10 mix-blend-overlay z-10"></div>
                <img 
                  src={makeupImg} 
                  alt="Makeup Review" 
                  className="object-cover w-full h-full transition-transform duration-1000 group-hover:scale-105"
                />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Brand Partnership */}
      <section id="brands" className="py-32 bg-card border-y border-border">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeIn}
            >
              <h2 className="font-serif text-4xl md:text-5xl mb-6">Partner Bersama Kami</h2>
              <p className="text-2xl text-primary font-serif italic mb-8">Saatnya brand Anda bersinar di tangan yang tepat.</p>
              <p className="text-muted-foreground text-lg font-light leading-relaxed mb-12">
                Kami membuka kesempatan bagi brand skincare dan makeup untuk berkolaborasi melalui PR Package dan kampanye peluncuran produk. Dari unboxing yang memukau hingga review mendalam — kami menghadirkan konten yang bukan sekadar iklan, melainkan sebuah pengalaman.
              </p>
            </motion.div>

            <motion.div 
              className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
            >
              {[
                "PR Package Distribution", 
                "Product Launch Campaigns", 
                "Dedicated Review Series", 
                "Multi-Platform Content"
              ].map((feature, i) => (
                <motion.div key={i} variants={fadeIn} className="p-6 border border-border flex items-center justify-center text-center">
                  <span className="text-sm font-medium">{feature}</span>
                </motion.div>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-none px-12 h-16 text-sm tracking-widest uppercase">
                Kirim Brief Anda <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why MDC */}
      <section className="py-32 relative overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            <motion.div 
              className="lg:col-span-4"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeIn}
            >
              <h2 className="font-serif text-4xl md:text-5xl mb-6">Why MDC</h2>
              <div className="h-[1px] w-24 bg-primary mb-8"></div>
              <p className="text-muted-foreground font-light leading-relaxed">
                We don't just connect brands with reviewers. We curate experiences, guarantee aesthetic excellence, and deliver measurable impact for luxury beauty brands.
              </p>
            </motion.div>
            
            <motion.div 
              className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
            >
              {[
                { title: "Curated Talent Network", desc: "Access to highly vetted reviewers with proven expertise, flawless skin canvases, and genuine passion for beauty." },
                { title: "Guaranteed Aesthetic", desc: "Every piece of content meets our strict editorial standards for lighting, clarity, composition, and mood." },
                { title: "Authentic Engagement", desc: "Our talents cultivate deep trust with their audiences, translating to meaningful interactions and conversions." },
                { title: "Measurable Results", desc: "Data-driven campaign tracking to ensure your product launch or review series hits its performance metrics." }
              ].map((reason, i) => (
                <motion.div key={i} variants={fadeIn}>
                  <div className="text-primary font-serif text-4xl mb-4 opacity-50">0{i+1}</div>
                  <h4 className="text-xl font-medium mb-3">{reason.title}</h4>
                  <p className="text-muted-foreground font-light leading-relaxed text-sm">{reason.desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA / Footer */}
      <footer className="relative bg-black pt-32 pb-12 border-t border-border overflow-hidden">
        <div className="absolute inset-0 bg-primary/5"></div>
        <div className="container relative z-10 mx-auto px-6 text-center">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="max-w-3xl mx-auto mb-24"
          >
            <h2 className="font-serif text-5xl md:text-7xl mb-12">Siap untuk membuat brand Anda bersinar?</h2>
            <div className="flex flex-wrap justify-center gap-6">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-none px-10 h-14 text-sm tracking-widest uppercase">
                Let's Glow Together
              </Button>
              <Button size="lg" variant="outline" className="border-border hover:border-primary hover:text-primary rounded-none px-10 h-14 text-sm tracking-widest uppercase">
                Get a Quote
              </Button>
            </div>
          </motion.div>
          
          <div className="h-[1px] w-full bg-border mb-12"></div>
          
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="font-serif text-2xl font-bold tracking-widest text-primary">
              MDC<span className="text-foreground">MANAGEMENT</span>
            </div>
            <p className="text-muted-foreground text-sm tracking-widest uppercase">
              Where Beauty Meets Authenticity
            </p>
            <p className="text-muted-foreground/50 text-xs">
              &copy; {new Date().getFullYear()} MDC Management. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
