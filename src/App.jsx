import React, { useState, useEffect, useRef } from 'react';
import {
  Leaf,
  Phone,
  MapPin,
  Mail,
  Globe,
  Award,
  Package,
  Truck,
  ChevronDown,
  Menu,
  X,
  Star,
  Shield,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Send,
  Check,
  Clock,
  Factory,
  Layers,
  FileCheck,
  Container,
  ChevronRight
} from 'lucide-react';

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState('');
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    country: '',
    product: 'Coco Peat Blocks',
    quantity: '',
    message: ''
  });

  const quoteFormRef = useRef(null);

  // Intersection Observer for scroll animations
  useEffect(() => {
    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
        }
      });
    };

    const observerOptions = {
      root: null,
      rootMargin: '0px 0px -50px 0px',
      threshold: 0.1
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    const elements = document.querySelectorAll('.reveal-on-scroll');
    elements.forEach((el) => observer.observe(el));

    return () => {
      elements.forEach((el) => observer.unobserve(el));
    };
  }, []);

  const handleProductQuoteClick = (productName) => {
    setSelectedProduct(productName);
    setFormData((prev) => ({ ...prev, product: productName }));
    if (quoteFormRef.current) {
      quoteFormRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setFormData({
        name: '',
        company: '',
        country: '',
        product: 'Coco Peat Blocks',
        quantity: '',
        message: ''
      });
    }, 6000);
  };

  // Products Data
  const products = [
    {
      id: 'coco-peat-blocks',
      name: 'Coco Peat Blocks',
      emoji: '📦',
      icon: Package,
      specs: '5kg Compression | Low EC (< 0.5 mS/cm) | 1:5 Expansion',
      desc: 'High-expansion 5kg washed coir blocks engineered for greenhouse horticulture, soil conditioning, and hydroponic substrates.'
    },
    {
      id: 'coco-peat-grow-bags',
      name: 'Coco Peat Grow Bags',
      emoji: '🌱',
      icon: Leaf,
      specs: 'UV Treated Film | Customized Drainage | OMRI Certified',
      desc: 'Ready-to-use poly grow bags filled with customized coir pith and husk chip blends for commercial berry and vegetable farming.'
    },
    {
      id: 'coir-fibre-brown',
      name: 'Coir Fibre (Brown)',
      emoji: '🥥',
      icon: Layers,
      specs: 'Length: 10-25cm | High Tensile | Baled Packaging',
      desc: 'Strong, resilient natural fibre extracted from matured coconut husks, ideal for mattress manufacturing, upholstery, and brush making.'
    },
    {
      id: 'coir-pith',
      name: 'Coir Pith',
      emoji: '🍂',
      icon: Sparkles,
      specs: 'Washed / Unwashed | High Water Retention | pH 5.8 - 6.8',
      desc: 'Finely screened organic coir dust providing superior aeration and moisture retention for seed germination and plant nurseries.'
    },
    {
      id: 'coir-rope',
      name: 'Coir Rope',
      emoji: '🧵',
      icon: Container,
      specs: '2-Ply / 3-Ply | Uniform Thickness | High Load Capacity',
      desc: 'Machine-spun heavy-duty natural coconut yarn designed for hop cultivation, marine application, and eco-packaging.'
    },
    {
      id: 'coir-mats',
      name: 'Coir Mats / Doormats',
      emoji: '🚪',
      icon: Shield,
      specs: 'Vinyl Backing | Anti-Slip | Heavy Scraper Texture',
      desc: 'Premium natural coir entrance mats and woven floor coverings crafted for high durability and dirt scraping performance.'
    },
    {
      id: 'coir-netting',
      name: 'Coir Netting / Geo Textile',
      emoji: '🕸️',
      icon: Globe,
      specs: '100% Biodegradable | 400g - 900g/m² | High Tensile',
      desc: 'Heavy-duty woven coir mesh for hillside soil erosion control, riverbank stabilization, and vegetation establishment.'
    },
    {
      id: 'husk-chips',
      name: 'Husk Chips',
      emoji: '🪵',
      icon: Factory,
      specs: 'Sieve Size: 6-18mm | Superior Drainage | Ideal Mulch',
      desc: 'Uniformly cubed coconut husk pieces designed to enhance root aeration, prevent soil compaction, and cultivate orchids.'
    }
  ];

  // Feature Tiles Data
  const features = [
    { title: '100% Natural & Organic', subtitle: 'Eco-friendly sustainable substrates', icon: Leaf },
    { title: 'ISO Certified Quality', subtitle: 'Strict lab batch testing & low EC', icon: Award },
    { title: 'Export Ready Packaging', subtitle: 'Palletized & shrink-wrapped bales', icon: Package },
    { title: '15+ Years Experience', subtitle: 'Pioneers in Tamil Nadu coir industry', icon: Factory },
    { title: 'Worldwide Shipping', subtitle: 'FCL & LCL sea freight from Tuticorin/Chennai', icon: Truck }
  ];

  // Manufacturing Process Steps
  const processSteps = [
    { step: '01', title: 'Coconut Husk Collection', desc: 'Sourced directly from certified sustainable coconut plantations across Tamil Nadu.', icon: Leaf },
    { step: '02', title: 'Retting & Defibering', desc: 'Dehusking and precise mechanical fibre separation with natural freshwater soaking.', icon: Factory },
    { step: '03', title: 'Processing & Grading', desc: 'Desanding, sifting, sun-drying on clean concrete yards, and EC level control.', icon: Layers },
    { step: '04', title: 'Quality Testing', desc: 'Rigorous laboratory testing for pH, electrical conductivity, moisture %, and purity.', icon: FileCheck },
    { step: '05', title: 'Export Packaging', desc: 'Hydraulic compression into 5kg blocks/bales, shrink-wrapping, and container loading.', icon: Container }
  ];

  // Certifications Data
  const certifications = [
    { title: 'ISO 9001:2015', label: 'Quality Management Standard', desc: 'Certified quality assurance systems across manufacturing and export logistics.' },
    { title: 'Phytosanitary Certificate', label: 'Plant Health Inspection', desc: 'Issued by Ministry of Agriculture India ensuring 100% pest & pathogen-free cargo.' },
    { title: 'Organic Certified', label: 'Ecocert / OMRI Ready', desc: 'Free from synthetic additives, heavy metals, or chemical residue.' },
    { title: 'APEDA Registered', label: 'Govt. Export Promotion', desc: 'Recognized exporter registered with Agricultural Products Export Development Authority.' }
  ];

  // Testimonials Data
  const testimonials = [
    {
      quote: 'CoirGreen Exports has been our primary coco peat grow bag vendor for 4 consecutive seasons. The EC levels are ultra-low (< 0.4 mS/cm) and hydration expansion is lightning fast. Our tomato yield jumped 25%!',
      author: 'Jan van der Berg',
      role: 'Head of Cultivation',
      company: 'Greenhouse Horizon B.V.',
      country: 'Netherlands',
      flag: '🇳🇱',
      rating: 5
    },
    {
      quote: 'We imported 14 containers of coir geotextiles and fibre for landmark resort projects in Dubai and Ras Al Khaimah. Shipment arrived on time, moisture content was spot on, and packaging withstood tropical transit.',
      author: 'Tariq Al-Mansoor',
      role: 'Procurement Director',
      company: 'Emirates EcoLandscapes LLC',
      country: 'UAE',
      flag: '🇦🇪',
      rating: 5
    },
    {
      quote: 'Their 5kg compressed coco peat blocks are top tier. Zero sand contamination, excellent air-filled porosity, and our retail garden center customers in California love the quality. CoirGreen is our go-to partner.',
      author: 'Sarah Jenkins',
      role: 'Supply Chain Manager',
      company: 'Pacific Botanical Supplies Inc.',
      country: 'USA',
      flag: '🇺🇸',
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen font-sans-body text-slate-800 bg-[#F9F5F0]">
      {/* ========================================= */}
      {/* 1. NAVBAR SECTION                         */}
      {/* ========================================= */}
      <header className="sticky top-0 z-50 bg-[#0E1A07] border-b border-[#F5C842]/20 shadow-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <a href="#home" className="flex items-center gap-3 group">
              <div className="w-11 h-11 rounded-xl bg-[#F5C842] p-0.5 shadow-md group-hover:scale-105 transition-transform flex items-center justify-center">
                <div className="w-full h-full bg-[#0E1A07] rounded-[10px] flex items-center justify-center">
                  <Leaf className="w-6 h-6 text-[#F5C842] group-hover:rotate-12 transition-transform" />
                </div>
              </div>
              <div className="flex flex-col">
                <span className="text-xl sm:text-2xl font-serif-heading font-extrabold text-white tracking-tight flex items-center gap-1">
                  CoirGreen <span className="text-[#F5C842]">Exports</span>
                </span>
                <span className="text-[10px] uppercase tracking-widest text-[#E2F1D8] font-bold">
                  Coimbatore • Tamil Nadu • India
                </span>
              </div>
            </a>

            {/* Desktop Navigation Links */}
            <nav className="hidden md:flex items-center gap-8">
              {['Home', 'Products', 'About', 'Export', 'Contact'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="text-sm font-semibold text-[#E2F1D8] hover:text-[#F5C842] transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-[#F5C842] hover:after:w-full after:transition-all"
                >
                  {item}
                </a>
              ))}
            </nav>

            {/* CTA Button */}
            <div className="hidden md:flex items-center gap-4">
              <a
                href="#contact"
                className="inline-flex items-center justify-center px-6 py-2.5 rounded-full text-sm font-bold text-[#0E1A07] bg-[#F5C842] hover:bg-[#FCE38A] shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5 active:translate-y-0"
              >
                Request Quote
                <ArrowRight className="w-4 h-4 ml-2 text-[#0E1A07]" />
              </a>
            </div>

            {/* Mobile Hamburger Button */}
            <div className="flex md:hidden">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label="Toggle Navigation Menu"
                className="p-2.5 rounded-lg text-white hover:bg-white/10 transition-colors"
              >
                {mobileMenuOpen ? <X className="w-7 h-7 text-[#F5C842]" /> : <Menu className="w-7 h-7" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Slide-Down Drawer Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#0E1A07] border-b border-white/10 px-4 pt-3 pb-6 space-y-3">
            {['Home', 'Products', 'About', 'Export', 'Contact'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => setMobileMenuOpen(false)}
                className="block px-4 py-2.5 rounded-lg text-base font-semibold text-[#E2F1D8] hover:bg-white/10 hover:text-[#F5C842] transition-colors"
              >
                {item}
              </a>
            ))}
            <div className="pt-2">
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full flex items-center justify-center px-5 py-3 rounded-xl text-base font-bold text-[#0E1A07] bg-[#F5C842]"
              >
                Request Export Quote
                <ArrowRight className="w-5 h-5 ml-2 text-[#0E1A07]" />
              </a>
            </div>
          </div>
        )}
      </header>

      {/* ========================================= */}
      {/* 2. HERO SECTION                           */}
      {/* ========================================= */}
      <section
        id="home"
        style={{ background: 'linear-gradient(135deg, #071203 0%, #0E1A07 45%, #182C0D 80%, #0E1A07 100%)' }}
        className="relative min-h-[90vh] flex items-center justify-center overflow-hidden text-white py-20 lg:py-28"
      >
        {/* Dark Coir Pattern Texture Overlay */}
        <div className="absolute inset-0 pointer-events-none opacity-25 bg-dark-coir-pattern" />

        {/* Floating Background SVG Leaf/Globe Elements */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-12 left-[6%] opacity-25 animate-float-slow">
            <Leaf className="w-32 h-32 text-[#F5C842]" />
          </div>
          <div className="absolute bottom-16 right-[8%] opacity-20 animate-float-reverse">
            <Leaf className="w-44 h-44 text-[#A3E635]" />
          </div>
          <div className="absolute top-1/3 right-[4%] opacity-15 animate-float-slow">
            <Globe className="w-48 h-48 text-white" />
          </div>
          <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-[#F5C842]/10 rounded-full blur-3xl pointer-events-none" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10">
          {/* Trust Badge with High Contrast */}
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#182C0D] border-2 border-[#F5C842]/50 text-xs sm:text-sm font-bold text-white mb-8 shadow-2xl">
            <span className="w-5 h-5 rounded-full bg-[#F5C842] text-[#0E1A07] font-extrabold flex items-center justify-center text-xs">
              ★
            </span>
            <span className="text-[#F5C842]">Trusted Exporter</span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#F5C842]" />
            <span className="text-white">Serving Buyers in 20+ Countries</span>
          </div>

          {/* Main Headline - Extremely Clear & High Contrast */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif-heading font-extrabold text-white tracking-tight leading-[1.15] max-w-5xl mx-auto mb-6 drop-shadow-lg">
            Premium Coir Products,{' '}
            <span className="bg-gradient-to-r from-[#F5C842] via-[#FCE38A] to-[#F5C842] bg-clip-text text-transparent">
              Exported Worldwide
            </span>
          </h1>

          {/* Subtitle - High Contrast Pale Mint */}
          <p className="text-lg sm:text-xl md:text-2xl text-[#E2F1D8] font-medium max-w-3xl mx-auto mb-10 leading-relaxed drop-shadow">
            Sustainably sourced from Tamil Nadu's finest coconut farms. Engineered for high hydroponic performance, soil erosion control, and global industrial supply.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
            <a
              href="#products"
              className="w-full sm:w-auto px-8 py-4 rounded-full text-base font-bold text-[#0E1A07] bg-[#F5C842] hover:bg-[#FCE38A] shadow-2xl hover:shadow-[#F5C842]/40 transition-all transform hover:-translate-y-1 active:translate-y-0 flex items-center justify-center gap-2"
            >
              Explore Products
              <ChevronDown className="w-5 h-5 text-[#0E1A07] stroke-[3] animate-bounce" />
            </a>
            <a
              href="#contact"
              className="w-full sm:w-auto px-8 py-4 rounded-full text-base font-bold text-white bg-[#182C0D] hover:bg-[#2D5016] border-2 border-[#F5C842] shadow-2xl transition-all transform hover:-translate-y-1 active:translate-y-0 flex items-center justify-center gap-2"
            >
              Get Export Quote
              <ArrowRight className="w-5 h-5 text-[#F5C842]" />
            </a>
          </div>

          {/* Quick Stat Highlights */}
          <div className="mt-16 pt-10 border-t border-white/20 grid grid-cols-2 md:grid-cols-4 gap-6 text-left max-w-4xl mx-auto">
            <div className="bg-[#182C0D]/90 p-4 rounded-2xl border border-[#F5C842]/30 shadow-lg">
              <div className="text-2xl sm:text-3xl font-serif-heading font-extrabold text-[#F5C842]">100%</div>
              <div className="text-xs sm:text-sm text-[#E2F1D8] font-semibold mt-1">Organic & Natural</div>
            </div>
            <div className="bg-[#182C0D]/90 p-4 rounded-2xl border border-[#F5C842]/30 shadow-lg">
              <div className="text-2xl sm:text-3xl font-serif-heading font-extrabold text-[#F5C842]">10,000+</div>
              <div className="text-xs sm:text-sm text-[#E2F1D8] font-semibold mt-1">Metric Tons Exported</div>
            </div>
            <div className="bg-[#182C0D]/90 p-4 rounded-2xl border border-[#F5C842]/30 shadow-lg">
              <div className="text-2xl sm:text-3xl font-serif-heading font-extrabold text-[#F5C842]">&lt; 0.5 mS</div>
              <div className="text-xs sm:text-sm text-[#E2F1D8] font-semibold mt-1">Washed Low EC Grade</div>
            </div>
            <div className="bg-[#182C0D]/90 p-4 rounded-2xl border border-[#F5C842]/30 shadow-lg">
              <div className="text-2xl sm:text-3xl font-serif-heading font-extrabold text-[#F5C842]">ISO 9001</div>
              <div className="text-xs sm:text-sm text-[#E2F1D8] font-semibold mt-1">Certified Processing</div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================= */}
      {/* 3. PRODUCTS SECTION                       */}
      {/* ========================================= */}
      <section id="products" className="py-20 lg:py-28 relative bg-[#F9F5F0] bg-coir-pattern">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-16 reveal-on-scroll">
            <span className="text-xs sm:text-sm uppercase tracking-widest font-extrabold text-[#0E1A07] bg-[#2D5016]/15 px-4 py-1.5 rounded-full inline-block mb-3 border border-[#2D5016]/20">
              Catalog & Export Specifications
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif-heading font-bold text-[#0E1A07]">
              Our Eco-Friendly Coir Range
            </h2>
            <p className="mt-4 text-base sm:text-lg text-slate-700 font-medium">
              We manufacture and export high-grade coco peat, natural coir fibre, grow substrates, and erosion control geo-textiles customized to global agricultural & industrial requirements.
            </p>
          </div>

          {/* Grid: 4 columns desktop, 2 tablet, 1 mobile */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {products.map((item, index) => (
              <div
                key={item.id}
                className={`group relative rounded-3xl p-6 bg-[#0E1A07] text-white shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 flex flex-col justify-between border-2 border-[#2D5016] hover:border-[#F5C842] reveal-on-scroll reveal-delay-${(index % 4) + 1}`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-2xl bg-[#182C0D] border border-[#F5C842]/40 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform shadow-inner">
                      {item.emoji}
                    </div>
                    <span className="text-[11px] font-mono font-bold px-2.5 py-1 rounded-full bg-[#F5C842]/20 text-[#F5C842] border border-[#F5C842]/40">
                      Export Grade
                    </span>
                  </div>

                  <h3 className="text-xl font-serif-heading font-bold text-white mb-2 group-hover:text-[#F5C842] transition-colors">
                    {item.name}
                  </h3>

                  <p className="text-xs font-mono text-[#F5C842] font-semibold mb-3 bg-[#182C0D] p-2 rounded-lg border border-[#F5C842]/20">
                    {item.specs}
                  </p>

                  <p className="text-sm text-[#E2F1D8] font-normal leading-relaxed mb-6">
                    {item.desc}
                  </p>
                </div>

                {/* Card CTA */}
                <button
                  onClick={() => handleProductQuoteClick(item.name)}
                  className="w-full py-3 px-4 rounded-xl text-xs sm:text-sm font-bold text-[#0E1A07] bg-[#F5C842] hover:bg-[#FCE38A] transition-all shadow-md flex items-center justify-center gap-2"
                >
                  Get Quote
                  <ArrowRight className="w-4 h-4 text-[#0E1A07] stroke-[2.5]" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================= */}
      {/* 4. WHY CHOOSE US STRIP                    */}
      {/* ========================================= */}
      <section className="py-14 bg-[#0E1A07] text-white border-y-2 border-[#F5C842]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {features.map((feat, i) => {
              const FeatureIcon = feat.icon;
              return (
                <div
                  key={i}
                  className="flex items-center gap-4 p-4 rounded-2xl bg-[#182C0D] border border-white/15 hover:border-[#F5C842] transition-all group reveal-on-scroll"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#F5C842]/20 border border-[#F5C842]/40 flex items-center justify-center shrink-0 text-[#F5C842] group-hover:scale-110 transition-transform">
                    <FeatureIcon className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-sm font-serif-heading font-bold text-white group-hover:text-[#F5C842] transition-colors">
                      {feat.title}
                    </h4>
                    <p className="text-xs text-[#E2F1D8] font-medium mt-0.5">
                      {feat.subtitle}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========================================= */}
      {/* 5. EXPORT SECTION                         */}
      {/* ========================================= */}
      <section id="export" className="py-20 lg:py-28 bg-[#F9F5F0] relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Side: Export Capabilities */}
            <div className="lg:col-span-6 space-y-6 reveal-on-scroll">
              <span className="text-xs sm:text-sm uppercase tracking-widest font-extrabold text-[#0E1A07] bg-[#8B5E3C]/15 px-4 py-1.5 rounded-full inline-block border border-[#8B5E3C]/30">
                Global Logistics & Footprint
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif-heading font-bold text-[#0E1A07] leading-tight">
                We Ship to 20+ Countries Across 5 Continents
              </h2>
              <p className="text-base sm:text-lg text-slate-700 font-normal leading-relaxed">
                Headquartered in Coimbatore, Tamil Nadu, we leverage proximity to major sea ports (Tuticorin & Chennai) to ensure swift container dispatch, strict fumigation compliance, and door-to-port logistics.
              </p>

              {/* Destination Countries Badges */}
              <div className="space-y-3 pt-2">
                <h4 className="text-sm font-bold text-[#0E1A07] uppercase tracking-wider">
                  Major Destination Markets:
                </h4>
                <div className="flex flex-wrap gap-2.5">
                  {[
                    { name: 'UAE', flag: '🇦🇪' },
                    { name: 'United Kingdom', flag: '🇬🇧' },
                    { name: 'USA', flag: '🇺🇸' },
                    { name: 'Germany', flag: '🇩🇪' },
                    { name: 'Australia', flag: '🇦🇺' },
                    { name: 'Netherlands', flag: '🇳🇱' },
                    { name: 'Japan', flag: '🇯🇵' },
                    { name: 'South Korea', flag: '🇰🇷' },
                    { name: 'Saudi Arabia', flag: '🇸🇦' },
                    { name: 'Canada', flag: '🇨🇦' }
                  ].map((c) => (
                    <span
                      key={c.name}
                      className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white text-xs font-bold text-[#0E1A07] shadow-md border-2 border-slate-200 hover:border-[#2D5016] transition-colors"
                    >
                      <span>{c.flag}</span>
                      <span>{c.name}</span>
                    </span>
                  ))}
                </div>
              </div>

              {/* Compliance & Export Certifications */}
              <div className="grid grid-cols-2 gap-4 pt-4">
                <div className="p-4 rounded-2xl bg-white border-2 border-[#2D5016]/20 shadow-md flex items-start gap-3">
                  <Shield className="w-6 h-6 text-[#2D5016] shrink-0 mt-0.5" />
                  <div>
                    <div className="text-sm font-bold text-[#0E1A07]">Phytosanitary Clearance</div>
                    <div className="text-xs text-slate-600 font-medium">Official plant health certificate for zero weed seed cargo</div>
                  </div>
                </div>
                <div className="p-4 rounded-2xl bg-white border-2 border-[#2D5016]/20 shadow-md flex items-start gap-3">
                  <Container className="w-6 h-6 text-[#2D5016] shrink-0 mt-0.5" />
                  <div>
                    <div className="text-sm font-bold text-[#0E1A07]">FCL & LCL Shipping</div>
                    <div className="text-xs text-slate-600 font-medium">20ft / 40ft High Cube pallets or heavy compressed bales</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Side: CSS Globe & Export Node Map Visual */}
            <div className="lg:col-span-6 reveal-on-scroll">
              <div className="relative rounded-3xl bg-[#0E1A07] p-8 sm:p-10 text-white shadow-2xl border-2 border-[#F5C842]/30 overflow-hidden min-h-[420px] flex flex-col justify-between">
                <div className="absolute inset-0 opacity-20 bg-dark-coir-pattern pointer-events-none" />

                <div className="relative z-10 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Globe className="w-6 h-6 text-[#F5C842]" />
                    <span className="font-serif-heading font-bold text-lg text-white">Export Route Map</span>
                  </div>
                  <span className="text-xs font-mono font-bold px-3 py-1 rounded-full bg-[#F5C842]/20 text-[#F5C842] border border-[#F5C842]/40">
                    Active Freight Routes
                  </span>
                </div>

                {/* Simulated SVG World Map Graphic with Glowing Pulse Nodes */}
                <div className="relative my-8 h-56 w-full flex items-center justify-center">
                  <svg className="w-full h-full text-emerald-900/50" viewBox="0 0 800 400" fill="none" stroke="currentColor">
                    <path strokeDasharray="4 4" strokeWidth="2" d="M150 120 Q 300 80 400 220 T 650 140" stroke="#F5C842" opacity="0.8" />
                    <path strokeDasharray="4 4" strokeWidth="2" d="M400 220 Q 450 300 600 280" stroke="#F5C842" opacity="0.8" />
                    <path strokeDasharray="4 4" strokeWidth="2" d="M400 220 Q 250 180 180 250" stroke="#F5C842" opacity="0.8" />
                  </svg>

                  {/* Hub Node: Coimbatore */}
                  <div className="absolute top-1/2 left-[50%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                    <div className="relative">
                      <div className="w-5 h-5 rounded-full bg-[#F5C842] animate-ping absolute inset-0 opacity-75" />
                      <div className="w-5 h-5 rounded-full bg-[#F5C842] border-2 border-[#0E1A07] shadow-lg flex items-center justify-center text-[9px] font-extrabold text-[#0E1A07]">
                        IN
                      </div>
                    </div>
                    <span className="mt-1 text-[11px] font-mono font-bold text-[#F5C842] bg-[#0E1A07] px-2 py-0.5 rounded border border-[#F5C842]/40 shadow-md">
                      Coimbatore Hub
                    </span>
                  </div>

                  {/* Pulse Dots */}
                  <div className="absolute top-[28%] left-[46%] flex flex-col items-center">
                    <div className="w-3.5 h-3.5 rounded-full bg-[#F5C842] animate-pulse-dot" />
                    <span className="text-[10px] font-mono font-bold text-[#E2F1D8]">Europe (NL/DE)</span>
                  </div>

                  <div className="absolute top-[38%] left-[56%] flex flex-col items-center">
                    <div className="w-3.5 h-3.5 rounded-full bg-[#F5C842] animate-pulse-dot" />
                    <span className="text-[10px] font-mono font-bold text-[#E2F1D8]">Middle East (UAE)</span>
                  </div>

                  <div className="absolute top-[30%] left-[22%] flex flex-col items-center">
                    <div className="w-3.5 h-3.5 rounded-full bg-[#F5C842] animate-pulse-dot" />
                    <span className="text-[10px] font-mono font-bold text-[#E2F1D8]">North America (USA)</span>
                  </div>

                  <div className="absolute bottom-[20%] right-[22%] flex flex-col items-center">
                    <div className="w-3.5 h-3.5 rounded-full bg-[#F5C842] animate-pulse-dot" />
                    <span className="text-[10px] font-mono font-bold text-[#E2F1D8]">Australia / JP</span>
                  </div>
                </div>

                <div className="relative z-10 flex items-center justify-between pt-4 border-t border-white/15 text-xs text-[#E2F1D8]">
                  <span className="flex items-center gap-1.5 font-semibold">
                    <Truck className="w-4 h-4 text-[#F5C842]" />
                    FOB Tuticorin / CIF Overseas Ports
                  </span>
                  <span className="text-[#F5C842] font-bold">100% On-Time Delivery Track</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================= */}
      {/* 6. ABOUT SECTION                          */}
      {/* ========================================= */}
      <section id="about" className="py-20 lg:py-28 bg-[#FFFDF9] relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Column: Company Story */}
            <div className="lg:col-span-6 space-y-6 reveal-on-scroll">
              <span className="text-xs sm:text-sm uppercase tracking-widest font-extrabold text-[#0E1A07] bg-[#2D5016]/15 px-4 py-1.5 rounded-full inline-block">
                About CoirGreen Exports
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif-heading font-bold text-[#0E1A07]">
                Rooted in Coimbatore, Trusted Across the Globe
              </h2>
              <p className="text-base sm:text-lg text-slate-700 font-normal leading-relaxed">
                Founded in the heart of Tamil Nadu’s lush coconut belt in Coimbatore, CoirGreen Exports has grown from a local family-owned decorticating mill into a premier international exporter of eco-conscious coir substrates.
              </p>
              <p className="text-base text-slate-700 font-normal leading-relaxed">
                We work directly with over 300 regional coconut farmer cooperatives, ensuring fair trade pricing, zero-waste husk processing, and stringent laboratory quality control from raw husk collection to final compressed bale packaging.
              </p>

              {/* Key Highlights Bullets */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                {[
                  '100% Sustainable & Renewable Resource',
                  'Direct Farmer Cooperative Sourcing',
                  'Custom Blends (Pith / Chip Ratios)',
                  'Strict Lab Testing for pH & Conductivity'
                ].map((point, idx) => (
                  <div key={idx} className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-[#2D5016] shrink-0 stroke-[2.5]" />
                    <span className="text-sm font-bold text-slate-800">{point}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: Visual Showcase + Overlaid Stat Bubbles */}
            <div className="lg:col-span-6 relative reveal-on-scroll">
              <div className="relative rounded-3xl overflow-hidden bg-[#0E1A07] p-8 sm:p-12 text-white shadow-2xl border-2 border-[#F5C842]/30 min-h-[460px] flex flex-col justify-between">
                <div className="relative z-10">
                  <span className="text-xs uppercase tracking-widest font-mono font-bold text-[#F5C842]">
                    State-Of-The-Art Infrastructure
                  </span>
                  <h3 className="text-2xl font-serif-heading font-bold text-white mt-1">
                    Coimbatore Processing Facility
                  </h3>
                  <p className="text-xs text-[#E2F1D8] mt-2 max-w-md font-medium">
                    Spanning 15+ acres of drying yards, automated sifting screens, hydraulic baling presses, and a dedicated quality assurance laboratory.
                  </p>
                </div>

                {/* 4 Overlaid Stat Bubbles Grid */}
                <div className="relative z-10 grid grid-cols-2 gap-4 mt-8">
                  <div className="p-4 rounded-2xl bg-[#182C0D] border border-[#F5C842]/40 text-center shadow-lg">
                    <div className="text-2xl sm:text-3xl font-serif-heading font-extrabold text-[#F5C842]">
                      15+ Years
                    </div>
                    <div className="text-xs text-white font-bold mt-1">Industry Experience</div>
                  </div>

                  <div className="p-4 rounded-2xl bg-[#182C0D] border border-[#F5C842]/40 text-center shadow-lg">
                    <div className="text-2xl sm:text-3xl font-serif-heading font-extrabold text-[#F5C842]">
                      20+ Countries
                    </div>
                    <div className="text-xs text-white font-bold mt-1">Global Export Network</div>
                  </div>

                  <div className="p-4 rounded-2xl bg-[#182C0D] border border-[#F5C842]/40 text-center shadow-lg">
                    <div className="text-2xl sm:text-3xl font-serif-heading font-extrabold text-[#F5C842]">
                      500+
                    </div>
                    <div className="text-xs text-white font-bold mt-1">Commercial B2B Clients</div>
                  </div>

                  <div className="p-4 rounded-2xl bg-[#182C0D] border border-[#F5C842]/40 text-center shadow-lg">
                    <div className="text-2xl sm:text-3xl font-serif-heading font-extrabold text-[#F5C842]">
                      10,000+
                    </div>
                    <div className="text-xs text-white font-bold mt-1">Tons Shipped Annually</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================= */}
      {/* 7. MANUFACTURING PROCESS SECTION          */}
      {/* ========================================= */}
      <section className="py-20 lg:py-28 bg-[#0E1A07] text-white relative border-y-2 border-[#F5C842]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 reveal-on-scroll">
            <span className="text-xs sm:text-sm uppercase tracking-widest font-extrabold text-[#F5C842] bg-[#F5C842]/15 px-4 py-1.5 rounded-full inline-block mb-3 border border-[#F5C842]/30">
              Quality Assurance Workflow
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif-heading font-bold text-white">
              Our 5-Step Manufacturing Process
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#E2F1D8] font-medium">
              From raw coconut husk procurement to container stuffing, every step is rigorously monitored to meet international horticultural standards.
            </p>
          </div>

          {/* 5-Step Process Flow */}
          <div className="relative">
            <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 border-t-2 border-dashed border-[#F5C842]/50 -translate-y-12 z-0" />

            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8 relative z-10">
              {processSteps.map((step) => {
                const StepIcon = step.icon;
                return (
                  <div key={step.step} className="flex flex-col items-center text-center group reveal-on-scroll">
                    <div className="relative mb-6">
                      <div className="w-20 h-20 rounded-full bg-[#182C0D] border-2 border-[#F5C842] flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform duration-300">
                        <StepIcon className="w-8 h-8 text-[#F5C842]" />
                      </div>
                      <span className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-[#F5C842] text-[#0E1A07] font-mono font-extrabold text-xs flex items-center justify-center shadow-md">
                        {step.step}
                      </span>
                    </div>

                    <h3 className="text-lg font-serif-heading font-bold text-white mb-2 group-hover:text-[#F5C842] transition-colors">
                      {step.title}
                    </h3>
                    <p className="text-xs text-[#E2F1D8] font-normal leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ========================================= */}
      {/* 8. CERTIFICATIONS & QUALITY SECTION       */}
      {/* ========================================= */}
      <section className="py-20 lg:py-28 bg-[#F9F5F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 reveal-on-scroll">
            <span className="text-xs sm:text-sm uppercase tracking-widest font-extrabold text-[#0E1A07] bg-[#8B5E3C]/15 px-4 py-1.5 rounded-full inline-block mb-3 border border-[#8B5E3C]/30">
              Compliance & Accreditation
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif-heading font-bold text-[#0E1A07]">
              Certified for International Trade
            </h2>
            <p className="mt-4 text-base sm:text-lg text-slate-700 font-medium">
              We maintain full regulatory compliance, phytosanitary verification, and organic certifications required by customs authorities globally.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {certifications.map((cert, i) => (
              <div
                key={i}
                className="p-8 rounded-3xl bg-white border-2 border-slate-200 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col items-center text-center group reveal-on-scroll"
              >
                <div className="w-16 h-16 rounded-2xl bg-[#F5C842]/20 border border-[#F5C842]/50 flex items-center justify-center text-[#0E1A07] mb-6 group-hover:bg-[#F5C842] transition-all duration-300">
                  <Shield className="w-8 h-8 text-[#0E1A07]" />
                </div>
                <h3 className="text-xl font-serif-heading font-bold text-[#0E1A07] mb-1">
                  {cert.title}
                </h3>
                <span className="text-xs font-bold text-[#8B5E3C] uppercase tracking-wider mb-3">
                  {cert.label}
                </span>
                <p className="text-xs text-slate-600 font-normal leading-relaxed">
                  {cert.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================= */}
      {/* 9. TESTIMONIALS SECTION                   */}
      {/* ========================================= */}
      <section className="py-20 lg:py-28 bg-[#FFFDF9] border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 reveal-on-scroll">
            <span className="text-xs sm:text-sm uppercase tracking-widest font-extrabold text-[#0E1A07] bg-[#2D5016]/15 px-4 py-1.5 rounded-full inline-block mb-3">
              Global Client Reviews
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif-heading font-bold text-[#0E1A07]">
              Trusted by Commercial Buyers Worldwide
            </h2>
            <p className="mt-4 text-base sm:text-lg text-slate-700 font-medium">
              Read feedback from commercial growers, landscaping conglomerates, and garden supply distributors who rely on CoirGreen Exports.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, index) => (
              <div
                key={index}
                className="p-8 rounded-3xl bg-[#F9F5F0] border-2 border-slate-200 shadow-lg hover:shadow-xl transition-all duration-300 flex flex-col justify-between reveal-on-scroll"
              >
                <div>
                  <div className="flex items-center gap-1 text-[#F5C842] mb-4">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-current" />
                    ))}
                  </div>

                  <p className="text-sm sm:text-base text-slate-800 font-normal italic leading-relaxed mb-6">
                    "{t.quote}"
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-300 flex items-center justify-between">
                  <div>
                    <h4 className="text-base font-serif-heading font-bold text-[#0E1A07]">
                      {t.author}
                    </h4>
                    <p className="text-xs text-slate-600 font-semibold">
                      {t.role} • <span className="text-[#8B5E3C]">{t.company}</span>
                    </p>
                  </div>
                  <span className="text-2xl" title={t.country}>
                    {t.flag}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================= */}
      {/* 10. CONTACT / QUOTE REQUEST SECTION       */}
      {/* ========================================= */}
      <section id="contact" ref={quoteFormRef} className="py-20 lg:py-28 bg-[#0E1A07] text-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Column: Contact Information */}
            <div className="lg:col-span-5 space-y-8 reveal-on-scroll">
              <div>
                <span className="text-xs sm:text-sm uppercase tracking-widest font-extrabold text-[#F5C842] bg-[#F5C842]/15 px-4 py-1.5 rounded-full inline-block mb-3 border border-[#F5C842]/30">
                  Direct Export Desk
                </span>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif-heading font-bold text-white leading-tight">
                  Get a Custom Container Quote
                </h2>
                <p className="mt-4 text-base text-[#E2F1D8] font-normal leading-relaxed">
                  Have questions about custom compression ratios, EC specifications, or sea freight shipping rates? Contact our international trade specialists today.
                </p>
              </div>

              {/* Details List */}
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-[#F5C842]/20 border border-[#F5C842]/40 flex items-center justify-center shrink-0 text-[#F5C842]">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-xs font-mono uppercase text-[#F5C842] font-bold">Phone / WhatsApp</h4>
                    <a href="tel:878653212" className="text-xl font-extrabold text-white hover:text-[#F5C842] transition-colors">
                      +91 878653212
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-[#F5C842]/20 border border-[#F5C842]/40 flex items-center justify-center shrink-0 text-[#F5C842]">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-xs font-mono uppercase text-[#F5C842] font-bold">Headquarters & Plant</h4>
                    <p className="text-base font-bold text-white">
                      Coimbatore, Tamil Nadu, India
                    </p>
                    <p className="text-xs text-[#E2F1D8] font-medium mt-0.5">
                      Proximity to Tuticorin Port (VOC Port Authority)
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-[#F5C842]/20 border border-[#F5C842]/40 flex items-center justify-center shrink-0 text-[#F5C842]">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-xs font-mono uppercase text-[#F5C842] font-bold">Export Inquiry Email</h4>
                    <p className="text-base font-bold text-white">
                      export@coirgreenexports.com
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-[#F5C842]/20 border border-[#F5C842]/40 flex items-center justify-center shrink-0 text-[#F5C842]">
                    <Clock className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-xs font-mono uppercase text-[#F5C842] font-bold">Inquiry Response Desk</h4>
                    <p className="text-sm font-bold text-white">
                      Mon - Sat: 8:00 AM - 8:00 PM (IST)
                    </p>
                    <p className="text-xs text-[#F5C842] font-extrabold mt-0.5">
                      Guaranteed Response within 12 Hours
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Quote Request Form */}
            <div className="lg:col-span-7 reveal-on-scroll">
              <div className="p-8 sm:p-10 rounded-3xl bg-[#182C0D] border-2 border-[#F5C842]/30 shadow-2xl">
                <h3 className="text-2xl font-serif-heading font-bold text-white mb-2">
                  Request Export Quotation
                </h3>
                <p className="text-xs text-[#E2F1D8] mb-6 font-medium">
                  Fill in your container specifications to receive FOB / CIF pricing directly in your inbox.
                </p>

                {formSubmitted ? (
                  <div className="p-8 rounded-2xl bg-[#0E1A07] border-2 border-[#F5C842] text-center space-y-4">
                    <div className="w-16 h-16 rounded-full bg-[#F5C842] text-[#0E1A07] mx-auto flex items-center justify-center">
                      <Check className="w-10 h-10 stroke-[3]" />
                    </div>
                    <h4 className="text-2xl font-serif-heading font-bold text-white">
                      Inquiry Received!
                    </h4>
                    <p className="text-sm text-[#E2F1D8]">
                      Thank you, <span className="font-bold text-[#F5C842]">{formData.name}</span>. Our export logistics manager will review your specs and send a proforma quotation to your email shortly.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleFormSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-white mb-1">
                          Your Name *
                        </label>
                        <input
                          type="text"
                          name="name"
                          required
                          value={formData.name}
                          onChange={handleFormChange}
                          placeholder="e.g. David Miller"
                          className="w-full px-4 py-3 rounded-xl bg-[#0E1A07] border border-white/30 text-white placeholder-slate-400 text-sm focus:outline-none focus:border-[#F5C842] transition-colors font-medium"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-white mb-1">
                          Company Name *
                        </label>
                        <input
                          type="text"
                          name="company"
                          required
                          value={formData.company}
                          onChange={handleFormChange}
                          placeholder="e.g. AgriWorld B.V."
                          className="w-full px-4 py-3 rounded-xl bg-[#0E1A07] border border-white/30 text-white placeholder-slate-400 text-sm focus:outline-none focus:border-[#F5C842] transition-colors font-medium"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-white mb-1">
                          Country / Destination Port *
                        </label>
                        <input
                          type="text"
                          name="country"
                          required
                          value={formData.country}
                          onChange={handleFormChange}
                          placeholder="e.g. Netherlands / Rotterdam Port"
                          className="w-full px-4 py-3 rounded-xl bg-[#0E1A07] border border-white/30 text-white placeholder-slate-400 text-sm focus:outline-none focus:border-[#F5C842] transition-colors font-medium"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-white mb-1">
                          Product Interested In *
                        </label>
                        <select
                          name="product"
                          value={formData.product}
                          onChange={handleFormChange}
                          className="w-full px-4 py-3 rounded-xl bg-[#0E1A07] border border-white/30 text-white text-sm focus:outline-none focus:border-[#F5C842] transition-colors font-medium"
                        >
                          {products.map((p) => (
                            <option key={p.id} value={p.name}>
                              {p.name}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-white mb-1">
                        Quantity Required (e.g. 1 FCL 40ft HC / 24 Metric Tons)
                      </label>
                      <input
                        type="text"
                        name="quantity"
                        value={formData.quantity}
                        onChange={handleFormChange}
                        placeholder="e.g. 2 x 40ft High Cube Containers"
                        className="w-full px-4 py-3 rounded-xl bg-[#0E1A07] border border-white/30 text-white placeholder-slate-400 text-sm focus:outline-none focus:border-[#F5C842] transition-colors font-medium"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-white mb-1">
                        Message / Specifications (EC, Compression, Packaging)
                      </label>
                      <textarea
                        name="message"
                        rows={3}
                        value={formData.message}
                        onChange={handleFormChange}
                        placeholder="Please specify target EC level, palletization requirements, or port of destination..."
                        className="w-full px-4 py-3 rounded-xl bg-[#0E1A07] border border-white/30 text-white placeholder-slate-400 text-sm focus:outline-none focus:border-[#F5C842] transition-colors font-medium"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-4 px-6 rounded-xl font-bold text-base text-[#0E1A07] bg-[#F5C842] hover:bg-[#FCE38A] transition-all shadow-xl flex items-center justify-center gap-2 transform hover:-translate-y-0.5"
                    >
                      <Send className="w-5 h-5 text-[#0E1A07] stroke-[2.5]" />
                      Send Inquiry
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================= */}
      {/* 11. FOOTER SECTION                        */}
      {/* ========================================= */}
      <footer className="bg-[#0E1A07] text-white border-t-2 border-[#F5C842]/20 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
            {/* Column 1: Logo & Business Info */}
            <div className="space-y-4">
              <a href="#home" className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#F5C842] flex items-center justify-center text-[#0E1A07] shadow-md">
                  <Leaf className="w-6 h-6 text-[#0E1A07]" />
                </div>
                <span className="text-2xl font-serif-heading font-extrabold text-white">
                  CoirGreen <span className="text-[#F5C842]">Exports</span>
                </span>
              </a>
              <p className="text-xs text-[#E2F1D8] font-normal leading-relaxed">
                Nature's Finest — From Coimbatore to the World. Leading manufacturer and exporter of premium coco peat, coir fibre, and erosion control geotextiles.
              </p>
              <div className="text-xs text-white font-bold space-y-1">
                <p>📍 Coimbatore, Tamil Nadu, India</p>
                <p>📞 +91 878653212</p>
              </div>
            </div>

            {/* Column 2: Quick Navigation */}
            <div>
              <h4 className="text-sm font-serif-heading font-bold text-[#F5C842] uppercase tracking-wider mb-4">
                Quick Links
              </h4>
              <ul className="space-y-2 text-xs text-[#E2F1D8] font-medium">
                {['Home', 'Products', 'About', 'Export', 'Contact'].map((link) => (
                  <li key={link}>
                    <a
                      href={`#${link.toLowerCase()}`}
                      className="hover:text-[#F5C842] transition-colors flex items-center gap-1.5"
                    >
                      <ChevronRight className="w-3 h-3 text-[#F5C842]" />
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Key Products */}
            <div>
              <h4 className="text-sm font-serif-heading font-bold text-[#F5C842] uppercase tracking-wider mb-4">
                Our Products
              </h4>
              <ul className="space-y-2 text-xs text-[#E2F1D8] font-medium">
                {products.slice(0, 5).map((prod) => (
                  <li key={prod.id}>
                    <button
                      onClick={() => handleProductQuoteClick(prod.name)}
                      className="hover:text-[#F5C842] transition-colors flex items-center gap-1.5 text-left"
                    >
                      <ChevronRight className="w-3 h-3 text-[#F5C842]" />
                      {prod.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 4: Social & Global Tagline */}
            <div>
              <h4 className="text-sm font-serif-heading font-bold text-[#F5C842] uppercase tracking-wider mb-4">
                Global Network
              </h4>
              <p className="text-xs text-[#E2F1D8] mb-4 font-normal">
                Exporting premium washed and unwashed coconut coir substrates from Coimbatore to ports across Europe, America, Middle East & Asia.
              </p>

              {/* Social Icons */}
              <div className="flex items-center gap-3">
                <a
                  href="https://wa.me/91878653212?text=Hello%20CoirGreen%20Exports,%20I%20am%20interested%20in%20a%20quote"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center hover:bg-[#F5C842] hover:text-[#0E1A07] transition-colors text-white"
                >
                  <Phone className="w-4 h-4" />
                </a>
                <a
                  href="#contact"
                  aria-label="LinkedIn"
                  className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center hover:bg-[#F5C842] hover:text-[#0E1A07] transition-colors text-white"
                >
                  <Globe className="w-4 h-4" />
                </a>
                <a
                  href="#contact"
                  aria-label="Email"
                  className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center hover:bg-[#F5C842] hover:text-[#0E1A07] transition-colors text-white"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-8 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#E2F1D8]">
            <p>© {new Date().getFullYear()} CoirGreen Exports. All Rights Reserved. Coimbatore, Tamil Nadu, India.</p>
            <p className="font-serif-heading font-bold italic text-[#F5C842]">
              "Exporting from Coimbatore to the World"
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
