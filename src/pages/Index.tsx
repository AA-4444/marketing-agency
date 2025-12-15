import React from 'react';
import { Link } from 'react-router-dom';
import { Navbar } from '@/components/Navbar';
import { SEOHead } from '@/components/SEOHead';
import { Button } from '@/components/ui/button';
import { ArrowRight, Zap, Target, TrendingUp, Users, BarChart3, Palette, Quote } from 'lucide-react';
import { RotatingBadge } from '@/components/RotatingBadge';

const services = [
  {
    icon: Target,
    title: 'SEO & Search',
    description: 'Dominate search rankings with data-driven SEO strategies that drive organic growth.',
  },
  {
    icon: TrendingUp,
    title: 'Performance Marketing',
    description: 'ROI-focused paid campaigns across Google, Meta, and programmatic channels.',
  },
  {
    icon: Users,
    title: 'Social Media',
    description: 'Build engaged communities and create viral content that converts.',
  },
  {
    icon: Palette,
    title: 'Creative & Branding',
    description: 'Distinctive visual identities and campaigns that make brands unforgettable.',
  },
  {
    icon: BarChart3,
    title: 'Analytics & Insights',
    description: 'Turn data into actionable insights with comprehensive tracking and reporting.',
  },
  {
    icon: Zap,
    title: 'Web Development',
    description: 'High-converting websites and landing pages built for performance.',
  },
];

const stats = [
  { value: '250+', label: 'Clients Served' },
  { value: '$50M+', label: 'Revenue Generated' },
  { value: '98%', label: 'Client Retention' },
  { value: '15+', label: 'Years Experience' },
];

const testimonials = [
  {
    quote: "FLUX transformed our digital presence completely. Our organic traffic increased by 340% in just 6 months.",
    author: "Jessica Miller",
    role: "CMO, TechStart Inc.",
    metric: "+340% Traffic",
  },
  {
    quote: "The ROI on our paid campaigns has never been better. They truly understand performance marketing.",
    author: "David Park",
    role: "Founder, Elevate Commerce",
    metric: "5.2x ROAS",
  },
  {
    quote: "Their creative team brought our brand vision to life in ways we never imagined possible.",
    author: "Amanda Chen",
    role: "Brand Director, Nova Labs",
    metric: "+200% Engagement",
  },
];

const cases = [
  {
    client: "TechStart Inc.",
    category: "SEO & Content",
    result: "+340% Organic Traffic",
    description: "Complete SEO overhaul and content strategy for B2B SaaS platform.",
  },
  {
    client: "Elevate Commerce",
    category: "Performance Marketing",
    result: "5.2x ROAS",
    description: "Multi-channel paid media strategy driving $2.4M in attributed revenue.",
  },
  {
    client: "Nova Labs",
    category: "Brand & Creative",
    result: "+200% Brand Awareness",
    description: "Full rebrand and launch campaign for emerging tech company.",
  },
  {
    client: "GreenPath Finance",
    category: "Web Development",
    result: "+180% Conversions",
    description: "Website redesign focused on conversion optimization and UX.",
  },
];

