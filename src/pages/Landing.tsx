import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Brain, Shield, BarChart3, Users, ArrowRight, CheckCircle2, Target, Eye } from "lucide-react";
import logo from "@/assets/logo.png";

const features = [
  { icon: Users, title: "Team Management", desc: "Easily manage employees and monitor assessment progress across departments", color: "bg-emerald" },
  { icon: BarChart3, title: "HR Analytics", desc: "Gain deep insights into talent potential with real-time dashboards and 9-Box Grid", color: "bg-violet" },
  { icon: Brain, title: "Skill Gap Analysis", desc: "Identify critical skill gaps and behavioral trends within your organization", color: "bg-sky" },
  { icon: Shield, title: "Secure Data", desc: "Enterprise-grade security ensuring all employee assessment data is isolated and protected", color: "bg-emerald" },
];

const stats = [
  { value: "100%", label: "Data Isolation" },
  { value: "10", label: "Assessment Dimensions" },
  { value: "Real-time", label: "Reporting" },
  { value: "99.9%", label: "System Availability" },
];

export default function Landing() {
  return (
    <div className="min-h-screen bg-background">
      {/* Nav */}
      <nav className="border-b border-border/50 bg-card/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto flex items-center justify-between h-16 px-4">
          <div className="flex items-center gap-2">
            <div className="relative w-32 h-20">
              <div className="w-32 h-32 flex items-center justify-center overflow-hidden absolute -top-6 left-0 filter drop-shadow-xl z-20">
                <img src={logo} alt="Perfy" className="w-full h-full object-contain" />
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/login">
              <Button variant="ghost" size="sm">Manager Login</Button>
            </Link>
            <Link to="/login">
              <Button size="sm" className="bg-emerald hover:bg-emerald/90 text-white border-0 shadow-md">
                Register Organization
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="container mx-auto px-4 pt-20 pb-16 text-center">
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6 animate-fade-in" style={{ animationDelay: "0.1s" }}>
          Empower Your Team's
          <br />
          <span className="text-gradient">True Potential</span>
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-10 animate-fade-in" style={{ animationDelay: "0.2s" }}>
          Comprehensive psychometric assessments to identify and develop your company's top talent.
          Drive organizational growth with data-driven behavioral insights.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in" style={{ animationDelay: "0.3s" }}>
          <Link to="/login">
            <Button size="lg" className="bg-emerald hover:bg-emerald/90 text-white border-0 px-8 shadow-lg transition-all">
              Get Started for Your Team <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Stats */}
      <section className="container mx-auto px-4 pb-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((s, i) => (
            <div key={i} className="text-center p-6 rounded-xl bg-card border border-border animate-fade-in" style={{ animationDelay: `${0.1 * i}s` }}>
              <div className="text-3xl font-extrabold text-gradient mb-1">{s.value}</div>
              <div className="text-sm text-muted-foreground">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          <div className="relative h-full p-8 md:p-12 rounded-2xl bg-card border border-border hover:border-primary/30 transition-all duration-500 animate-fade-in shadow-sm overflow-hidden group">
            <div className="absolute inset-0 z-0 opacity-0 group-hover:opacity-40 transition-opacity duration-700">
              <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=1500" alt="Mission" className="w-full h-full object-cover scale-110 group-hover:scale-100 transition-transform duration-1000" />
            </div>
            <div className="relative z-10">
              <div className="w-16 h-16 rounded-2xl bg-sky/10 flex items-center justify-center mb-8">
                <Target className="w-8 h-8 text-sky" />
              </div>
              <h2 className="text-3xl font-bold mb-6 text-gradient">Our Mission</h2>
              <div className="space-y-6 text-muted-foreground leading-relaxed">
                <p>
                  Our mission is to empower organizations to achieve their goals through intelligent, performance-driven software solutions that transform the way businesses operate. We are committed to enabling at least 300 companies by 2027 to reach their full potential by improving efficiency, enhancing productivity, and driving measurable growth. Through data-driven insights, automation, and user-friendly technology, we aim to simplify complex processes and provide clear visibility into performance at every level of an organization.
                </p>
                <p>
                  We believe that every business, regardless of its size or industry, deserves access to powerful tools that support better decision-making and sustainable success. Our software is designed to identify opportunities, eliminate inefficiencies, and create a culture of accountability and continuous improvement. By focusing on real results and long-term value, we strive to become a trusted partner in our clients’ growth journey, helping them move from effort to meaningful impact.
                </p>
              </div>
            </div>
          </div>

          <div className="relative h-full p-8 md:p-12 rounded-2xl bg-card border border-border hover:border-primary/30 transition-all duration-500 animate-fade-in shadow-sm overflow-hidden group" style={{ animationDelay: "0.2s" }}>
            <div className="absolute inset-0 z-0 opacity-0 group-hover:opacity-40 transition-opacity duration-700">
              <img src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1500" alt="Vision" className="w-full h-full object-cover scale-110 group-hover:scale-100 transition-transform duration-1000" />
            </div>
            <div className="relative z-10">
              <div className="w-16 h-16 rounded-2xl bg-violet/10 flex items-center justify-center mb-8">
                <Eye className="w-8 h-8 text-violet" />
              </div>
              <h2 className="text-3xl font-bold mb-6 text-gradient">Our Vision</h2>
              <div className="space-y-6 text-muted-foreground leading-relaxed">
                <p>
                  Our vision is to create a future where every company can confidently achieve its goals and turn its ambitions into reality. We aspire to build a world where businesses no longer struggle with inefficiency, lack of clarity, or underperformance, but instead operate with precision, purpose, and confidence.
                </p>
                <p>
                  We envision becoming a leading force in performance optimization, delivering innovative and adaptive solutions that evolve with the changing needs of organizations worldwide. By continuously improving our technology and expanding our reach, we aim to support companies in unlocking their full potential and achieving consistent success.
                </p>
                <p>
                  Ultimately, our vision is to redefine how businesses measure and achieve success, ensuring that every organization has the tools, insights, and support needed to grow, excel, and thrive without limitations.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center mb-12">Everything You Need</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, i) => (
            <div key={i} className="p-6 rounded-xl bg-card border border-border hover:shadow-glow transition-all duration-300 group animate-fade-in" style={{ animationDelay: `${0.1 * i}s` }}>
              <h3 className="font-semibold mb-2">{f.title}</h3>
              <p className="text-sm text-muted-foreground">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Assessment Sections */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center mb-4">10 Assessment Dimensions</h2>
        <p className="text-muted-foreground text-center mb-12 max-w-xl mx-auto">
          Comprehensive behavioral profiling across all critical workplace competencies
        </p>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3 max-w-4xl mx-auto">
          {["Personality", "Emotional Intelligence", "Cognitive Ability", "Situational Judgment", "Motivation", "Culture Fit", "Behavioral Risk", "Leadership", "Communication", "Learning Agility"].map((s, i) => (
            <div key={i} className="p-4 rounded-lg bg-card border border-border text-center hover:border-primary/50 transition-colors animate-fade-in" style={{ animationDelay: `${0.05 * i}s` }}>
              <CheckCircle2 className="w-5 h-5 text-emerald mx-auto mb-2" />
              <span className="text-xs font-medium">{s}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="container mx-auto px-4 py-16">
        <div className="relative rounded-2xl overflow-hidden group">
          <div className="absolute inset-0 z-0">
            <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=1500" alt="CTA Background" className="w-full h-full object-cover opacity-50" />
            <div className="absolute inset-0 bg-emerald opacity-70" />
          </div>
          <div className="relative z-10 p-12 text-center">
            <h2 className="text-3xl font-bold text-primary-foreground mb-4">Ready to Optimize Your Talent?</h2>
            <p className="text-primary-foreground/80 mb-8 max-w-lg mx-auto">
              Join forward-thinking companies using Perfy to build high-performing teams.
            </p>
            <Link to="/login">
              <Button size="lg" variant="secondary" className="px-8 shadow-xl hover:scale-105 transition-transform">
                 Access Manager Dashboard <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          © 2026 Perfy. Business Edition | Enterprise Psychometric Assessment Platform
        </div>
      </footer>
    </div>
  );
}