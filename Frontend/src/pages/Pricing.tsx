import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Layout from "@/components/Layout";
import { CheckCircle, ArrowRight, Star, Zap } from "lucide-react";

const plans = [
  {
    name: "Basic",
    price: "5%",
    unit: "per load",
    desc: "Perfect for owner-operators just getting started.",
    features: [
      "Load booking & negotiation",
      "Basic route planning",
      "Email support",
      "Weekly reporting",
      "Standard broker access",
    ],
    popular: false,
    gradient: "from-blue-500 to-blue-600",
  },
  {
    name: "Standard",
    price: "7%",
    unit: "per load",
    desc: "Our most popular plan for serious owner-operators.",
    features: [
      "Everything in Basic",
      "Advanced route optimization",
      "24/7 phone & email support",
      "Daily reporting & analytics",
      "Premium broker network",
      "Paperwork & documentation",
      "Dedicated dispatcher",
    ],
    popular: true,
    gradient: "from-violet-500 to-purple-600",
  },
  {
    name: "Premium",
    price: "10%",
    unit: "per load",
    desc: "Complete solution for fleet owners and high-volume operators.",
    features: [
      "Everything in Standard",
      "Fleet management dashboard",
      "Priority load matching",
      "Compliance management",
      "Custom reporting",
      "Multi-truck coordination",
      "Account manager",
      "Invoice factoring assistance",
    ],
    popular: false,
    gradient: "from-emerald-500 to-green-600",
  },
];

const Pricing = () => (
  <Layout>
    {/* Hero */}
    <section className="relative section-padding overflow-hidden bg-navy text-navy-foreground">
      <div className="absolute inset-0 bg-gradient-to-br from-navy via-navy/95 to-primary/30" />
      <div className="absolute top-1/4 right-1/4 w-72 h-72 bg-primary/20 rounded-full blur-[120px]" />
      <div className="absolute bottom-1/4 left-1/3 w-64 h-64 bg-accent/15 rounded-full blur-[100px]" />
      <div className="relative container-custom text-center">
        <span className="inline-block gradient-primary text-primary-foreground text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">Pricing</span>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-extrabold mt-2 mb-5">
          Simple, Transparent <span className="gradient-text">Pricing</span>
        </h1>
        <p className="max-w-2xl mx-auto text-navy-foreground/70 text-lg leading-relaxed">
          No hidden fees. No long-term contracts. Pay only for the value we deliver.
        </p>
      </div>
    </section>

    {/* Plans */}
    <section className="section-padding">
      <div className="container-custom">
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {plans.map((plan, i) => (
            <div
              key={i}
              className={`relative glass-card hover-lift p-7 flex flex-col ${plan.popular ? "ring-2 ring-primary shadow-2xl scale-[1.03]" : ""}`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 gradient-primary text-primary-foreground px-5 py-1.5 text-xs font-bold rounded-full flex items-center gap-1.5 shadow-lg">
                  <Star className="w-3.5 h-3.5" /> Most Popular
                </div>
              )}
              <div className="mb-6">
                <h3 className="text-lg font-heading font-bold text-foreground">{plan.name}</h3>
                <div className="mt-3 flex items-baseline gap-1">
                  <span className="text-5xl font-heading font-extrabold gradient-text">{plan.price}</span>
                  <span className="text-muted-foreground text-sm">{plan.unit}</span>
                </div>
                <p className="text-sm text-muted-foreground mt-3">{plan.desc}</p>
              </div>
              <div className="flex flex-col gap-3 mb-8 flex-1">
                {plan.features.map((f, j) => (
                  <div key={j} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-md bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                      <CheckCircle className="w-3 h-3 text-primary" />
                    </div>
                    <span className="text-sm text-foreground">{f}</span>
                  </div>
                ))}
              </div>
              <Link to="/contact">
                <Button
                  className={`w-full h-12 rounded-xl text-base ${plan.popular ? "gradient-primary border-0 shadow-lg glow-primary hover:opacity-90" : ""}`}
                  variant={plan.popular ? "default" : "outline"}
                >
                  Get Started <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* CTA */}
    <section className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
      <div className="relative container-custom text-center max-w-3xl mx-auto">
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold text-foreground mb-4">
          Have Questions About <span className="gradient-text">Pricing</span>?
        </h2>
        <p className="text-muted-foreground mb-8 text-lg">
          We're happy to discuss custom plans for fleet owners with multiple trucks. Contact us for a personalized quote.
        </p>
        <Link to="/contact">
          <Button size="lg" className="text-base px-8 h-14 rounded-xl gradient-primary border-0 shadow-lg glow-primary hover:opacity-90 transition-opacity">
            <Zap className="mr-2 w-5 h-5" /> Contact Us <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
        </Link>
      </div>
    </section>
  </Layout>
);

export default Pricing;
