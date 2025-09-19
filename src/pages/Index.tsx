import { useState } from "react";
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import ChatInterface from "@/components/ChatInterface";
import Resources from "@/components/Resources";

const Index = () => {
  const [currentSection, setCurrentSection] = useState<'hero' | 'chat' | 'resources'>('hero');

  const renderCurrentSection = () => {
    switch (currentSection) {
      case 'hero':
        return <Hero />;
      case 'chat':
        return <ChatInterface />;
      case 'resources':
        return <Resources />;
      default:
        return <Hero />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation onSectionChange={setCurrentSection} currentSection={currentSection} />
      <main className="pt-16">
        {renderCurrentSection()}
      </main>
    </div>
  );
};

export default Index;
