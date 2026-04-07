import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Layout from "@/components/Layout";
import heroImage from "@/assets/hero-trucks.jpg";
import {
  Truck, Route, FileText, Headphones, HandshakeIcon, MapPin,
  Star, ArrowRight, CheckCircle, Users, Clock, DollarSign, Zap, Shield, TrendingUp
} from "lucide-react";

const stats = [
  { icon: Users, value: "500+", label: "Active Drivers", color: "from-blue-500 to-blue-600" },
  { icon: Truck, value: "10K+", label: "Loads Dispatched", color: "from-violet-500 to-purple-600" },
  { icon: DollarSign, value: "$2M+", label: "Revenue Generated", color: "from-emerald-500 to-green-600" },
  { icon: Clock, value: "24/7", label: "Support Available", color: "from-amber-500 to-orange-600" },
];

const services = [
  { icon: Truck, title: "Load Booking", desc: "We find and book the highest-paying loads to maximize your revenue.", gradient: "from-blue-500/10 to-blue-600/10", iconColor: "text-blue-500" },
  { icon: Route, title: "Route Planning", desc: "Optimized routes that save fuel, time, and reduce deadhead miles.", gradient: "from-violet-500/10 to-purple-600/10", iconColor: "text-violet-500" },
  { icon: FileText, title: "Paperwork", desc: "We handle all documentation, invoicing, and compliance paperwork.", gradient: "from-emerald-500/10 to-green-600/10", iconColor: "text-emerald-500" },
  { icon: HandshakeIcon, title: "Broker Communication", desc: "Professional broker negotiations to secure the best rates.", gradient: "from-amber-500/10 to-orange-600/10", iconColor: "text-amber-500" },
  { icon: Headphones, title: "24/7 Support", desc: "Round-the-clock dispatch support whenever you need us.", gradient: "from-rose-500/10 to-pink-600/10", iconColor: "text-rose-500" },
  { icon: MapPin, title: "Fleet Management", desc: "Comprehensive fleet tracking and management solutions.", gradient: "from-cyan-500/10 to-teal-600/10", iconColor: "text-cyan-500" },
];

const reasons = [
  { icon: Shield, text: "Experienced dispatch team with 10+ years in logistics" },
  { icon: DollarSign, text: "Transparent pricing with no hidden fees" },
  { icon: Users, text: "Dedicated dispatcher assigned to each driver" },
  { icon: Zap, text: "Advanced technology for load matching" },
  { icon: TrendingUp, text: "Proven track record of increasing driver earnings" },
  { icon: CheckCircle, text: "Compliance and safety-first approach" },
];

const testimonials = [
  { name: "James Rodriguez", role: "Owner Operator", text: "DispatchPro increased my revenue by 30% in the first month. Their team is exceptional.", rating: 5 },
  { name: "Sarah Mitchell", role: "Fleet Owner", text: "Best dispatch service I've used. Professional, reliable, and always available.", rating: 5 },
  { name: "Mike Thompson", role: "Owner Operator", text: "They handle everything so I can focus on driving. Couldn't be happier.", rating: 5 },
];

