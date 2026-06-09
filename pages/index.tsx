import { motion } from 'framer-motion'
import { Zap, Globe, Users, Brain, Pen, Monitor, Video, Database, Star, ArrowRight, Phone, Mail, MapPin, CheckCircle, TrendingUp, Award, Shield, ChevronLeft, ChevronRight, Map, Cpu } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'
import Header from '../components/Header'
import ChatBox from '../components/ChatBox'
import Footer from '../components/Footer'
import SEO from '../components/SEO'
import { useState, useEffect, useRef, useCallback, useMemo } from 'react'



// Define types for our components
type PortfolioItem = {
  type: string;
  title: string;
  description: string;
  image: string;
  feedback: string;
};

type Service = {
  icon: any; // Using any for Lucide icon components
  title: string;
  description: string;
  features: string[];
};

// Portfolio Carousel Component
function PortfolioCarousel({ items }: { items: PortfolioItem[] }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visibleItems, setVisibleItems] = useState(3);
  const carouselRef = useRef(null);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        setVisibleItems(1);
      } else if (window.innerWidth < 1024) {
        setVisibleItems(2);
      } else {
        setVisibleItems(3);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prevIndex) => 
      prevIndex + visibleItems >= items.length ? 0 : prevIndex + 1
    );
  }, [visibleItems, items.length]);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? Math.max(0, items.length - visibleItems) : prevIndex - 1
    );
  }, [visibleItems, items.length]);

  useEffect(() => {
    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, [nextSlide]);

  return (
    <div className="relative">
      <div className="overflow-hidden" ref={carouselRef}>
        <div 
          className="flex transition-transform duration-500 ease-in-out"
          style={{ transform: `translateX(-${currentIndex * (100 / visibleItems)}%)` }}
        >
          {items.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className={`w-full shrink-0 px-3`}
              style={{ width: `${100 / visibleItems}%` }}
            >
              <div className="bg-white rounded-xl shadow-lg overflow-hidden h-full hover:shadow-xl transition-shadow group hover:-translate-y-1 duration-300">
                <div className="h-48 bg-gray-200 relative overflow-hidden">
                  <Image
                    src={`/images/portfolio/${item.image}`}
                    alt={item.title}
                    fill
                    className="object-cover object-center transition-transform duration-500 group-hover:scale-110"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-br from-primary-900/60 to-primary-800/60"></div>
                </div>
                <div className="p-6">
                  <div className="text-accent-500 font-semibold text-sm mb-2">{item.type}</div>
                  <h3 className="font-bold text-lg mb-2 text-primary-800">{item.title}</h3>
                  <p className="text-primary-700 text-sm mb-4">{item.description}</p>
                  <div className="bg-primary-100 p-3 rounded-lg italic text-sm text-primary-700 border-l-4 border-accent-500">
                    &quot;{item.feedback}&quot;
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      
      <button 
        onClick={prevSlide} 
        className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 bg-accent-500 shadow-lg rounded-full p-3 z-10 hover:bg-accent-600 transition-colors"
        aria-label="Previous slide"
      >
        <ChevronLeft size={24} className="text-primary-100" />
      </button>
      <button 
        onClick={nextSlide} 
        className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 bg-accent-500 shadow-lg rounded-full p-3 z-10 hover:bg-accent-600 transition-colors"
        aria-label="Next slide"
      >
        <ChevronRight size={24} className="text-primary-100" />
      </button>
      
      <div className="flex justify-center mt-6 space-x-2">
        {Array.from({ length: Math.ceil(items.length / visibleItems) }).map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index * visibleItems)}
            className={`w-2.5 h-2.5 rounded-full ${currentIndex >= index * visibleItems && currentIndex < (index + 1) * visibleItems ? 'bg-accent-500' : 'bg-primary-300'}`}
            aria-label={`Go to slide group ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}



export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [showError, setShowError] = useState(false);
  const totalSlides = 3;

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % totalSlides);
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setShowError(false);
    
    // Validate form
    if (!formData.name || !formData.email || !formData.message) {
      setShowError(true);
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      // Save to database
      const response = await fetch('/api/simple-contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      
      if (response.ok) {
        // Also create WhatsApp message
        const message = `Name: ${formData.name}\nEmail: ${formData.email}\nMessage: ${formData.message}`;
        const whatsappUrl = `https://wa.me/254700000000?text=${encodeURIComponent(message)}`;
        window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
        
        setSubmitStatus('success');
        setFormData({ name: '', email: '', message: '' });
        setShowError(false);
      } else {
        throw new Error('Failed to submit form');
      }
    } catch (error) {
      console.error('Form submission error:', error);
      setShowError(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const services = [
    {
      icon: Monitor,
      title: 'Web Development & Design',
      description: 'Professional website and mobile app design solutions for your business.',
      link: '/services/web-development-and-design'
    },
    {
      icon: Brain,
      title: 'AI & Automation Solutions',
      description: 'Cutting-edge AI solutions and automation to streamline your processes.',
      link: '/services/ai-and-automation-solutions'
    },
    {
      icon: Pen,
      title: 'Graphic Design & Branding',
      description: 'Creative design and branding solutions for your brand identity.',
      link: '/services/graphic-design-and-branding'
    },
    {
      icon: Globe,
      title: 'Digital Marketing',
      description: 'Grow your brand on platforms Kenyans actually use: TikTok, Instagram, Facebook, Google.',
      link: '/services/digital-marketing'
    }
  ]

  const portfolioItems = [
    { 
      type: 'Writing', 
      title: 'Tech Blog Series', 
      description: 'Comprehensive AI and automation blog series for SaaS company',
      image: 'pen-4337521_1280.jpg',
      feedback: 'The blog series increased our organic traffic by 45% in just two months!'
    },
    { 
      type: 'Design', 
      title: 'Brand Identity', 
      description: 'Complete rebrand for African fintech startup',
      image: 'brand-identity.jpg',
      feedback: 'Our new brand identity perfectly captures our vision and values.'
    },
    { 
      type: 'Video', 
      title: 'Product Demo', 
      description: 'Engaging product demonstration video for mobile app',
      image: 'pexels-pavel-danilyuk-8438918.jpg',
      feedback: 'The demo video helped us increase conversion rates by 32%.'
    },
    { 
      type: 'AI', 
      title: 'Chatbot Integration', 
      description: 'Custom ChatGPT integration for customer support',
      image: 'pexels-googledeepmind-17485013.jpg',
      feedback: 'Our support team is now 3x more efficient thanks to the AI integration.'
    },
    { 
      type: 'Web Development', 
      title: 'E-commerce Platform', 
      description: 'Custom e-commerce solution for a boutique fashion brand',
      image: 'ecommerce.jpg',
      feedback: 'Sales increased by 78% within the first quarter after launch!'
    },
    { 
      type: 'Marketing', 
      title: 'Digital Campaign', 
      description: 'Integrated digital marketing campaign for product launch',
      image: 'pexels-tara-winstead-8849283.jpg',
      feedback: 'The campaign exceeded our expectations with 2.5x ROI.'
    }
  ]

  const testimonials = [
    {
      name: 'Amara Okonkwo',
      company: 'Savanna FinTech, Nairobi',
      text: 'Nexus Smart Pack Ltd transformed our content strategy. Their AI-driven approach combined with creative writing delivered exceptional results.',
      rating: 5
    },
    {
      name: 'David Muthoni',
      company: 'GreenHarvest Agritech, Nakuru',
      text: 'The team\'s expertise in both technology and creativity is unmatched. They delivered our project ahead of schedule with outstanding quality.',
      rating: 5
    },
    {
      name: 'Fatima Hassan',
      company: 'Coastal Hospitality Group, Mombasa',
      text: 'Working with Nexus Smart Pack was a game-changer. Their East African talent pool brought fresh perspectives to our global campaigns.',
      rating: 5
    }
  ]

  return (
    <div className="min-h-screen bg-white dark:bg-primary-900 text-gray-900 dark:text-white transition-colors duration-300">
      <SEO />
      <Header />
      <ChatBox />
      
      {/* Hero Section */}
      <section id="home" className="pt-16 relative overflow-hidden min-h-screen flex items-center bg-secondary-50 dark:bg-primary-900 transition-colors duration-500">
        {/* Animated Background Blobs */}
        <motion.div 
          animate={{ scale: [1, 1.2, 1], x: [0, 50, 0], y: [0, 30, 0] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-0 left-1/4 w-96 h-96 bg-accent-400 dark:bg-accent-600 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-[128px] opacity-50 dark:opacity-30"
        />
        <motion.div 
          animate={{ scale: [1, 1.3, 1], x: [0, -50, 0], y: [0, 50, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute top-0 right-1/4 w-96 h-96 bg-secondary-400 dark:bg-secondary-600 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-[128px] opacity-50 dark:opacity-30"
        />
        <motion.div 
          animate={{ scale: [1, 1.4, 1], x: [0, 30, 0], y: [0, -50, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut", delay: 4 }}
          className="absolute -bottom-32 left-1/2 w-96 h-96 bg-primary-400 dark:bg-primary-500 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-[128px] opacity-50 dark:opacity-30"
        />
        
        {/* Subtle Geometric Pattern Overlay */}
        <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05]" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)', backgroundSize: '32px 32px' }}></div>
        
        {/* Hero Content */}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 w-full z-10">
          <div className="text-center">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight font-['Sora'] text-primary-900 dark:text-white"
            >
              Where AI and Creativity Power <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-500 to-secondary-500">East Africa</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-lg sm:text-xl md:text-2xl mb-8 max-w-4xl mx-auto text-gray-700 dark:text-gray-300 px-2 leading-relaxed"
            >
              Nairobi-based digital solutions for businesses across Kenya, Tanzania, Uganda & Rwanda — powered by cutting-edge AI.
            </motion.p>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 justify-center px-4"
            >
              <Link href="/contact" className="bg-gradient-to-r from-accent-500 to-accent-600 text-white px-8 py-4 rounded-xl font-semibold hover:from-accent-600 hover:to-accent-700 transition-all duration-300 inline-flex items-center justify-center shadow-lg hover:shadow-accent-500/30 w-full sm:w-auto hover:-translate-y-1">
                Get a Free Quote
                <ArrowRight className="ml-2" size={20} />
              </Link>
              <Link href="/portfolio" className="bg-white/50 dark:bg-primary-800/50 backdrop-blur-sm border-2 border-primary-900/10 dark:border-white/10 text-primary-900 dark:text-white px-8 py-4 rounded-xl font-semibold hover:bg-primary-900 hover:text-white dark:hover:bg-white dark:hover:text-primary-900 transition-all duration-300 w-full sm:w-auto text-center hover:-translate-y-1 shadow-lg">
                See Our Work
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-secondary-100 dark:bg-secondary-800 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-primary-600 dark:text-primary-400 mb-6">About Nexus Smart Pack Ltd</h2>
            <p className="text-xl text-secondary-700 dark:text-secondary-300 max-w-3xl mx-auto">
              A Nairobi-based company connecting East African talent with global opportunities, powered by AI innovation.
            </p>
          </div>
          
          <div className="grid lg:grid-cols-3 gap-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center bg-white dark:bg-primary-800 p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 relative overflow-hidden border border-gray-100 dark:border-primary-700"
            >
              <div className="relative z-10">
                <div className="w-24 h-24 mx-auto mb-6 rounded-full overflow-hidden bg-gradient-to-br from-accent-400 to-accent-600 flex items-center justify-center shadow-md">
                  <Map className="text-white" size={40} />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-primary-900 dark:text-white">Regional Reach</h3>
                <p className="text-gray-600 dark:text-gray-300">
                  Serving businesses across Kenya, Tanzania, Uganda & Rwanda with dedicated local support.
                </p>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="text-center bg-white dark:bg-primary-800 p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 relative overflow-hidden border border-gray-100 dark:border-primary-700"
            >
              <div className="relative z-10">
                <div className="w-24 h-24 mx-auto mb-6 rounded-full overflow-hidden bg-gradient-to-br from-secondary-400 to-secondary-600 flex items-center justify-center shadow-md">
                  <Globe className="text-white" size={40} />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-primary-900 dark:text-white">Global Talent</h3>
                <p className="text-gray-600 dark:text-gray-300">
                  Leveraging East Africa&apos;s top digital professionals for world-class results.
                </p>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
              className="text-center bg-white dark:bg-primary-800 p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 relative overflow-hidden border border-gray-100 dark:border-primary-700"
            >
              <div className="relative z-10">
                <div className="w-24 h-24 mx-auto mb-6 rounded-full overflow-hidden bg-gradient-to-br from-primary-600 to-primary-900 flex items-center justify-center shadow-md">
                  <Cpu className="text-accent-500" size={40} />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-primary-900 dark:text-white">AI Integration</h3>
                <p className="text-gray-600 dark:text-gray-300">
                  Combining local creativity with artificial intelligence to deliver superior results efficiently.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
      
      {/* Stats Bar */}
      <section className="bg-primary-900 py-16 text-white border-y border-primary-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <h3 className="text-4xl md:text-5xl font-bold text-accent-500 mb-2 font-['Sora']">50+</h3>
              <p className="text-gray-300 font-medium uppercase tracking-wider text-sm">Projects</p>
            </div>
            <div>
              <h3 className="text-4xl md:text-5xl font-bold text-secondary-500 mb-2 font-['Sora']">4</h3>
              <p className="text-gray-300 font-medium uppercase tracking-wider text-sm">Countries</p>
            </div>
            <div>
              <h3 className="text-4xl md:text-5xl font-bold text-accent-500 mb-2 font-['Sora']">24/7</h3>
              <p className="text-gray-300 font-medium uppercase tracking-wider text-sm">Support</p>
            </div>
            <div>
              <h3 className="text-4xl md:text-5xl font-bold text-secondary-500 mb-2 font-['Sora']">100%</h3>
              <p className="text-gray-300 font-medium uppercase tracking-wider text-sm">Satisfaction</p>
            </div>
          </div>
        </div>
      </section>



      {/* Services Section with Slider */}
      <section id="services" className="py-20 bg-white dark:bg-primary-700 text-gray-900 dark:text-white relative">
        <div className="absolute inset-0 opacity-40 dark:opacity-30 mix-blend-multiply dark:mix-blend-screen">
          <Image src="/images/backgrounds/automation-bg.webp" alt="Automation background" fill className="object-cover object-center" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-accent-500 mb-6">Our Services</h2>
            <p className="text-xl text-gray-900 dark:text-secondary-50 max-w-3xl mx-auto">
              Comprehensive digital solutions tailored for entrepreneurs, startups, and businesses worldwide.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <Link href={service.link} key={service.title}>
                <div className="bg-white dark:bg-primary-600 p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 hover:-translate-y-1 cursor-pointer border border-gray-200 dark:border-primary-500">
                  <service.icon className="text-accent-600 dark:text-accent-500 mb-4" size={40} />
                  <h3 className="text-lg font-bold mb-3 text-gray-900 dark:text-white">{service.title}</h3>
                  <p className="text-gray-700 dark:text-white/90 text-sm">{service.description}</p>
                  <div className="mt-4">
                    <div className="inline-block bg-accent-600 dark:bg-accent-500 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-accent-700 dark:hover:bg-accent-600 transition-colors">
                      Learn More
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Section with Carousel */}
      <section id="portfolio" className="py-20 bg-gray-50 dark:bg-primary-800 relative overflow-hidden">
        <div className="absolute inset-0 opacity-60 dark:opacity-40 mix-blend-multiply dark:mix-blend-screen">
          <Image src="/images/backgrounds/pexels-energepic-com-27411-313690.jpg" alt="Portfolio background" fill className="object-cover object-center" />
        </div>
        <div className="absolute inset-0 bg-white/70 dark:bg-primary-800/70"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">Our Portfolio</h2>
            <p className="text-xl text-gray-700 dark:text-gray-300 max-w-3xl mx-auto">
              Showcasing our best work across writing, design, video, and AI services.
            </p>
          </div>
          
          <PortfolioCarousel items={portfolioItems} />
        </div>
      </section>



      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gray-100 dark:bg-primary-800 text-gray-900 dark:text-white relative overflow-hidden">
        <div className="absolute inset-0 mix-blend-multiply dark:mix-blend-screen">
          <div className="absolute left-0 top-0 w-1/2 h-full opacity-60 dark:opacity-40">
            <Image src="/images/contact-bg.webp" alt="Contact background" fill className="object-contain object-bottom" />
          </div>
          <div className="absolute right-0 top-0 w-1/2 h-full opacity-60 dark:opacity-40">
            <Image src="/images/logo.webp" alt="Logo background" fill className="object-cover object-center" />
          </div>
        </div>
        <div className="absolute inset-0 bg-gray-100/60 dark:bg-primary-800/60"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900 dark:text-white">Let&apos;s Work Together</h2>
            <p className="text-xl opacity-90 max-w-3xl mx-auto">
              Ready to transform your business with AI-powered creativity? Get in touch for a free consultation.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">Contact Information</h3>
              <div className="space-y-4">
                <div className="flex items-center p-4 bg-secondary-50 dark:bg-secondary-700 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                  <Mail className="mr-4 text-accent-500" size={24} />
                  <span className="text-secondary-800 dark:text-secondary-200">info@nexussmartpack.co.ke</span>
                </div>
                <div className="flex items-center p-4 bg-secondary-50 dark:bg-secondary-700 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                  <Phone className="mr-4 text-accent-500" size={24} />
                  <span className="text-secondary-800 dark:text-secondary-200">+254 700 000 000</span>
                </div>
                <div className="flex items-center p-4 bg-secondary-50 dark:bg-secondary-700 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                  <MapPin className="mr-4 text-accent-500" size={24} />
                  <div className="text-secondary-800 dark:text-secondary-200">
                    <div>Nairobi, Kenya</div>
                  </div>
                </div>
                <div className="flex items-center p-4 bg-secondary-50 dark:bg-secondary-700 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                  <Globe className="mr-4 text-accent-500" size={24} />
                  <span className="text-secondary-800 dark:text-secondary-200">Available Worldwide - 24/7 Support</span>
                </div>
              </div>
            </div>
            
            <div className="bg-white dark:bg-primary-900 p-8 rounded-xl shadow-lg text-gray-900 dark:text-white border border-gray-200 dark:border-primary-700">
              <h3 className="text-2xl font-bold mb-6 text-accent-600 dark:text-accent-500">Quick Contact</h3>
              <form className="space-y-4" onSubmit={handleSubmit}>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Your Name"
                  className="w-full p-3 rounded-lg bg-gray-50 dark:bg-primary-800 border border-gray-300 dark:border-primary-700 placeholder-gray-500 dark:placeholder-gray-400 text-gray-900 dark:text-white focus:border-accent-600 dark:focus:border-accent-500 focus:ring-1 focus:ring-accent-600 dark:focus:ring-accent-500 outline-none"
                />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="Your Email"
                  className="w-full p-3 rounded-lg bg-gray-50 dark:bg-primary-800 border border-gray-300 dark:border-primary-700 placeholder-gray-500 dark:placeholder-gray-400 text-gray-900 dark:text-white focus:border-accent-600 dark:focus:border-accent-500 focus:ring-1 focus:ring-accent-600 dark:focus:ring-accent-500 outline-none"
                />
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Tell us about your project"
                  rows={4}
                  className="w-full p-3 rounded-lg bg-gray-50 dark:bg-primary-800 border border-gray-300 dark:border-primary-700 placeholder-gray-500 dark:placeholder-gray-400 text-gray-900 dark:text-white focus:border-accent-600 dark:focus:border-accent-500 focus:ring-1 focus:ring-accent-600 dark:focus:ring-accent-500 outline-none resize-none"
                ></textarea>
                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full bg-accent-600 dark:bg-accent-500 text-white py-3 rounded-lg font-semibold hover:bg-accent-700 dark:hover:bg-accent-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </button>
                {submitStatus === 'success' && (
                  <p className="text-green-400 text-sm text-center">Message sent successfully!</p>
                )}
                {showError && (
                  <p className="text-red-400 text-sm text-center">Please fill in all fields.</p>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}