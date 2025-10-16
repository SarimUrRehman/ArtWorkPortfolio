import React from 'react';
import { Moon, Sun, Menu, X } from 'lucide-react';
import { Button } from './ui/button';

const Header = ({ darkMode, toggleDarkMode }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-background/80 border-b border-border">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="text-xl font-bold tracking-tight">
            <span className="bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">Portfolio</span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <button onClick={() => scrollToSection('gallery')} className="text-sm font-medium hover:text-purple-500 transition-colors">
              Gallery
            </button>
            <button onClick={() => scrollToSection('about')} className="text-sm font-medium hover:text-purple-500 transition-colors">
              About
            </button>
            <button onClick={() => scrollToSection('services')} className="text-sm font-medium hover:text-purple-500 transition-colors">
              Services
            </button>
            <button onClick={() => scrollToSection('contact')} className="text-sm font-medium hover:text-purple-500 transition-colors">
              Contact
            </button>
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleDarkMode}
              className="ml-4"
            >
              {darkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center space-x-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleDarkMode}
            >
              {darkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 space-y-3">
            <button onClick={() => scrollToSection('gallery')} className="block w-full text-left py-2 text-sm font-medium hover:text-purple-500 transition-colors">
              Gallery
            </button>
            <button onClick={() => scrollToSection('about')} className="block w-full text-left py-2 text-sm font-medium hover:text-purple-500 transition-colors">
              About
            </button>
            <button onClick={() => scrollToSection('services')} className="block w-full text-left py-2 text-sm font-medium hover:text-purple-500 transition-colors">
              Services
            </button>
            <button onClick={() => scrollToSection('contact')} className="block w-full text-left py-2 text-sm font-medium hover:text-purple-500 transition-colors">
              Contact
            </button>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;
