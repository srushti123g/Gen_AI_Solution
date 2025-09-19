import { Button } from "@/components/ui/button";
import { MessageCircle, Heart, Shield } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative min-h-screen bg-gradient-hero flex items-center justify-center px-4 overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-therapy-mint rounded-full blur-3xl animate-gentle-float"></div>
        <div className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-therapy-lavender rounded-full blur-3xl animate-gentle-pulse"></div>
      </div>
      
      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <div className="mb-8 flex justify-center">
          <div className="p-4 bg-primary-soft rounded-2xl shadow-gentle">
            <Heart className="w-12 h-12 text-primary" />
          </div>
        </div>
        
        <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6 leading-tight">
          Your Safe Space for
          <span className="block bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Mental Wellness
          </span>
        </h1>
        
        <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
          A confidential, AI-powered companion designed specifically for Indian youth. 
          Break the stigma, find support, and prioritize your mental health in a safe, 
          judgment-free environment.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
          <Button variant="therapy" size="lg" className="text-lg px-8 py-4">
            <MessageCircle className="w-5 h-5 mr-2" />
            Start Confidential Chat
          </Button>
          <Button variant="support" size="lg" className="text-lg px-8 py-4">
            <Shield className="w-5 h-5 mr-2" />
            Explore Resources
          </Button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
          <div className="bg-card/80 backdrop-blur-sm p-6 rounded-2xl shadow-card border border-border/20">
            <div className="w-12 h-12 bg-therapy-mint rounded-xl flex items-center justify-center mb-4 mx-auto">
              <Shield className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-lg font-semibold mb-2">100% Confidential</h3>
            <p className="text-muted-foreground">Your conversations are private and secure. No personal information required.</p>
          </div>
          
          <div className="bg-card/80 backdrop-blur-sm p-6 rounded-2xl shadow-card border border-border/20">
            <div className="w-12 h-12 bg-therapy-sky rounded-xl flex items-center justify-center mb-4 mx-auto">
              <Heart className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Culturally Sensitive</h3>
            <p className="text-muted-foreground">Designed with Indian cultural context and youth experiences in mind.</p>
          </div>
          
          <div className="bg-card/80 backdrop-blur-sm p-6 rounded-2xl shadow-card border border-border/20">
            <div className="w-12 h-12 bg-therapy-lavender rounded-xl flex items-center justify-center mb-4 mx-auto">
              <MessageCircle className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-lg font-semibold mb-2">24/7 Available</h3>
            <p className="text-muted-foreground">Get support whenever you need it, without appointments or waiting.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;