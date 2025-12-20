import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Bot, Paintbrush, Trophy, Zap, ArrowRight, Sparkles, Users, Shield } from "lucide-react";

export default function Index() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-border/50 glass">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl gradient-primary glow-primary">
              <Bot className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold text-foreground">BotForge</span>
          </Link>
          <nav className="hidden md:flex items-center gap-6">
            <Link to="/templates" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Templates
            </Link>
            <Link to="/leaderboards/demo" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Leaderboards
            </Link>
            <Link to="/dashboard" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Dashboard
            </Link>
          </nav>
          <div className="flex items-center gap-3">
            <Button variant="ghost" asChild>
              <Link to="/dashboard">Log In</Link>
            </Button>
            <Button variant="discord" asChild>
              <Link to="/dashboard">
                Get Started
                <ArrowRight className="h-4 w-4 ml-1" />
              </Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="pt-32 pb-20 relative overflow-hidden">
        {/* Background glow effects */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-pulse-glow" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-pulse-glow" style={{ animationDelay: '1s' }} />
        
        <div className="container mx-auto px-4 relative">
          <div className="max-w-4xl mx-auto text-center">
            <Badge variant="glass" className="mb-6 animate-fade-in">
              <Sparkles className="h-3 w-3 mr-1" />
              Now with AI-powered card generation
            </Badge>
            
            <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-slide-up">
              <span className="text-foreground">Build Beautiful</span>
              <br />
              <span className="text-gradient">Discord Experiences</span>
            </h1>
            
            <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto animate-slide-up" style={{ animationDelay: '0.1s' }}>
              Create stunning rank cards, welcome banners, and leaderboards for your Discord server. 
              No design skills required.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up" style={{ animationDelay: '0.2s' }}>
              <Button variant="discord" size="xl" asChild>
                <Link to="/dashboard">
                  <Paintbrush className="h-5 w-5 mr-2" />
                  Start Creating
                </Link>
              </Button>
              <Button variant="outline" size="xl" asChild>
                <Link to="/templates">
                  Browse Templates
                </Link>
              </Button>
            </div>

            {/* Demo Preview */}
            <div className="mt-16 relative animate-slide-up" style={{ animationDelay: '0.3s' }}>
              <div className="absolute inset-0 gradient-primary opacity-20 blur-3xl rounded-3xl" />
              <div className="relative rounded-2xl border border-border overflow-hidden shadow-2xl">
                <div className="h-96 bg-gradient-to-br from-[#1a1b1e] via-[#2d2f34] to-[#1a1b1e] flex items-center justify-center">
                  <div className="w-full max-w-2xl mx-4 h-64 rounded-xl bg-gradient-to-r from-primary/20 via-accent/20 to-primary/20 border border-border/50 flex items-center p-6 gap-6">
                    <div className="w-32 h-32 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center shrink-0">
                      <span className="text-5xl">🎮</span>
                    </div>
                    <div className="flex-1 space-y-4">
                      <div className="space-y-1">
                        <h3 className="text-2xl font-bold text-foreground">CyberNinja</h3>
                        <p className="text-muted-foreground">Level 42 • Rank #3</p>
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-muted-foreground">XP Progress</span>
                          <span className="text-foreground">8,420 / 10,000</span>
                        </div>
                        <div className="h-3 bg-secondary rounded-full overflow-hidden">
                          <div className="h-full w-[84%] gradient-primary rounded-full" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 border-t border-border">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Everything You Need
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Powerful tools to customize your Discord server's leveling system
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Paintbrush,
                title: "Visual Card Editor",
                description: "Drag-and-drop editor with layers, effects, and real-time preview. Create unique rank and welcome cards.",
                color: "text-discord-blurple",
              },
              {
                icon: Trophy,
                title: "Public Leaderboards",
                description: "Share your server's top members with beautiful, embeddable leaderboard pages.",
                color: "text-discord-yellow",
              },
              {
                icon: Zap,
                title: "Dynamic Variables",
                description: "Use placeholders like ${username}, ${level}, ${xp} that update automatically.",
                color: "text-discord-green",
              },
              {
                icon: Users,
                title: "Template Library",
                description: "Browse hundreds of community templates or create your own to share.",
                color: "text-discord-fuchsia",
              },
              {
                icon: Shield,
                title: "Admin Controls",
                description: "Manage roles, permissions, and security settings from a powerful admin panel.",
                color: "text-discord-red",
              },
              {
                icon: Bot,
                title: "Bot Integration",
                description: "Seamlessly connects with your Discord bot for real-time XP tracking.",
                color: "text-foreground",
              },
            ].map((feature) => (
              <div
                key={feature.title}
                className="group p-6 rounded-2xl border border-border bg-card hover:border-primary/30 transition-all duration-300"
              >
                <div className={`w-12 h-12 rounded-xl bg-secondary flex items-center justify-center mb-4 ${feature.color} group-hover:scale-110 transition-transform`}>
                  <feature.icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 border-t border-border">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Ready to Transform Your Server?
            </h2>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
              Join thousands of Discord communities using BotForge to create engaging experiences.
            </p>
            <Button variant="discord" size="xl" asChild>
              <Link to="/dashboard">
                Get Started Free
                <ArrowRight className="h-5 w-5 ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-border">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Bot className="h-5 w-5 text-primary" />
              <span className="font-semibold text-foreground">BotForge</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Built with ❤️ for Discord communities
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
