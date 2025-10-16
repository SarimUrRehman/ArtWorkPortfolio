import React from 'react';
import { portfolioData } from '../data/mock';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Twitter } from 'lucide-react';

const Contact = () => {
  const { personalInfo } = portfolioData;

  const handleTwitterClick = () => {
    window.open(`https://twitter.com/${personalInfo.twitter.replace('@', '')}`, '_blank');
  };

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">Let's Connect</h2>
          <p className="text-lg text-muted-foreground">
            Interested in working together? Reach out on Twitter!
          </p>
        </div>

        {/* Contact Card */}
        <Card className="p-8 sm:p-12 text-center space-y-6">
          <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
            <Twitter className="h-8 w-8 text-white" />
          </div>
          
          <div className="space-y-2">
            <h3 className="text-2xl font-semibold">Follow me on Twitter</h3>
            <p className="text-muted-foreground">
              Send me a message and let's discuss your next project
            </p>
          </div>

          <Button
            onClick={handleTwitterClick}
            size="lg"
            className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-medium px-8"
          >
            <Twitter className="h-5 w-5 mr-2" />
            Connect on Twitter
          </Button>

          <p className="text-sm text-muted-foreground pt-4">
            {personalInfo.twitter}
          </p>
        </Card>
      </div>
    </section>
  );
};

export default Contact;