const Index = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="relative min-h-[92vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroImage} alt="Truck fleet on highway" className="w-full h-full object-cover" width={1920} height={1080} />
          <div className="absolute inset-0 bg-gradient-to-br from-navy/90 via-navy/80 to-primary/40" />
        </div>
        {/* Decorative elements */}
        <div className="absolute top-1/4 right-1/4 w-72 h-72 bg-primary/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 left-1/3 w-96 h-96 bg-accent/15 rounded-full blur-[120px]" />

        <div className="relative container-custom section-padding">
          <div className="max-w-6xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-primary/20 text-primary-foreground text-sm font-medium mb-8 animate-fade-in">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Trusted by 500+ Owner Operators
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-heading font-extrabold text-navy-foreground leading-[1.1] mb-6 animate-fade-in" style={{ animationDelay: "0.1s" }}>
              Reliable Dispatch{" "}
              <span className="gradient-text">Services</span>{" "}
              for Owner Operators
            </h1>
            <p className="text-lg sm:text-xl text-navy-foreground/70 max-w-2xl mb-10 leading-relaxed animate-fade-in" style={{ animationDelay: "0.2s" }}>
              Maximize your earnings and reduce operational stress with our professional dispatch solutions. We handle the logistics so you can focus on the road.
            </p>
            <div className="flex flex-wrap gap-4 animate-fade-in" style={{ animationDelay: "0.3s" }}>
              <Link to="/contact">
                <Button size="lg" className="text-base px-8 h-14 rounded-xl gradient-primary border-0 shadow-xl glow-primary hover:opacity-90 transition-opacity">
                  <Zap className="mr-2 w-5 h-5" /> Get Started
                </Button>
              </Link>
              <Link to="/contact">
                <Button 
                  size="lg" variant="outline" className="text-base px-8 h-14 rounded-xl border-white/30 text-white bg-transparent 
                  hover:bg-white/10 hover:text-white backdrop-blur-sm">
                  Book Consultation
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="relative -mt-20 z-10">
        <div className="container-custom px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((stat, i) => (
              <div key={i} className="glass-card hover-lift p-6">
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center shrink-0 shadow-lg`}>
                    <stat.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="text-2xl font-heading font-bold text-foreground">{stat.value}</div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="inline-block gradient-primary text-primary-foreground text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">Our Services</span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-foreground mb-4">
              Comprehensive Dispatch{" "}
              <span className="gradient-text">Solutions</span>
            </h2>
            <p className="text-muted-foreground text-lg">
              From load booking to 24/7 support, we provide everything you need to run a successful trucking business.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, i) => (
              <Card key={i} className="group glass-card border-0 hover-lift overflow-hidden">
                <CardContent className="p-7">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${service.gradient} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
                    <service.icon className={`w-7 h-7 ${service.iconColor}`} />
                  </div>
                  <h3 className="text-lg font-heading font-bold text-foreground mb-2">{service.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{service.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/services">
              <Button variant="outline" size="lg" className="rounded-xl border-border/50 hover:border-primary/30 hover:bg-primary/5 transition-all">
                View All Services <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
        <div className="relative container-custom">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="inline-block gradient-primary text-primary-foreground text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">Why Choose Us</span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-foreground mb-6">
                Your Success Is Our{" "}
                <span className="gradient-text">Priority</span>
              </h2>
              <p className="text-muted-foreground text-lg mb-10">
                We've helped hundreds of owner-operators and fleet owners grow their businesses with reliable, transparent, and professional dispatch services.
              </p>
              <div className="flex flex-col gap-5">
                {reasons.map((reason, i) => (
                  <div key={i} className="flex items-start gap-4 group">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                      <reason.icon className="w-5 h-5 text-primary" />
                    </div>
                    <span className="text-foreground pt-2">{reason.text}</span>
                  </div>
                ))}
              </div>
              <Link to="/about" className="inline-block mt-10">
                <Button size="lg" className="rounded-xl gradient-primary border-0 shadow-lg glow-primary hover:opacity-90 transition-opacity">
                  Learn More About Us <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
            </div>
            <div className="relative">
              <div className="glass-card p-10 lg:p-14">
                <div className="grid grid-cols-2 gap-8">
                  {stats.map((stat, i) => (
                    <div key={i} className="text-center group">
                      <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${stat.color} flex items-center justify-center mx-auto mb-3 shadow-lg group-hover:scale-110 transition-transform`}>
                        <stat.icon className="w-7 h-7 text-white" />
                      </div>
                      <div className="text-3xl font-heading font-bold gradient-text">{stat.value}</div>
                      <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
              {/* Decorative */}
              <div className="absolute -z-10 -top-6 -right-6 w-full h-full rounded-2xl gradient-primary opacity-10" />
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Preview */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="inline-block gradient-primary text-primary-foreground text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">Testimonials</span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-foreground mb-4">
              What Our Clients{" "}
              <span className="gradient-text">Say</span>
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <Card key={i} className="glass-card border-0 hover-lift">
                <CardContent className="p-7">
                  <div className="flex gap-1 mb-5">
                    {Array.from({ length: t.rating }).map((_, j) => (
                      <Star key={j} className="w-5 h-5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-6 leading-relaxed">"{t.text}"</p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full gradient-primary flex items-center justify-center text-primary-foreground font-bold text-sm">
                      {t.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <div className="font-semibold text-foreground">{t.name}</div>
                      <div className="text-sm text-muted-foreground">{t.role}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/testimonials">
              <Button variant="outline" size="lg" className="rounded-xl border-border/50 hover:border-primary/30 hover:bg-primary/5">
                Read More Reviews <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding relative overflow-hidden">
        <div className="absolute inset-0 gradient-primary" />
        <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-white/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-accent/20 rounded-full blur-[100px]" />
        <div className="relative container-custom text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-primary-foreground mb-5">
            Ready to Maximize Your Earnings?
          </h2>
          <p className="text-primary-foreground/70 max-w-2xl mx-auto mb-10 text-lg leading-relaxed">
            Join hundreds of successful drivers who trust DispatchPro for their dispatch needs. Get started today with a free consultation.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/contact">
              <Button size="lg" variant="secondary" className="text-base px-8 h-14 rounded-xl shadow-xl hover:shadow-2xl transition-shadow">
                <Zap className="mr-2 w-5 h-5" /> Get Started Today
              </Button>
            </Link>
            <Link to="/pricing">
              <Button size="lg" variant="secondary" className="text-base px-8 h-14 rounded-xl shadow-xl hover:shadow-2xl transition-shadow">
                <Zap className="mr-2 w-5 h-5" /> View Pricing
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
