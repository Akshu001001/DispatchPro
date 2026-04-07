import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Layout from "@/components/Layout";
import { Star, ArrowRight, Quote, Zap } from "lucide-react";

const reviews = [
  { name: "James Rodriguez", role: "Owner Operator — Dry Van", text: "DispatchPro increased my weekly revenue by 30%. Their dispatchers always find the best-paying loads and negotiate rates I never could on my own. Truly a game-changer.", rating: 5 },
  { name: "Sarah Mitchell", role: "Fleet Owner — 12 Trucks", text: "Managing a fleet used to be a nightmare. DispatchPro handles all dispatch and paperwork for my 12 trucks. I can finally focus on growing my business instead of putting out fires.", rating: 5 },
  { name: "Mike Thompson", role: "Owner Operator — Reefer", text: "I was skeptical at first, but after one month with DispatchPro, I knew I made the right choice. No more deadhead miles, no more low-paying loads. These guys know what they're doing.", rating: 5 },
  { name: "Carlos Gutierrez", role: "Owner Operator — Flatbed", text: "The 24/7 support is incredible. I had a breakdown at 2 AM and my dispatcher had a solution within 15 minutes. That kind of service is priceless.", rating: 5 },
  { name: "Lisa Park", role: "Fleet Owner — 5 Trucks", text: "Transparent, reliable, and professional. DispatchPro has been managing my fleet for 2 years and my drivers are happier than ever. Revenue is up 25% year over year.", rating: 5 },
  { name: "Ahmed Hassan", role: "Owner Operator — Dry Van", text: "As a new owner-operator, I was lost. DispatchPro guided me through everything — from setting up my authority to booking my first loads. I couldn't have done it without them.", rating: 5 },
  { name: "Robert Williams", role: "Owner Operator — Reefer", text: "I've used 3 different dispatch services before finding DispatchPro. The difference is night and day. My dedicated dispatcher knows my lanes and preferences perfectly.", rating: 4 },
  { name: "Jennifer Chen", role: "Fleet Owner — 8 Trucks", text: "The reporting and analytics have given me insights I never had before. I can see exactly where every dollar is going and make smarter business decisions.", rating: 5 },
  { name: "David Brown", role: "Owner Operator — Dry Van", text: "Finally a dispatch service that treats drivers with respect. They always communicate clearly and never push loads that don't make sense for my schedule.", rating: 5 },
];

const colors = [
  "from-blue-500 to-blue-600",
  "from-violet-500 to-purple-600",
  "from-emerald-500 to-green-600",
  "from-amber-500 to-orange-600",
  "from-rose-500 to-pink-600",
  "from-cyan-500 to-teal-600",
  "from-blue-500 to-blue-600",
  "from-violet-500 to-purple-600",
  "from-emerald-500 to-green-600",
];

const Testimonials = () => (
  <Layout>
    {/* Hero */}
    <section className="relative section-padding overflow-hidden bg-navy text-navy-foreground">
      <div className="absolute inset-0 bg-gradient-to-br from-navy via-navy/95 to-primary/30" />
      <div className="absolute top-1/4 right-1/4 w-72 h-72 bg-primary/20 rounded-full blur-[120px]" />
      <div className="absolute bottom-1/4 left-1/3 w-64 h-64 bg-accent/15 rounded-full blur-[100px]" />
      <div className="relative container-custom text-center">
        <span className="inline-block gradient-primary text-primary-foreground text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">Testimonials</span>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-extrabold mt-2 mb-5">
          Driver Success <span className="gradient-text">Stories</span>
        </h1>
        <p className="max-w-2xl mx-auto text-navy-foreground/70 text-lg leading-relaxed">
          Don't take our word for it — hear from the drivers and fleet owners who trust DispatchPro.
        </p>
      </div>
    </section>

    {/* Reviews */}
    <section className="section-padding">
      <div className="container-custom">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review, i) => (
            <div key={i} className="glass-card hover-lift p-7">
              <Quote className="w-8 h-8 text-primary/20 mb-4" />
              <div className="flex gap-1 mb-4">
                {Array.from({ length: 5 }).map((_, j) => (
                  <Star key={j} className={`w-4 h-4 ${j < review.rating ? "fill-amber-400 text-amber-400" : "text-border"}`} />
                ))}
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed mb-6">"{review.text}"</p>
              <div className="border-t border-border/50 pt-5 flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${colors[i]} flex items-center justify-center shadow-lg`}>
                  <span className="text-xs font-bold text-white">{review.name.split(' ').map(n => n[0]).join('')}</span>
                </div>
                <div>
                  <div className="font-semibold text-foreground text-sm">{review.name}</div>
                  <div className="text-xs text-muted-foreground">{review.role}</div>
                </div>
              </div>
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
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-primary-foreground mb-5">Join Our Growing Community</h2>
        <p className="text-primary-foreground/70 max-w-xl mx-auto mb-10 text-lg">
          Become one of the hundreds of drivers who trust DispatchPro to grow their business.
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

export default Testimonials;
