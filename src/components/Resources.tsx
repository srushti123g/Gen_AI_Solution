import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BookOpen, Phone, Users, Brain, Heart, Shield } from "lucide-react";

const Resources = () => {
  const resourceCategories = [
    {
      icon: Brain,
      title: "Understanding Mental Health",
      description: "Learn about anxiety, depression, stress, and other mental health topics",
      resources: [
        "What is anxiety and how to cope?",
        "Recognizing signs of depression",
        "Managing academic stress effectively",
        "Understanding panic attacks"
      ],
      color: "therapy-mint"
    },
    {
      icon: Heart,
      title: "Self-Care & Wellness",
      description: "Practical tools and techniques for daily mental wellness",
      resources: [
        "5-minute breathing exercises",
        "Healthy sleep habits for students",
        "Building self-compassion",
        "Mindfulness for beginners"
      ],
      color: "therapy-sky"
    },
    {
      icon: Users,
      title: "Relationships & Social Support",
      description: "Navigate family, friends, and social pressures",
      resources: [
        "Talking to parents about mental health",
        "Setting healthy boundaries",
        "Dealing with peer pressure",
        "Building supportive friendships"
      ],
      color: "therapy-lavender"
    },
    {
      icon: Shield,
      title: "Crisis Support",
      description: "Immediate help and professional resources",
      resources: [
        "When to seek professional help",
        "Emergency helpline numbers",
        "Finding affordable therapy",
        "Campus counseling services"
      ],
      color: "therapy-peach"
    }
  ];

  const helplines = [
    { name: "Suicide Prevention Helpline", number: "91-9152987821", available: "24/7" },
    { name: "KIRAN Mental Health Helpline", number: "1800-599-0019", available: "24/7" },
    { name: "Vandrevala Foundation", number: "9999666555", available: "24/7" },
    { name: "COOJ Mental Health Foundation", number: "83760-83760", available: "9 AM - 6 PM" }
  ];

  return (
    <section className="py-16 px-4 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Mental Wellness Resources
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Explore curated resources, learn coping strategies, and find professional support 
            tailored for Indian youth.
          </p>
        </div>

        {/* Resource Categories */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {resourceCategories.map((category, index) => (
            <Card key={index} className="p-6 bg-card/80 backdrop-blur-sm shadow-card border border-border/20 hover:shadow-gentle transition-gentle">
              <div className={`w-14 h-14 bg-${category.color} rounded-2xl flex items-center justify-center mb-4`}>
                <category.icon className="w-7 h-7 text-primary" />
              </div>
              
              <h3 className="text-xl font-semibold text-foreground mb-2">
                {category.title}
              </h3>
              
              <p className="text-muted-foreground mb-4">
                {category.description}
              </p>
              
              <ul className="space-y-2 mb-6">
                {category.resources.map((resource, resourceIndex) => (
                  <li key={resourceIndex} className="flex items-center gap-2 text-sm text-foreground">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                    {resource}
                  </li>
                ))}
              </ul>
              
              <Button variant="calm" className="w-full">
                <BookOpen className="w-4 h-4 mr-2" />
                Explore Resources
              </Button>
            </Card>
          ))}
        </div>

        {/* Emergency Helplines */}
        <Card className="p-8 bg-gradient-support border border-border/20 shadow-gentle">
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-3 mb-4">
              <Phone className="w-6 h-6 text-primary" />
              <h3 className="text-2xl font-bold text-foreground">Emergency Helplines</h3>
            </div>
            <p className="text-muted-foreground">
              If you're in crisis or need immediate support, these helplines are here for you.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {helplines.map((helpline, index) => (
              <div key={index} className="bg-card/60 backdrop-blur-sm p-4 rounded-xl border border-border/20">
                <h4 className="font-semibold text-foreground mb-1">{helpline.name}</h4>
                <p className="text-lg font-mono text-primary mb-1">{helpline.number}</p>
                <p className="text-sm text-muted-foreground">Available: {helpline.available}</p>
              </div>
            ))}
          </div>
          
          <div className="mt-6 p-4 bg-therapy-peach/50 rounded-xl border border-destructive/20">
            <p className="text-sm text-foreground text-center">
              <strong>Remember:</strong> You are not alone. Seeking help is a sign of strength, not weakness. 
              Your life matters, and there are people who care about you.
            </p>
          </div>
        </Card>
      </div>
    </section>
  );
};

export default Resources;