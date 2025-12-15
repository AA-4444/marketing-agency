import React from 'react';
import { Link } from 'react-router-dom';
import { Navbar } from '@/components/Navbar';
import { SEOHead } from '@/components/SEOHead';
import { Button } from '@/components/ui/button';
import { ArrowRight, Target, TrendingUp, Users, Palette, BarChart3, Zap, Search, Mail, Video } from 'lucide-react';

const services = [
  {
    icon: Search,
    title: 'SEO & Search Marketing',
    description: 'Dominate search rankings with data-driven strategies.',
    details: [
      'Technical SEO audits & optimization',
      'Keyword research & content strategy',
      'Link building & digital PR',
      'Local SEO & Google Business optimization',
    ],
  },
  {
    icon: TrendingUp,
    title: 'Performance Marketing',
    description: 'ROI-focused campaigns that drive measurable results.',
    details: [
      'Google Ads & Microsoft Ads',
      'Meta Ads (Facebook & Instagram)',
      'Programmatic & display advertising',
      'Conversion rate optimization',
    ],
  },
  {
    icon: Users,
    title: 'Social Media Marketing',
    description: 'Build communities and create content that converts.',
    details: [
      'Social media strategy & management',
      'Content creation & curation',
      'Influencer partnerships',
      'Community management',
    ],
  },
  {
    icon: Palette,
    title: 'Creative & Branding',
    description: 'Distinctive identities that make brands unforgettable.',
    details: [
      'Brand strategy & positioning',
      'Visual identity & logo design',
      'Campaign creative development',
      'Brand guidelines & assets',
    ],
  },
  {
    icon: Zap,
    title: 'Web Development',
    description: 'High-converting websites built for performance.',
    details: [
      'Custom website design & development',
      'Landing page optimization',
      'E-commerce solutions',
      'Website maintenance & support',
    ],
  },
  {
    icon: Mail,
    title: 'Email Marketing',
    description: 'Nurture leads and drive sales with smart automation.',
    details: [
      'Email strategy & campaign design',
      'Marketing automation workflows',
      'List management & segmentation',
      'A/B testing & optimization',
    ],
  },
  {
    icon: Video,
    title: 'Video & Content',
    description: 'Compelling content that tells your brand story.',
    details: [
      'Video production & editing',
      'Motion graphics & animation',
      'Blog & article writing',
      'Podcast production',
    ],
  },
  {
    icon: BarChart3,
    title: 'Analytics & Insights',
    description: 'Turn data into actionable business intelligence.',
    details: [
      'Analytics setup & tracking',
      'Custom dashboards & reporting',
      'Data analysis & insights',
      'Attribution modeling',
    ],
  },
];

const Services = () => {
  return (
    <div className="min-h-screen bg-background">
      <SEOHead 
        title="Our Services | FLUX Digital Agency"
        description="Full-service digital marketing: SEO, paid media, social media, creative, web development, and more. Explore how we can grow your business."
        keywords="digital marketing services, SEO services, paid media, social media marketing, branding, web development"
      />
      
      <div className="animate-fade-in" style={{ animationDelay: '0.1s', animationFillMode: 'both' }}>
        <Navbar />
      </div>

      {/* Hero Section */}
      <section className="pt-32 md:pt-40 lg:pt-48 pb-16 md:pb-24 px-4 md:px-8">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-medium leading-[0.95] tracking-tight mb-6 md:mb-8">
            <div className="flex flex-wrap items-center gap-2 md:gap-3">
              <span className="border border-foreground px-4 md:px-6 py-2 md:py-4 animate-fade-in" style={{ animationDelay: '0.2s', animationFillMode: 'both' }}>
                Our
              </span>
              <span className="bg-volt text-foreground border border-foreground px-4 md:px-6 py-2 md:py-4 rounded-[20px] md:rounded-[40px] animate-fade-in" style={{ animationDelay: '0.3s', animationFillMode: 'both' }}>
                services
              </span>
            </div>
          </h1>
          
          <p className="text-lg md:text-xl lg:text-2xl text-muted-foreground max-w-2xl animate-fade-in" style={{ animationDelay: '0.4s', animationFillMode: 'both' }}>
            Comprehensive digital solutions tailored to your business goals. From strategy to execution, we've got you covered.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-8 md:py-16 px-4 md:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {services.map((service, index) => (
              <div 
                key={service.title}
                className="group border border-border p-6 md:p-8 hover:border-foreground transition-all duration-300 animate-fade-in"
                style={{ animationDelay: `${0.5 + index * 0.1}s`, animationFillMode: 'both' }}
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className="p-3 border border-foreground group-hover:bg-volt group-hover:border-volt transition-all duration-300">
                    <service.icon className="w-6 h-6 group-hover:text-foreground transition-colors" />
                  </div>
                  <div>
                    <h3 className="text-xl md:text-2xl font-medium mb-2">
                      {service.title}
                    </h3>
                    <p className="text-muted-foreground">
                      {service.description}
                    </p>
                  </div>
                </div>
                <ul className="ml-[60px] space-y-2">
                  {service.details.map((detail) => (
                    <li key={detail} className="text-sm text-muted-foreground flex items-center gap-2">
                      <span className="w-1 h-1 bg-volt rounded-full"></span>
                      {detail}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 lg:py-32 px-4 md:px-8 bg-foreground text-background mt-16">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-medium mb-6">
            Need a custom solution?
          </h2>
          <p className="text-lg md:text-xl text-background/70 mb-10 max-w-2xl mx-auto">
            Every business is unique. Let's discuss your specific needs and create a tailored strategy.
          </p>
          <Link to="/contact">
            <Button size="lg" className="h-12 md:h-14 px-8 md:px-10 text-base md:text-lg rounded-none bg-volt text-foreground hover:bg-background hover:text-foreground transition-all duration-300">
              Let's Talk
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

export default Services;
