import React from 'react';
import { portfolioData } from '../data/mock';
import { Card } from './ui/card';
import { Badge } from './ui/badge';

const About = () => {
  const { personalInfo, skills } = portfolioData;

  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Image/Visual */}
          <div className="relative">
            <Card className="p-8 bg-gradient-to-br from-purple-500/10 to-pink-500/10">
              <div className="aspect-square rounded-lg overflow-hidden bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                <span className="text-9xl font-bold text-white/20">
                  {personalInfo.name.charAt(0)}
                </span>
              </div>
            </Card>
          </div>

          {/* Right Column - Content */}
          <div className="space-y-6">
            <div>
              <h2 className="text-4xl sm:text-5xl font-bold mb-4">About Me</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                {personalInfo.bio}
              </p>
            </div>

            {/* Skills */}
            <div className="pt-6">
              <h3 className="text-xl font-semibold mb-4">Skills & Tools</h3>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill, index) => (
                  <Badge key={index} variant="secondary" className="px-3 py-1">
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Location & Email */}
            <div className="pt-4 space-y-2 text-muted-foreground">
              <p className="flex items-center space-x-2">
                <span className="font-medium">Location:</span>
                <span>{personalInfo.location}</span>
              </p>
              <p className="flex items-center space-x-2">
                <span className="font-medium">Email:</span>
                <span>{personalInfo.email}</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
