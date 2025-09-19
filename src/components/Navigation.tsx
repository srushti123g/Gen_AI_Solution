import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Heart, Menu, X, MessageCircle, BookOpen, Phone } from "lucide-react";

interface NavigationProps {
  onSectionChange: (section: 'hero' | 'chat' | 'resources') => void;
  currentSection: string;
}

const Navigation = ({ onSectionChange, currentSection }: NavigationProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { id: 'hero', label: 'Home', icon: Heart },
    { id: 'chat', label: 'Chat Support', icon: MessageCircle },
    { id: 'resources', label: 'Resources', icon: BookOpen },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border/20 shadow-card">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-hero rounded-xl flex items-center justify-center">
              <Heart className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold text-foreground">MindSpace</span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            {navItems.map((item) => (
              <Button
                key={item.id}
                variant={currentSection === item.id ? "therapy" : "ghost"}
                onClick={() => onSectionChange(item.id as any)}
                className="flex items-center gap-2"
              >
                <item.icon className="w-4 h-4" />
                {item.label}
              </Button>
            ))}
          </div>

          {/* Emergency Button - Desktop */}
          <div className="hidden md:block">
            <Button variant="destructive" size="sm">
              <Phone className="w-4 h-4 mr-2" />
              Crisis Support
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-border/20">
            <div className="space-y-2">
              {navItems.map((item) => (
                <Button
                  key={item.id}
                  variant={currentSection === item.id ? "therapy" : "ghost"}
                  onClick={() => {
                    onSectionChange(item.id as any);
                    setIsMenuOpen(false);
                  }}
                  className="w-full justify-start gap-3"
                >
                  <item.icon className="w-4 h-4" />
                  {item.label}
                </Button>
              ))}
              <Button variant="destructive" className="w-full justify-start gap-3 mt-4">
                <Phone className="w-4 h-4" />
                Crisis Support
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;