import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "wouter";
import { Menu, X, Leaf, Award, Sparkles, Shield, Phone, Mail, MapPin, ChevronLeft, ChevronRight, Star, ArrowUp } from "lucide-react";
import useEmblaCarousel from "embla-carousel-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { FaInstagram, FaFacebook, FaTwitter, FaYoutube } from "react-icons/fa";

// UI Components
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";

// Imported Images (these were generated via tools)
import imgChocolateDelight from "@/assets/flavors/chocolate-delight.png";
import imgMintMagic from "@/assets/flavors/mint-magic.png";
import imgVanillaDream from "@/assets/flavors/vanilla-dream.png";
import imgStrawberryBliss from "@/assets/flavors/strawberry-bliss.png";
import imgCaramelCrunch from "@/assets/flavors/caramel-crunch.png";
import imgAlpineSpecial from "@/assets/flavors/alpine-special.png";

import imgAboutInterior from "@/assets/about-interior.png";

import imgChocSundae from "@/assets/bestsellers/chocolate-sundae.png";
import imgStrawParfait from "@/assets/bestsellers/strawberry-parfait.png";
import imgAlpineCone from "@/assets/bestsellers/alpine-cone.png";

const galleryUrls = [
  "https://images.unsplash.com/photo-1563805042-7684c8a9e9cb?w=600&fit=crop&auto=format",
  "https://images.unsplash.com/photo-1501443762994-82bd5dace89a?w=600&fit=crop&auto=format",
  "https://images.unsplash.com/photo-1629385700978-0c9f3c8e91fb?w=600&fit=crop&auto=format",
  "https://images.unsplash.com/photo-1497034825429-c343d7c6a68b?w=600&fit=crop&auto=format",
  "https://images.unsplash.com/photo-1516559228935-0a28e88cb31b?w=600&fit=crop&auto=format",
  "https://images.unsplash.com/photo-1570197571499-166b36435e9f?w=600&fit=crop&auto=format",
  "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=600&fit=crop&auto=format",
  "https://images.unsplash.com/photo-1576506295286-5cda18df43e7?w=600&fit=crop&auto=format",
  "https://images.unsplash.com/photo-1518133910546-b6c2fb7d79e3?w=600&fit=crop&auto=format",
];

// Schema for contact form
const contactSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Valid email is required"),
  phone: z.string().min(10, "Valid phone number is required"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "Flavors", href: "#flavors" },
    { name: "About", href: "#about" },
    { name: "Why Us", href: "#why-us" },
    { name: "Best Sellers", href: "#best-sellers" },
    { name: "Reviews", href: "#reviews" },
    { name: "Gallery", href: "#gallery" },
    { name: "Offers", href: "#offers" },
    { name: "Contact", href: "#contact" },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-white shadow-md py-3" : "bg-transparent py-5"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        <div className="flex flex-col items-center">
          <span className="font-['Pacifico'] text-3xl text-primary leading-none">Alpine</span>
          <span className="font-['Fredoka'] text-xs font-semibold text-foreground tracking-widest uppercase">
            Ice Cream Parlour
          </span>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center space-x-6">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="text-foreground/80 hover:text-primary font-medium transition-colors text-sm"
            >
              {link.name}
            </a>
          ))}
          <Button className="rounded-full font-semibold px-6 shadow-md hover:shadow-lg transition-all" size="sm">
            Order Now
          </Button>
        </nav>

        {/* Mobile Toggle */}
        <button className="lg:hidden text-foreground" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-t mt-3 overflow-hidden shadow-xl"
          >
            <div className="flex flex-col p-4 space-y-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="text-foreground hover:text-primary font-medium text-lg"
                >
                  {link.name}
                </a>
              ))}
              <Button className="w-full rounded-full mt-4">Order Now</Button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};

