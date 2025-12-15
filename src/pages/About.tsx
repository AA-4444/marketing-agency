import React from 'react';
import { Link } from 'react-router-dom';
import { Navbar } from '@/components/Navbar';
import { SEOHead } from '@/components/SEOHead';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

const values = [
  {
    title: 'Results First',
    description: 'We measure success by your success. Every strategy, every campaign, every decision is driven by measurable outcomes.',
  },
  {
    title: 'Radical Transparency',
    description: "No smoke and mirrors. You'll always know exactly what we're doing, why we're doing it, and how it's performing.",
  },
  {
    title: 'Relentless Innovation',
    description: 'Digital evolves fast. We stay ahead of trends, test new approaches, and bring cutting-edge solutions to your business.',
  },
  {
    title: 'True Partnership',
    description: "We're not a vendor, we're an extension of your team. Your goals become our goals, your wins become our wins.",
  },
];

const team = [
  { name: 'Sarah Chen', role: 'Founder & CEO', initial: 'SC' },
  { name: 'Marcus Rodriguez', role: 'Head of Strategy', initial: 'MR' },
  { name: 'Emma Thompson', role: 'Creative Director', initial: 'ET' },
  { name: 'David Kim', role: 'Head of Performance', initial: 'DK' },
  { name: 'Olivia Martinez', role: 'Head of Content', initial: 'OM' },
  { name: 'James Wilson', role: 'Tech Lead', initial: 'JW' },
];

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <SEOHead 
        title="About Us | FLUX Digital Agency"
        description="Learn about FLUX Digital Agency — our story, values, and the team behind successful marketing campaigns for brands worldwide."
        keywords="digital marketing agency, about us, marketing team, agency values"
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
                We're
              </span>
              <span className="bg-volt text-foreground border border-foreground px-4 md:px-6 py-2 md:py-4 rounded-[20px] md:rounded-[40px] animate-fade-in" style={{ animationDelay: '0.3s', animationFillMode: 'both' }}>
                FLUX
              </span>
            </div>
          </h1>
          
          <p className="text-lg md:text-xl lg:text-2xl text-muted-foreground max-w-3xl animate-fade-in" style={{ animationDelay: '0.4s', animationFillMode: 'both' }}>
            A full-service digital agency obsessed with helping ambitious brands grow. Founded in 2009, we've spent 15+ years perfecting the art and science of digital marketing.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16 md:py-24 px-4 md:px-8 border-y border-border">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          <div className="animate-fade-in" style={{ animationDelay: '0.5s', animationFillMode: 'both' }}>
            <h2 className="text-3xl md:text-4xl font-medium mb-6">Our Story</h2>
            <div className="space-y-4 text-muted-foreground">
              <p>
                FLUX started with a simple idea: marketing should be measurable, transparent, and actually work. Too many agencies hide behind vanity metrics and vague promises. We wanted to be different.
              </p>
              <p>
                What began as a two-person operation has grown into a 40+ person team serving clients across the globe. But our core philosophy remains the same: deliver real results, not just reports.
              </p>
              <p>
                Today, we work with everyone from ambitious startups to Fortune 500 brands, helping them cut through the noise and connect with the audiences that matter most.
              </p>
            </div>
          </div>
          <div className="animate-fade-in" style={{ animationDelay: '0.6s', animationFillMode: 'both' }}>
            <div className="border border-foreground p-8 md:p-12 h-full flex flex-col justify-center">
              <div className="text-5xl md:text-6xl lg:text-7xl font-medium mb-4">15+</div>
              <div className="text-lg text-muted-foreground mb-8">Years in the game</div>
              <div className="text-5xl md:text-6xl lg:text-7xl font-medium mb-4">40+</div>
              <div className="text-lg text-muted-foreground mb-8">Expert team members</div>
              <div className="text-5xl md:text-6xl lg:text-7xl font-medium mb-4">12</div>
              <div className="text-lg text-muted-foreground">Countries served</div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 md:py-24 lg:py-32 px-4 md:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-medium mb-12 md:mb-16">What We Stand For</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            {values.map((value, index) => (
              <div 
                key={value.title}
                className="animate-fade-in"
                style={{ animationDelay: `${0.7 + index * 0.1}s`, animationFillMode: 'both' }}
              >
                <div className="flex items-start gap-4">
                  <span className="text-volt text-xl font-medium">0{index + 1}</span>
                  <div>
                    <h3 className="text-xl md:text-2xl font-medium mb-3">{value.title}</h3>
                    <p className="text-muted-foreground">{value.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 md:py-24 px-4 md:px-8 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-medium mb-12 md:mb-16">The Team</h2>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 md:gap-8">
            {team.map((member, index) => (
              <div 
                key={member.name}
                className="text-center animate-fade-in"
                style={{ animationDelay: `${1.1 + index * 0.1}s`, animationFillMode: 'both' }}
              >
                <div className="w-20 h-20 md:w-24 md:h-24 mx-auto mb-4 bg-foreground text-background flex items-center justify-center text-xl md:text-2xl font-medium">
                  {member.initial}
                </div>
                <h3 className="font-medium text-sm md:text-base">{member.name}</h3>
                <p className="text-xs md:text-sm text-muted-foreground">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 lg:py-32 px-4 md:px-8 bg-foreground text-background">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-medium mb-6">
            Want to work with us?
          </h2>
          <p className="text-lg md:text-xl text-background/70 mb-10 max-w-2xl mx-auto">
            We're always looking for talented people and exciting projects. Let's connect.
          </p>
          <Link to="/contact">
            <Button size="lg" className="h-12 md:h-14 px-8 md:px-10 text-base md:text-lg rounded-none bg-volt text-foreground hover:bg-background hover:text-foreground transition-all duration-300">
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

export default About;
