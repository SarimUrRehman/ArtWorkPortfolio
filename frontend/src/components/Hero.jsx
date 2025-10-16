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

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Text Content */}
          <div className="space-y-8 text-center lg:text-left order-2 lg:order-1">
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight">
                {personalInfo.name}
              </h1>
              <p className="text-xl sm:text-2xl md:text-3xl text-muted-foreground font-light">
                {personalInfo.title}
              </p>
            </div>
            
            <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto lg:mx-0">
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

          {/* Right Column - Profile Image with Animation */}
          <div className="flex justify-center items-center order-1 lg:order-2">
            <div className="relative w-80 h-80 sm:w-96 sm:h-96 lg:w-[450px] lg:h-[450px]">
              {/* Animated background circle */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-purple-500/20 to-pink-500/20 animate-pulse"></div>
              
              {/* Rotating border */}
              <div className="absolute inset-0 rounded-full border-4 border-transparent bg-gradient-to-r from-purple-500 via-pink-500 to-purple-500 bg-clip-border animate-spin-slow" style={{ animationDuration: '8s' }}></div>
              
              {/* Profile Image with floating animation */}
              <div className="absolute inset-2 rounded-full overflow-hidden shadow-2xl animate-float">
                <img
                  src="https://customer-assets.emergentagent.com/job_creative-showcase-186/artifacts/njas1w6n_alya.jpg"
                  alt="Profile Character"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