const Hero = () => {
  return (
    <section id="home" className="relative min-h-[100dvh] flex items-center pt-20 overflow-hidden bg-gradient-to-b from-[#FFF8E7] to-white">
      {/* Decorative background elements */}
      <div className="absolute top-20 left-10 w-64 h-64 bg-secondary/30 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob"></div>
      <div className="absolute top-40 right-10 w-72 h-72 bg-[#FFD180]/30 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-8 left-20 w-80 h-80 bg-primary/20 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-4000"></div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left pt-10 lg:pt-0"
          >
            <h1 className="font-['Fredoka'] text-5xl md:text-6xl lg:text-7xl font-bold text-foreground leading-tight mb-6">
              Scoops of <span className="text-primary relative inline-block">
                Happiness
                <svg className="absolute w-full h-3 -bottom-1 left-0 text-secondary" viewBox="0 0 100 20" preserveAspectRatio="none">
                  <path d="M0 10 Q 50 20 100 10" fill="transparent" stroke="currentColor" strokeWidth="8" strokeLinecap="round"/>
                </svg>
              </span> <br /> in Every Bite
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-lg mx-auto lg:mx-0">
              Experience the finest handcrafted ice creams at Alpine Ice Cream Parlour. Made with love, fresh ingredients, and a touch of magic.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start space-y-4 sm:space-y-0 sm:space-x-4">
              <Button size="lg" className="rounded-full text-lg px-8 py-6 w-full sm:w-auto shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all">
                Explore Flavors
              </Button>
              <Button variant="outline" size="lg" className="rounded-full text-lg px-8 py-6 w-full sm:w-auto border-2 border-primary text-primary hover:bg-primary/10">
                Order Now
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative w-full max-w-md mx-auto aspect-square">
              {/* Central focal image - simulated via a combination of assets or a nice graphic */}
              <motion.img 
                src={imgChocSundae}
                alt="Delicious Ice Cream Sundae" 
                className="absolute inset-0 w-full h-full object-contain drop-shadow-2xl z-20"
                animate={{ y: [0, -15, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              />
              
              {/* Floating elements */}
              <motion.img 
                src={imgMintMagic} 
                className="absolute w-24 h-24 -left-4 top-10 rounded-full border-4 border-white shadow-xl z-30 object-cover"
                animate={{ y: [0, 10, 0], rotate: [0, 5, 0] }}
                transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
              />
              <motion.img 
                src={imgStrawberryBliss} 
                className="absolute w-28 h-28 -right-8 top-1/3 rounded-full border-4 border-white shadow-xl z-30 object-cover"
                animate={{ y: [0, -12, 0], rotate: [0, -5, 0] }}
                transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut", delay: 0.5 }}
              />
              <motion.img 
                src={imgCaramelCrunch} 
                className="absolute w-20 h-20 left-10 -bottom-4 rounded-full border-4 border-white shadow-xl z-30 object-cover"
                animate={{ y: [0, 8, 0] }}
                transition={{ repeat: Infinity, duration: 3.5, ease: "easeInOut", delay: 2 }}
              />

              {/* Decorative splatters */}
              <div className="absolute top-0 right-0 w-full h-full border-[12px] border-secondary/40 rounded-full z-10 scale-110"></div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const FeaturedFlavors = () => {
  const flavors = [
    { name: "Chocolate Delight", desc: "Rich dark chocolate with cocoa swirls", price: "PKR 420", img: imgChocolateDelight, color: "bg-[#5D4037]/10" },
    { name: "Mint Magic", desc: "Cool refreshing mint with chocolate chips", price: "PKR 380", img: imgMintMagic, color: "bg-[#A5D6A7]/20" },
    { name: "Vanilla Dream", desc: "Classic creamy vanilla bean", price: "PKR 350", img: imgVanillaDream, color: "bg-[#FFF8E7]" },
    { name: "Strawberry Bliss", desc: "Fresh strawberry with fruit chunks", price: "PKR 400", img: imgStrawberryBliss, color: "bg-[#FFCDD2]/30" },
    { name: "Caramel Crunch", desc: "Salted caramel with toffee bits", price: "PKR 450", img: imgCaramelCrunch, color: "bg-[#D7CCC8]/30" },
    { name: "Alpine Special", desc: "House blend of green tea & white chocolate", price: "PKR 490", img: imgAlpineSpecial, color: "bg-[#C8E6C9]/40" },
  ];

  return (
    <section id="flavors" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-['Fredoka'] text-4xl md:text-5xl font-bold text-foreground mb-4"
          >
            Our Signature Flavors
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="w-24 h-1.5 bg-primary mx-auto rounded-full"
          ></motion.div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {flavors.map((flavor, index) => (
            <motion.div
              key={flavor.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className={`rounded-[30px] p-6 shadow-sm hover:shadow-xl transition-all duration-300 border border-border/50 ${flavor.color} relative group overflow-hidden`}
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/40 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2"></div>
              
              <div className="aspect-square relative mb-6 rounded-full overflow-hidden shadow-inner border-4 border-white mx-auto w-3/4 bg-white group-hover:scale-105 transition-transform duration-500">
                <img src={flavor.img} alt={flavor.name} className="w-full h-full object-cover" />
              </div>
              
              <div className="text-center bg-white/80 backdrop-blur-sm p-4 rounded-2xl">
                <h3 className="font-['Fredoka'] text-2xl font-semibold text-foreground mb-2">{flavor.name}</h3>
                <p className="text-muted-foreground text-sm mb-4 h-10">{flavor.desc}</p>
                <div className="flex items-center justify-between">
                  <span className="font-bold text-xl text-primary">{flavor.price}</span>
                  <Button size="sm" className="rounded-full shadow-md">Add to Cart</Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const AboutUs = () => {
  return (
    <section id="about" className="py-24 bg-[#FFF8E7]">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="absolute -inset-4 bg-secondary/30 rounded-[40px] transform -rotate-3 z-0"></div>
            <div className="relative z-10 rounded-[30px] overflow-hidden shadow-2xl border-8 border-white">
              <img src={imgAboutInterior} alt="Alpine Ice Cream Parlour Interior" className="w-full h-auto object-cover aspect-[4/3]" />
            </div>
            {/* Decorative badge */}
            <div className="absolute -bottom-6 -right-6 bg-white p-4 rounded-full shadow-xl z-20 flex items-center justify-center animate-bounce" style={{animationDuration: '3s'}}>
              <div className="bg-primary text-white w-24 h-24 rounded-full flex flex-col items-center justify-center text-center p-2 transform rotate-12">
                <span className="font-['Pacifico'] text-2xl leading-none">Est.</span>
                <span className="font-bold text-lg">2010</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="font-['Fredoka'] text-4xl md:text-5xl font-bold text-foreground mb-6">
              Our Sweet Story
            </h2>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              Alpine Ice Cream Parlour was born in 2010 from a family passion for creating extraordinary ice cream experiences. We believe that ice cream is more than just a dessert—it's a moment of pure joy, a celebration of life's little pleasures.
            </p>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Every scoop is handcrafted with the finest ingredients sourced from local farms. No artificial flavors, no preservatives, just pure, wholesome deliciousness.
            </p>

            <div className="space-y-4">
              <div className="flex items-center space-x-4 bg-white p-4 rounded-2xl shadow-sm border border-border/50 hover:border-primary/50 transition-colors">
                <div className="bg-secondary/30 p-3 rounded-full text-primary">
                  <Leaf size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-foreground">Fresh Ingredients</h4>
                  <p className="text-sm text-muted-foreground">Farm to scoop freshness guaranteed</p>
                </div>
              </div>
              <div className="flex items-center space-x-4 bg-white p-4 rounded-2xl shadow-sm border border-border/50 hover:border-primary/50 transition-colors">
                <div className="bg-[#FFD180]/30 p-3 rounded-full text-[#F57C00]">
                  <Sparkles size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-foreground">Handmade Recipes</h4>
                  <p className="text-sm text-muted-foreground">Crafted in small batches with love</p>
                </div>
              </div>
              <div className="flex items-center space-x-4 bg-white p-4 rounded-2xl shadow-sm border border-border/50 hover:border-primary/50 transition-colors">
                <div className="bg-[#FFCDD2]/30 p-3 rounded-full text-[#D32F2F]">
                  <Award size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-foreground">Quality Commitment</h4>
                  <p className="text-sm text-muted-foreground">Uncompromising standards in every bite</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const WhyUs = () => {
  const features = [
    { icon: <Leaf size={32} />, title: "Fresh Ingredients", desc: "Sourced daily from local farms", color: "text-green-500", bg: "bg-green-50" },
    { icon: <Award size={32} />, title: "Premium Quality", desc: "No artificial additives", color: "text-amber-500", bg: "bg-amber-50" },
    { icon: <Sparkles size={32} />, title: "Unique Flavors", desc: "50+ seasonal varieties", color: "text-purple-500", bg: "bg-purple-50" },
    { icon: <Shield size={32} />, title: "Hygienic Environment", desc: "ISO certified kitchen", color: "text-blue-500", bg: "bg-blue-50" },
  ];

  return (
    <section id="why-us" className="py-24 bg-white relative">
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-['Fredoka'] text-4xl md:text-5xl font-bold text-foreground mb-4"
          >
            Why Alpine?
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="w-24 h-1.5 bg-secondary mx-auto rounded-full"
          ></motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, idx) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="bg-white rounded-3xl p-8 text-center border border-border shadow-sm hover:shadow-xl transition-all duration-300 relative overflow-hidden group"
            >
              <div className={`absolute -right-4 -top-4 w-24 h-24 rounded-full ${feature.bg} opacity-50 group-hover:scale-150 transition-transform duration-500 ease-out z-0`}></div>
              <div className={`inline-flex items-center justify-center w-20 h-20 rounded-2xl ${feature.bg} ${feature.color} mb-6 relative z-10 shadow-inner`}>
                {feature.icon}
              </div>
              <h3 className="font-['Fredoka'] text-xl font-bold mb-3 relative z-10">{feature.title}</h3>
              <p className="text-muted-foreground relative z-10">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const BestSellers = () => {
  const items = [
    { name: "Chocolate Delight Sundae", price: "PKR 850", rating: 4.9, img: imgChocSundae },
    { name: "Strawberry Parfait", price: "PKR 750", rating: 4.8, img: imgStrawParfait },
    { name: "Alpine Special Cone", price: "PKR 620", rating: 5.0, img: imgAlpineCone },
  ];

  return (
    <section id="best-sellers" className="py-24 bg-gradient-to-br from-white to-[#FFF8E7]">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div>
            <motion.h2 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="font-['Fredoka'] text-4xl md:text-5xl font-bold text-foreground mb-4"
            >
              Customer Favorites
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-lg text-muted-foreground max-w-xl"
            >
              Our most loved creations, designed to satisfy your deepest cravings.
            </motion.p>
          </div>
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="hidden md:block mt-4 md:mt-0"
          >
            <Button variant="outline" className="rounded-full font-semibold border-2">View Full Menu</Button>
          </motion.div>
        </div>

        {/* Horizontal scroll container for mobile, grid for desktop */}
        <div className="flex overflow-x-auto pb-8 -mx-4 px-4 md:grid md:grid-cols-3 md:overflow-visible md:pb-0 md:px-0 gap-6 snap-x snap-mandatory hide-scrollbar">
          {items.map((item, idx) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15 }}
              whileHover={{ y: -15 }}
              className="min-w-[85vw] sm:min-w-[300px] md:min-w-0 snap-center bg-white rounded-[32px] p-6 shadow-lg border border-border/30 flex flex-col group"
            >
              <div className="relative aspect-[3/4] w-full rounded-[24px] overflow-hidden mb-6 bg-muted">
                <img src={item.img} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out" />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full flex items-center space-x-1 shadow-sm text-sm font-bold">
                  <Star className="text-yellow-400 fill-yellow-400" size={16} />
                  <span>{item.rating}</span>
                </div>
              </div>
              <div className="flex flex-col flex-grow justify-between">
                <div>
                  <h3 className="font-['Fredoka'] text-2xl font-bold text-foreground mb-2 leading-tight">{item.name}</h3>
                </div>
                <div className="flex items-center justify-between mt-6 pt-4 border-t border-border">
                  <span className="font-bold text-2xl text-primary">{item.price}</span>
                  <Button className="rounded-full shadow-md group-hover:shadow-lg bg-foreground hover:bg-primary text-white transition-colors duration-300">
                    Add to Cart
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-8 text-center md:hidden">
          <Button variant="outline" className="rounded-full font-semibold border-2 w-full max-w-xs">View Full Menu</Button>
        </div>
      </div>
    </section>
  );
};

const Reviews = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });

  const scrollPrev = React.useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = React.useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  const reviews = [
    { name: "Shafique", text: "Absolutely the best ice cream in the city! The Mint Magic is incredibly refreshing and the ambience of the parlour is so warm and welcoming.", rating: 5, date: "2 days ago", color: "bg-pink-500" },
    { name: "Ahmed", text: "The Alpine Special is a masterpiece. You can taste the premium quality in every bite. Highly recommend bringing the family here.", rating: 5, date: "1 week ago", color: "bg-blue-500" },
    { name: "Ali Khan", text: "I love their commitment to fresh, local ingredients. The Caramel Crunch has the perfect balance of sweet and salty.", rating: 5, date: "3 weeks ago", color: "bg-green-500" },
    { name: "Usman Tariq", text: "Great portions, fair pricing, and extraordinary taste. The staff is always smiling and helpful. A must-visit place!", rating: 5, date: "1 month ago", color: "bg-purple-500" },
    { name: "Bilal Ahmed", text: "Their chocolate delight sundae cured my bad day. It's rich, decadent, and perfectly crafted. I'm a loyal customer now.", rating: 5, date: "2 months ago", color: "bg-amber-500" },
  ];

  return (
    <section id="reviews" className="py-24 bg-primary text-primary-foreground relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-black/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-['Fredoka'] text-4xl md:text-5xl font-bold mb-4 text-white"
          >
            What Our Customers Say
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-primary-foreground/80 text-lg max-w-2xl mx-auto"
          >
            Don't just take our word for it. Here's what ice cream lovers have to say about their Alpine experience.
          </motion.p>
        </div>

        <div className="relative max-w-5xl mx-auto">
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex -ml-4">
              {reviews.map((review, idx) => (
                <div key={idx} className="min-w-full md:min-w-[50%] lg:min-w-[33.333%] pl-4 snap-center">
                  <div className="bg-white rounded-3xl p-8 h-full flex flex-col text-foreground shadow-xl relative">
                    <div className="absolute -top-4 right-8 bg-secondary p-2 rounded-full shadow-lg">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" className="text-white">
                        <path d="M14.017 21L16.411 14.182C14.743 14.182 13.568 13.593 12.887 12.415C12.206 11.237 11.865 9.718 11.865 7.859H15.011C15.011 6.301 14.636 5.093 13.886 4.236C13.136 3.379 12.062 2.95 10.665 2.95C8.897 2.95 7.49 3.666 6.444 5.098C5.398 6.53 4.875 8.441 4.875 10.83C4.875 13.916 5.617 16.326 7.101 18.06C8.585 19.794 10.668 20.774 13.35 21H14.017ZM22.518 21L24.912 14.182C23.244 14.182 22.069 13.593 21.388 12.415C20.707 11.237 20.366 9.718 20.366 7.859H23.512C23.512 6.301 23.137 5.093 22.387 4.236C21.637 3.379 20.563 2.95 19.166 2.95C17.398 2.95 15.991 3.666 14.945 5.098C13.899 6.53 13.376 8.441 13.376 10.83C13.376 13.916 14.118 16.326 15.602 18.06C17.086 19.794 19.169 20.774 21.851 21H22.518Z" />
                      </svg>
                    </div>
                    <div className="flex items-center space-x-1 mb-4 text-yellow-400">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} size={18} className="fill-current" />
                      ))}
                    </div>
                    <p className="text-lg italic font-medium mb-6 flex-grow leading-relaxed">"{review.text}"</p>
                    <div className="flex items-center space-x-4 pt-4 border-t border-border">
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-xl ${review.color}`}>
                        {review.name.charAt(0)}
                      </div>
                      <div>
                        <h4 className="font-bold text-foreground">{review.name}</h4>
                        <span className="text-sm text-muted-foreground">{review.date}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-center mt-10 space-x-4">
            <button 
              className="w-12 h-12 rounded-full bg-white/20 hover:bg-white text-white hover:text-primary flex items-center justify-center backdrop-blur-sm transition-all shadow-lg border border-white/30"
              onClick={scrollPrev}
            >
              <ChevronLeft size={24} />
            </button>
            <button 
              className="w-12 h-12 rounded-full bg-white/20 hover:bg-white text-white hover:text-primary flex items-center justify-center backdrop-blur-sm transition-all shadow-lg border border-white/30"
              onClick={scrollNext}
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

const Gallery = () => {
  const galleryImages = galleryUrls;

  return (
    <section id="gallery" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-['Fredoka'] text-4xl md:text-5xl font-bold text-foreground mb-4"
          >
            Moments of Joy
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="w-24 h-1.5 bg-[#FFD180] mx-auto rounded-full"
          ></motion.div>
        </div>

        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
          {galleryImages.map((src, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: (idx % 3) * 0.1 }}
              className="relative overflow-hidden rounded-2xl group break-inside-avoid shadow-sm hover:shadow-xl transition-all"
            >
              <img 
                src={src} 
                alt={`Gallery ${idx + 1}`} 
                className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-110"
                onError={(e) => {
                  // Fallback if stock images aren't ready
                  (e.target as HTMLImageElement).src = `https://images.unsplash.com/photo-1563805042-7684c8a9e9cb?w=600&h=800&fit=crop&auto=format`;
                }}
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <div className="bg-white/20 backdrop-blur-md p-3 rounded-full text-white transform scale-50 group-hover:scale-100 transition-transform duration-300">
                  <FaInstagram size={24} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-12 text-center">
          <Button variant="outline" className="rounded-full font-semibold border-2 items-center space-x-2 px-8">
            <FaInstagram /> <span>Follow @AlpineIceCream</span>
          </Button>
        </div>
      </div>
    </section>
  );
};

const Offers = () => {
  return (
    <section id="offers" className="py-24 bg-[#FFF8E7] relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-['Fredoka'] text-4xl md:text-5xl font-bold text-foreground mb-4"
          >
            Sweet Deals Just for You
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="w-24 h-1.5 bg-primary mx-auto rounded-full"
          ></motion.div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Card 1 */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-3xl p-8 border-2 border-[#FFD180] relative shadow-lg overflow-hidden flex flex-col"
          >
            <div className="absolute top-0 right-0 bg-[#FFD180] text-amber-900 text-xs font-bold px-4 py-1 rounded-bl-xl uppercase tracking-wider">Limited Time</div>
            <h3 className="font-['Fredoka'] text-2xl font-bold text-foreground mb-2 mt-4">Summer Special</h3>
            <p className="text-muted-foreground mb-6 flex-grow">Beat the heat with our special summer discount. Valid on all scoops and sundaes.</p>
            <div className="mb-6">
              <span className="text-5xl font-bold text-amber-500">20%</span>
              <span className="text-xl font-bold text-foreground ml-2">OFF</span>
              <p className="text-sm font-medium text-foreground mt-1">Mon-Wed, 12PM - 5PM</p>
            </div>
            <Button className="w-full rounded-full bg-amber-500 hover:bg-amber-600 text-white">Claim Offer</Button>
          </motion.div>

          {/* Card 2 - Highlighted */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="bg-gradient-to-br from-primary to-green-700 rounded-3xl p-8 relative shadow-2xl overflow-hidden flex flex-col transform lg:-translate-y-4 text-white"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-xl"></div>
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-black/10 rounded-full blur-xl"></div>
            
            <div className="absolute -left-6 top-6 bg-yellow-400 text-yellow-900 text-xs font-bold px-10 py-1.5 uppercase tracking-wider transform -rotate-45 shadow-md">Best Value</div>
            
            <h3 className="font-['Fredoka'] text-2xl font-bold mb-2 mt-4 relative z-10">Family Pack</h3>
            <p className="text-white/80 mb-6 flex-grow relative z-10">Perfect for family gatherings or weekend movie nights. Mix and match flavors!</p>
            <div className="mb-6 relative z-10">
              <span className="text-5xl font-bold">6 Scoops</span>
              <div className="mt-2 flex items-end">
                <span className="text-3xl font-bold">PKR 1,750</span>
                <span className="text-sm line-through text-white/60 ml-2 mb-1">PKR 2,500</span>
                <span className="text-sm text-yellow-300 font-bold ml-2 mb-1">(Save PKR 750)</span>
              </div>
            </div>
            <Button className="w-full rounded-full bg-white text-primary hover:bg-gray-100 relative z-10">Order Family Pack</Button>
          </motion.div>

          {/* Card 3 */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-3xl p-8 border-2 border-border relative shadow-lg overflow-hidden flex flex-col"
          >
            <div className="absolute top-0 right-0 bg-secondary text-secondary-foreground text-xs font-bold px-4 py-1 rounded-bl-xl uppercase tracking-wider">Membership</div>
            <h3 className="font-['Fredoka'] text-2xl font-bold text-foreground mb-2 mt-4">Alpine Loyalty</h3>
            <p className="text-muted-foreground mb-6 flex-grow">Join the Alpine family and enjoy endless sweet treats all month long.</p>
            <div className="mb-6">
              <span className="text-5xl font-bold text-primary">PKR 999</span>
              <span className="text-xl text-muted-foreground ml-1">/mo</span>
              <p className="text-sm font-medium text-foreground mt-1">Unlimited soft serve + perks</p>
            </div>
            <Button variant="outline" className="w-full rounded-full border-2 border-primary text-primary hover:bg-primary/5">Join Club</Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  const { toast } = useToast();
  
  const form = useForm<z.infer<typeof contactSchema>>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      message: "",
    },
  });

  function onSubmit(values: z.infer<typeof contactSchema>) {
    console.log(values);
    toast({
      title: "Message Sent!",
      description: "We'll get back to you as soon as possible. Stay sweet!",
    });
    form.reset();
  }

  return (
    <section id="contact" className="py-24 bg-white relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-['Fredoka'] text-4xl md:text-5xl font-bold text-foreground mb-4">
              Find Us
            </h2>
            <p className="text-lg text-muted-foreground mb-10">
              Have a question, feedback, or want to place a large order? We'd love to hear from you!
            </p>

            <div className="space-y-6 mb-10">
              <div className="flex items-start space-x-4">
                <div className="bg-primary/10 p-3 rounded-full text-primary mt-1">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-foreground text-lg">Address</h4>
                  <p className="text-muted-foreground">Model Colony, Liaquat Ali Khan Road, Main Jinnah Avenue, Malir Halt, Karachi</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="bg-primary/10 p-3 rounded-full text-primary mt-1">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-foreground text-lg">Phone</h4>
                  <p className="text-muted-foreground">021-2325689</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="bg-primary/10 p-3 rounded-full text-primary mt-1">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-foreground text-lg">Email</h4>
                  <p className="text-muted-foreground">hello@alpineicecream.in</p>
                </div>
              </div>
            </div>

            {/* Location Card */}
            <div className="w-full rounded-3xl overflow-hidden shadow-md border border-border bg-gradient-to-br from-[#FFF8E7] to-[#E8F5E9] p-6 flex flex-col items-center justify-center gap-3 min-h-[160px]">
              <div className="bg-primary/10 p-4 rounded-full text-primary">
                <MapPin size={32} />
              </div>
              <div className="text-center">
                <p className="font-['Fredoka'] text-lg font-bold text-foreground">Visit Us Today</p>
                <p className="text-muted-foreground text-sm mt-1">Open Daily: 11:00 AM – 11:00 PM</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-[#FFF8E7] p-8 md:p-10 rounded-[40px] shadow-xl border border-white"
          >
            <h3 className="font-['Fredoka'] text-3xl font-bold text-foreground mb-8">Send a Message</h3>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-foreground font-semibold">Your Name</FormLabel>
                      <FormControl>
                        <Input placeholder="John Doe" className="bg-white border-transparent focus-visible:ring-primary rounded-xl py-6" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <div className="grid sm:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-foreground font-semibold">Email Address</FormLabel>
                        <FormControl>
                          <Input placeholder="john@example.com" className="bg-white border-transparent focus-visible:ring-primary rounded-xl py-6" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-foreground font-semibold">Phone Number</FormLabel>
                        <FormControl>
                          <Input placeholder="021-2325689" className="bg-white border-transparent focus-visible:ring-primary rounded-xl py-6" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-foreground font-semibold">Your Message</FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="How can we help you?" 
                          className="bg-white border-transparent focus-visible:ring-primary rounded-xl min-h-[150px] resize-none" 
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <Button type="submit" size="lg" className="w-full rounded-full text-lg py-6 shadow-md hover:shadow-lg transition-all">
                  Send Message
                </Button>
              </form>
            </Form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-[#3E2723] text-white pt-24 pb-8 relative">
      {/* SVG Drip Effect at the top of the footer */}
      <div className="absolute top-0 left-0 right-0 w-full overflow-hidden leading-none transform -translate-y-full">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-12 md:h-20 lg:h-24 block">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V0C50.62,23.12,115.35,53.25,185.34,63.15,232.18,69.8,278.47,63.63,321.39,56.44Z" fill="#3E2723"></path>
        </svg>
      </div>

      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <div className="flex flex-col">
              <span className="font-['Pacifico'] text-4xl text-white leading-none">Alpine</span>
              <span className="font-['Fredoka'] text-xs font-semibold text-primary/80 tracking-widest uppercase">
                Ice Cream Parlour
              </span>
            </div>
            <p className="text-white/70">
              Crafting joy since 2010. Experience the finest handcrafted premium ice creams made with fresh, local ingredients.
            </p>
          </div>

          <div>
            <h4 className="font-['Fredoka'] text-xl font-bold mb-6 text-white">Quick Links</h4>
            <ul className="space-y-3">
              <li><a href="#home" className="text-white/70 hover:text-primary transition-colors">Home</a></li>
              <li><a href="#flavors" className="text-white/70 hover:text-primary transition-colors">Our Flavors</a></li>
              <li><a href="#about" className="text-white/70 hover:text-primary transition-colors">About Us</a></li>
              <li><a href="#offers" className="text-white/70 hover:text-primary transition-colors">Special Offers</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-['Fredoka'] text-xl font-bold mb-6 text-white">Contact</h4>
            <ul className="space-y-3 text-white/70">
              <li>Model Colony, Liaquat Ali Khan Road, Malir Halt, Karachi</li>
              <li>021-2325689</li>
              <li>hello@alpineicecream.in</li>
              <li>Open Daily: 11:00 AM - 11:00 PM</li>
            </ul>
          </div>

          <div>
            <h4 className="font-['Fredoka'] text-xl font-bold mb-6 text-white">Follow Us</h4>
            <p className="text-white/70 mb-4">Stay updated with our latest flavors and offers.</p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors">
                <FaInstagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors">
                <FaFacebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors">
                <FaTwitter size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors">
                <FaYoutube size={18} />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-white/50 text-sm">
          <p>&copy; 2025 Alpine Ice Cream Parlour. All rights reserved.</p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

// Main Page Component
export default function Home() {
  const [loading, setLoading] = useState(true);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    // Splash screen simulation
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);

    // Scroll top button visibility
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500);
    };
    
    window.addEventListener("scroll", handleScroll);

    return () => {
      clearTimeout(timer);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (loading) {
    return (
      <div className="fixed inset-0 bg-[#FFF8E7] z-[100] flex flex-col items-center justify-center">
        <motion.div
          animate={{ scale: [1, 1.2, 1], rotate: [0, 5, -5, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="flex flex-col items-center"
        >
          <span className="font-['Pacifico'] text-6xl text-primary mb-2">Alpine</span>
          <span className="font-['Fredoka'] text-sm font-semibold text-foreground tracking-[0.3em] uppercase">
            Loading Joy...
          </span>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="font-sans min-h-screen bg-background text-foreground scroll-smooth">
      <Navbar />
      <main>
        <Hero />
        <FeaturedFlavors />
        <AboutUs />
        <WhyUs />
        <BestSellers />
        <Reviews />
        <Gallery />
        <Offers />
        <Contact />
      </main>
      <Footer />

      {/* Back to top button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            onClick={scrollToTop}
            className="fixed bottom-8 right-8 z-40 bg-primary text-white p-3 rounded-full shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all"
            aria-label="Back to top"
          >
            <ArrowUp size={24} />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
