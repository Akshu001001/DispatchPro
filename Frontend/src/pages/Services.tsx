import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Layout from "@/components/Layout";
import { Truck, Route, FileText, Headphones, HandshakeIcon, ArrowRight, CheckCircle, Zap } from "lucide-react";

const services = [
  {
    icon: Truck,
    title: "Load Booking & Negotiation",
    desc: "Our experienced dispatchers find the highest-paying loads and negotiate the best rates with brokers and shippers.",
    features: ["Access to premium load boards", "Rate negotiation on every load", "Deadhead reduction strategies", "Lane-specific expertise"],
    gradient: "from-blue-500 to-blue-600",
    iconColor: "text-blue-500",
    bgGradient: "from-blue-500/10 to-blue-600/10",
  },
  {
    icon: Route,
    title: "Route Planning & Optimization",
    desc: "We plan efficient routes that minimize fuel costs, reduce empty miles, and maximize your time on the road.",
    features: ["Fuel-efficient routing", "Weather & traffic monitoring", "Multi-stop optimization", "Toll road cost analysis"],
    gradient: "from-violet-500 to-purple-600",
    iconColor: "text-violet-500",
    bgGradient: "from-violet-500/10 to-purple-600/10",
  },
  {
    icon: FileText,
    title: "Paperwork & Documentation",
    desc: "We handle all the administrative burden so you can focus on driving — from BOLs to invoicing and compliance.",
    features: ["Bill of Lading management", "Invoice processing", "Compliance documentation", "Record keeping & filing"],
    gradient: "from-emerald-500 to-green-600",
    iconColor: "text-emerald-500",
    bgGradient: "from-emerald-500/10 to-green-600/10",
  },
  {
    icon: HandshakeIcon,
    title: "Broker Communication",
    desc: "Our team manages all broker relationships and communications, ensuring smooth operations and timely payments.",
    features: ["Professional broker relations", "Payment follow-ups", "Dispute resolution", "New broker partnerships"],
    gradient: "from-amber-500 to-orange-600",
    iconColor: "text-amber-500",
    bgGradient: "from-amber-500/10 to-orange-600/10",
  },
  {
    icon: Headphones,
    title: "24/7 Dispatch Support",
    desc: "Our support team is available around the clock to assist with any issues that arise on the road.",
    features: ["Round-the-clock availability", "Emergency assistance", "Real-time problem solving", "Multilingual support"],
    gradient: "from-rose-500 to-pink-600",
    iconColor: "text-rose-500",
    bgGradient: "from-rose-500/10 to-pink-600/10",
  },
];

const Services = () => (
  <Layout>
    {/* Hero */}
    <section className="relative section-padding overflow-hidden bg-navy text-navy-foreground">
      <div className="absolute inset-0 bg-gradient-to-br from-navy via-navy/95 to-primary/30" />
      <div className="absolute top-1/4 right-1/4 w-72 h-72 bg-primary/20 rounded-full blur-[120px]" />
      <div className="absolute bottom-1/4 left-1/3 w-64 h-64 bg-accent/15 rounded-full blur-[100px]" />
      <div className="relative container-custom text-center">
        <span className="inline-block gradient-primary text-primary-foreground text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">What We Offer</span>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-extrabold mt-2 mb-5">
          Our <span className="gradient-text">Services</span>
        </h1>
        <p className="max-w-2xl mx-auto text-navy-foreground/70 text-lg leading-relaxed">
          Comprehensive dispatch solutions designed to help you earn more, stress less, and grow your trucking business.
        </p>
      </div>
    </section>

    {/* Services */}
    <section className="section-padding">
      <div className="container-custom flex flex-col gap-20">
        {services.map((service, i) => (
          <div key={i} className={`grid lg:grid-cols-2 gap-12 items-center ${i % 2 === 1 ? "" : ""}`}>
            <div className={i % 2 === 1 ? "lg:order-2" : ""}>
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${service.bgGradient} flex items-center justify-center mb-5`}>
                <service.icon className={`w-7 h-7 ${service.iconColor}`} />
              </div>
              <h2 className="text-2xl sm:text-3xl font-heading font-bold text-foreground mb-4">{service.title}</h2>
              <p className="text-muted-foreground mb-6 leading-relaxed text-lg">{service.desc}</p>
              <div className="grid sm:grid-cols-2 gap-3">
                {service.features.map((f, j) => (
                  <div key={j} className="flex items-center gap-3 group">
                    <div className="w-6 h-6 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                      <CheckCircle className="w-3.5 h-3.5 text-primary" />
                    </div>
                    <span className="text-sm text-foreground">{f}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className={i % 2 === 1 ? "lg:order-1" : ""}>
              <div className="relative">
                <div className="glass-card p-12 flex items-center justify-center min-h-[280px]">
                  <div className={`w-28 h-28 rounded-3xl bg-gradient-to-br ${service.gradient} flex items-center justify-center shadow-2xl`}>
                    <service.icon className="w-14 h-14 text-white" />
                  </div>
                </div>
                <div className={`absolute -z-10 -bottom-3 -right-3 w-full h-full rounded-2xl bg-gradient-to-br ${service.bgGradient} opacity-50`} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>

    {/* CTA */}
    <section className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 gradient-primary" />
      <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-white/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-accent/20 rounded-full blur-[100px]" />
      <div className="relative container-custom text-center">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-primary-foreground mb-5">Ready to Get Started?</h2>
        <p className="text-primary-foreground/70 max-w-xl mx-auto mb-10 text-lg">
          Contact us today and let our team help you maximize your earnings.
        </p>
        <Link to="/contact">
          <Button size="lg" variant="secondary" className="text-base px-8 h-14 rounded-xl shadow-xl hover:shadow-2xl transition-shadow">
            <Zap className="mr-2 w-5 h-5" /> Contact Us <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
        </Link>
      </div>
    </section>
  </Layout>
);

export default Services;