const Index = () => {
  const scrollToServices = () => {
    const servicesSection = document.getElementById('services-section');
    servicesSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-background">
      <SEOHead 
        title="FLUX Digital Agency | Full-Service Marketing"
        description="We're a full-service digital marketing agency helping brands grow through SEO, paid media, social, and creative. Let's build something remarkable."
        keywords="digital marketing agency, SEO, paid media, social media marketing, branding, web development"
      />
      
      <div className="animate-fade-in" style={{ animationDelay: '0.1s', animationFillMode: 'both' }}>
        <Navbar />
      </div>

      {/* Rotating Badge */}
      <RotatingBadge 
        text="EXPLORE" 
        onClick={scrollToServices}
        showIcon={true}
        icon={<ArrowRight className="w-6 h-6 md:w-8 md:h-8 rotate-90" />}
      />

      {/* Hero Section */}
      <section className="pt-32 md:pt-40 lg:pt-48 pb-16 md:pb-24 lg:pb-32 px-4 md:px-8">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-medium leading-[0.95] tracking-tight mb-8 md:mb-12">
            <div className="flex flex-wrap items-center gap-2 md:gap-3">
              <span className="border border-foreground px-4 md:px-6 py-2 md:py-4 animate-fade-in" style={{ animationDelay: '0.2s', animationFillMode: 'both' }}>
                We
              </span>
              <span className="border border-foreground px-4 md:px-6 py-2 md:py-4 animate-fade-in" style={{ animationDelay: '0.3s', animationFillMode: 'both' }}>
                build
              </span>
              <span className="bg-volt text-foreground border border-foreground px-4 md:px-6 py-2 md:py-4 rounded-[20px] md:rounded-[40px] animate-fade-in" style={{ animationDelay: '0.4s', animationFillMode: 'both' }}>
                brands
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-2 md:gap-3 mt-2 md:mt-3">
              <span className="border border-foreground px-4 md:px-6 py-2 md:py-4 animate-fade-in" style={{ animationDelay: '0.5s', animationFillMode: 'both' }}>
                that
              </span>
              <span className="border border-foreground px-4 md:px-6 py-2 md:py-4 animate-fade-in" style={{ animationDelay: '0.6s', animationFillMode: 'both' }}>
                people
              </span>
              <span className="bg-foreground text-background border border-foreground px-4 md:px-6 py-2 md:py-4 animate-fade-in" style={{ animationDelay: '0.7s', animationFillMode: 'both' }}>
                remember
              </span>
            </div>
          </h1>
          
          <p className="text-lg md:text-xl lg:text-2xl text-muted-foreground max-w-2xl animate-fade-in" style={{ animationDelay: '0.8s', animationFillMode: 'both' }}>
            Full-service digital marketing agency. SEO, paid media, social, creative — we do it all, and we do it exceptionally well.
          </p>

          <div className="flex flex-wrap gap-4 mt-10 md:mt-12 animate-fade-in" style={{ animationDelay: '0.9s', animationFillMode: 'both' }}>
            <Link to="/contact">
              <Button size="lg" className="h-12 md:h-14 px-6 md:px-8 text-base md:text-lg rounded-none bg-foreground text-background hover:bg-volt hover:text-foreground transition-all duration-300">
                Start a Project
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link to="/services">
              <Button variant="outline" size="lg" className="h-12 md:h-14 px-6 md:px-8 text-base md:text-lg rounded-none border-foreground hover:bg-foreground hover:text-background transition-all duration-300">
                Our Services
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 md:py-16 px-4 md:px-8 border-y border-border">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            {stats.map((stat, index) => (
              <div 
                key={stat.label} 
                className="text-center animate-fade-in"
                style={{ animationDelay: `${1.0 + index * 0.1}s`, animationFillMode: 'both' }}
              >
                <div className="text-3xl md:text-4xl lg:text-5xl font-medium mb-2">{stat.value}</div>
                <div className="text-sm md:text-base text-muted-foreground uppercase tracking-wider">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services-section" className="py-16 md:py-24 lg:py-32 px-4 md:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-medium mb-4">What We Do</h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-xl">
              Comprehensive digital solutions to grow your business at every stage.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {services.map((service, index) => (
              <div 
                key={service.title}
                className="group border border-border p-6 md:p-8 hover:border-foreground hover:bg-foreground transition-all duration-300 animate-fade-in"
                style={{ animationDelay: `${1.2 + index * 0.1}s`, animationFillMode: 'both' }}
              >
                <service.icon className="w-8 h-8 md:w-10 md:h-10 mb-4 md:mb-6 group-hover:text-volt transition-colors" />
                <h3 className="text-xl md:text-2xl font-medium mb-3 group-hover:text-background transition-colors">
                  {service.title}
                </h3>
                <p className="text-muted-foreground group-hover:text-background/70 transition-colors">
                  {service.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 md:mt-16 text-center">
            <Link to="/services">
              <Button variant="outline" size="lg" className="h-12 md:h-14 px-6 md:px-8 text-base md:text-lg rounded-none border-foreground hover:bg-foreground hover:text-background transition-all duration-300">
                View All Services
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Cases Section */}
      <section className="py-16 md:py-24 lg:py-32 px-4 md:px-8 bg-foreground text-background">
        <div className="max-w-6xl mx-auto">
          <div className="mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-medium mb-4">Selected Work</h2>
            <p className="text-lg md:text-xl text-background/70 max-w-xl">
              Real results for real brands. Here's a glimpse of what we've achieved.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {cases.map((caseItem, index) => (
              <div 
                key={caseItem.client}
                className="group border border-background/20 p-6 md:p-8 hover:border-volt transition-all duration-300"
              >
                <div className="flex items-start justify-between mb-4">
                  <span className="text-sm text-volt uppercase tracking-wider">{caseItem.category}</span>
                  <span className="text-2xl md:text-3xl font-medium text-volt">{caseItem.result}</span>
                </div>
                <h3 className="text-xl md:text-2xl font-medium mb-3">{caseItem.client}</h3>
                <p className="text-background/70">{caseItem.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 md:mt-16 text-center">
            <Link to="/contact">
              <Button size="lg" className="h-12 md:h-14 px-6 md:px-8 text-base md:text-lg rounded-none bg-volt text-foreground hover:bg-background hover:text-foreground transition-all duration-300">
                Start Your Success Story
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 md:py-24 lg:py-32 px-4 md:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-medium mb-4">What Clients Say</h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-xl">
              Don't just take our word for it. Hear from the brands we've helped grow.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {testimonials.map((testimonial, index) => (
              <div 
                key={testimonial.author}
                className="border border-border p-6 md:p-8 relative"
              >
                <Quote className="w-8 h-8 text-volt mb-4" />
                <p className="text-lg mb-6 leading-relaxed">"{testimonial.quote}"</p>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium">{testimonial.author}</div>
                    <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-medium text-volt">{testimonial.metric}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Client Logos Marquee */}
      <section className="py-12 md:py-16 px-4 md:px-8 border-y border-border overflow-hidden">
        <div className="flex animate-scroll-left-fast">
          {[...Array(2)].map((_, setIndex) => (
            <div key={setIndex} className="flex shrink-0">
              {['TechStart', 'Elevate', 'Nova Labs', 'GreenPath', 'Quantum', 'Meridian', 'Apex', 'Zenith'].map((client, index) => (
                <div 
                  key={`${setIndex}-${index}`}
                  className="shrink-0 px-8 md:px-12 flex items-center"
                >
                  <span className="text-xl md:text-2xl font-medium text-muted-foreground/50 whitespace-nowrap">{client}</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 lg:py-32 px-4 md:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-medium mb-6">
            Ready to grow?
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
            Let's talk about your goals and build a strategy that delivers real results.
          </p>
          <Link to="/contact">
            <Button size="lg" className="h-12 md:h-14 px-8 md:px-10 text-base md:text-lg rounded-none bg-volt text-foreground hover:bg-foreground hover:text-background transition-all duration-300">
              Get in Touch
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 md:py-12 px-4 md:px-8 border-t border-border">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-sm text-muted-foreground">
            © 2024 FLUX Digital Agency. All rights reserved.
          </div>
          <div className="flex gap-6">
            <Link to="/services" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Services</Link>
            <Link to="/about" className="text-sm text-muted-foreground hover:text-foreground transition-colors">About</Link>
            <Link to="/contact" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Contact</Link>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
