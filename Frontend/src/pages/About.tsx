import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Layout from "@/components/Layout";
import { Target, Eye, Award, Users, ArrowRight, Zap } from "lucide-react";

const team = [
  { name: "David Chen", role: "CEO & Founder", desc: "15+ years in logistics and freight management.", color: "from-blue-500 to-blue-600" },
  { name: "Maria Santos", role: "Head of Operations", desc: "Expert in route optimization and fleet management.", color: "from-violet-500 to-purple-600" },
  { name: "Robert Williams", role: "Lead Dispatcher", desc: "10+ years of dispatching experience across 48 states.", color: "from-emerald-500 to-green-600" },
  { name: "Jessica Park", role: "Client Relations", desc: "Dedicated to ensuring driver satisfaction and success.", color: "from-amber-500 to-orange-600" },
];

const stats = [
  { icon: Award, title: "10+ Years", desc: "Industry experience", color: "from-blue-500 to-blue-600" },
  { icon: Users, title: "500+", desc: "Active drivers", color: "from-violet-500 to-purple-600" },
  { icon: Target, title: "98%", desc: "Client retention", color: "from-emerald-500 to-green-600" },
  { icon: Eye, title: "24/7", desc: "Availability", color: "from-amber-500 to-orange-600" },
];

const About = () => (
  <Layout>
    {/* Hero */}
    <section className="relative section-padding overflow-hidden bg-navy text-navy-foreground">
      <div className="absolute inset-0 bg-gradient-to-br from-navy via-navy/95 to-primary/30" />
      <div className="absolute top-1/4 right-1/4 w-72 h-72 bg-primary/20 rounded-full blur-[120px]" />
      <div className="absolute bottom-1/4 left-1/3 w-64 h-64 bg-accent/15 rounded-full blur-[100px]" />
      <div className="relative container-custom text-center">
        <span className="inline-block gradient-primary text-primary-foreground text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">Who We Are</span>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-extrabold mt-2 mb-5">
          About <span className="gradient-text">DispatchPro</span>
        </h1>
        <p className="max-w-2xl mx-auto text-navy-foreground/70 text-lg leading-relaxed">
          A dedicated team of logistics professionals committed to helping truckers succeed.
        </p>
      </div>
    </section>

    {/* Story + Stats */}
    <section className="section-padding">
      <div className="container-custom grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <span className="inline-block gradient-primary text-primary-foreground text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">Our Story</span>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-foreground mt-2 mb-6">
            Built by Truckers, for <span className="gradient-text">Truckers</span>
          </h2>
          <p className="text-muted-foreground mb-4 leading-relaxed text-lg">
            Founded in 2015, DispatchPro was born from a simple frustration — owner-operators deserved better dispatch services. Our founder, David Chen, spent years as an owner-operator himself and saw firsthand how poor dispatching cost drivers thousands in lost revenue.
          </p>
          <p className="text-muted-foreground leading-relaxed text-lg">
            Today, we serve over 500 active drivers and have dispatched more than 10,000 loads. Our team combines deep industry knowledge with cutting-edge technology to deliver dispatch services that actually make a difference.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {stats.map((item, i) => (
            <div key={i} className="glass-card hover-lift p-6 text-center">
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center mx-auto mb-3 shadow-lg`}>
                <item.icon className="w-6 h-6 text-white" />
              </div>
              <div className="text-2xl font-heading font-bold gradient-text">{item.title}</div>
              <div className="text-sm text-muted-foreground mt-1">{item.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Mission & Vision */}
    <section className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
      <div className="relative container-custom">
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <div className="glass-card hover-lift p-8">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500/10 to-blue-600/10 flex items-center justify-center mb-5">
              <Target className="w-7 h-7 text-blue-500" />
            </div>
            <h3 className="text-xl font-heading font-bold text-foreground mb-3">Our Mission</h3>
            <p className="text-muted-foreground leading-relaxed">
              To empower owner-operators and fleet owners with reliable, transparent, and efficient dispatch services that maximize earnings and minimize stress.
            </p>
          </div>
          <div className="glass-card hover-lift p-8">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-violet-500/10 to-purple-600/10 flex items-center justify-center mb-5">
              <Eye className="w-7 h-7 text-violet-500" />
            </div>
            <h3 className="text-xl font-heading font-bold text-foreground mb-3">Our Vision</h3>
            <p className="text-muted-foreground leading-relaxed">
              To become the most trusted dispatch partner in the trucking industry, known for integrity, innovation, and unwavering commitment to driver success.
            </p>
          </div>
        </div>
      </div>
    </section>

    {/* Team */}
    <section className="section-padding">
      <div className="container-custom">
        <div className="text-center mb-16">
          <span className="inline-block gradient-primary text-primary-foreground text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">Our Team</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-foreground">
            Meet the <span className="gradient-text">Experts</span>
          </h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map((member, i) => (
            <div key={i} className="glass-card hover-lift p-7 text-center">
              <div className={`w-20 h-20 rounded-full bg-gradient-to-br ${member.color} flex items-center justify-center mx-auto mb-5 shadow-lg`}>
                <span className="text-xl font-bold text-white">{member.name.split(' ').map(n => n[0]).join('')}</span>
              </div>
              <h3 className="font-heading font-bold text-foreground text-lg">{member.name}</h3>
              <div className="text-sm gradient-text font-semibold mb-2">{member.role}</div>
              <p className="text-sm text-muted-foreground">{member.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* CTA */}
    <section className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 gradient-primary" />
      <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-white/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-accent/20 rounded-full blur-[100px]" />
      <div className="relative container-custom text-center">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-primary-foreground mb-5">Join the DispatchPro Family</h2>
        <p className="text-primary-foreground/70 max-w-xl mx-auto mb-10 text-lg">
          Ready to take your trucking business to the next level?
        </p>
        <Link to="/contact">
          <Button size="lg" variant="secondary" className="text-base px-8 h-14 rounded-xl shadow-xl hover:shadow-2xl transition-shadow">
            <Zap className="mr-2 w-5 h-5" /> Get Started <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
        </Link>
      </div>
    </section>
  </Layout>
);

export default About;
