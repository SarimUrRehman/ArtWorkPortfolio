import React from 'react';
import { ArrowDown } from 'lucide-react';
import { portfolioData } from '../data/mock';

const Hero = () => {
  const { personalInfo } = portfolioData;

  const scrollToGallery = () => {
    const element = document.getElementById('gallery');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden pt-16">
      {/* Background Pattern */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-1/4 -left-48 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 -right-48 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="space-y-8">
          <div className="space-y-4">
            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight">
              {personalInfo.name}
            </h1>
            <p className="text-xl sm:text-2xl md:text-3xl text-muted-foreground font-light">
              {personalInfo.title}
            </p>
          </div>
          
          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto">
            {personalInfo.tagline}
          </p>

          <button
            onClick={scrollToGallery}
            className="inline-flex items-center space-x-2 text-sm font-medium hover:text-purple-500 transition-colors group mt-12"
          >
            <span>Explore My Work</span>
            <ArrowDown className="h-4 w-4 group-hover:translate-y-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
