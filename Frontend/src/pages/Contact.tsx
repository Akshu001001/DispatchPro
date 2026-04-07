import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import Layout from "@/components/Layout";
import { Phone, Mail, MapPin, Clock, Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const contactInfo = [
  { icon: Phone, label: "Phone", value: "+1 (800) 123-4567", href: "tel:+18001234567", color: "from-blue-500 to-blue-600" },
  { icon: Mail, label: "Email", value: "info@dispatchpro.com", href: "mailto:info@dispatchpro.com", color: "from-violet-500 to-purple-600" },
  { icon: MapPin, label: "Address", value: "123 Logistics Way, Suite 100, Chicago, IL 60601", color: "from-emerald-500 to-green-600" },
  { icon: Clock, label: "Business Hours", value: "Mon–Fri: 8AM–8PM CST\nSat–Sun: 10AM–4PM CST", color: "from-amber-500 to-orange-600" },
];

const Contact = () => {
  const { toast } = useToast();
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({ title: "Message Sent!", description: "We'll get back to you within 24 hours." });
    setForm({ name: "", email: "", phone: "", message: "" });
  };

  return (
    <Layout>
      {/* Hero */}
      <section className="relative section-padding overflow-hidden bg-navy text-navy-foreground">
        <div className="absolute inset-0 bg-gradient-to-br from-navy via-navy/95 to-primary/30" />
        <div className="absolute top-1/4 right-1/4 w-72 h-72 bg-primary/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 left-1/3 w-64 h-64 bg-accent/15 rounded-full blur-[100px]" />
        <div className="relative container-custom text-center">
          <span className="inline-block gradient-primary text-primary-foreground text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">Get In Touch</span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-extrabold mt-2 mb-5">
            Contact <span className="gradient-text">Us</span>
          </h1>
          <p className="max-w-2xl mx-auto text-navy-foreground/70 text-lg leading-relaxed">
            Ready to get started? Reach out and our team will respond within 24 hours.
          </p>
        </div>
      </section>

      {/* Form + Info */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid lg:grid-cols-5 gap-10">
            <div className="lg:col-span-3">
              <div className="glass-card p-7 sm:p-9">
                <h2 className="text-2xl font-heading font-bold text-foreground mb-6">Send Us a Message</h2>
                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-foreground mb-1.5 block">Full Name</label>
                      <Input
                        required
                        placeholder="John Doe"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="h-12 rounded-xl border-border/50 bg-background/50 focus:border-primary/50"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-foreground mb-1.5 block">Email Address</label>
                      <Input
                        required
                        type="email"
                        placeholder="john@example.com"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="h-12 rounded-xl border-border/50 bg-background/50 focus:border-primary/50"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-foreground mb-1.5 block">Phone Number</label>
                    <Input
                      placeholder="+1 (555) 000-0000"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="h-12 rounded-xl border-border/50 bg-background/50 focus:border-primary/50"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-foreground mb-1.5 block">Message</label>
                    <Textarea
                      required
                      rows={5}
                      placeholder="Tell us about your trucking business and how we can help..."
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="rounded-xl border-border/50 bg-background/50 focus:border-primary/50"
                    />
                  </div>
                  <Button type="submit" size="lg" className="w-full sm:w-auto h-12 rounded-xl gradient-primary border-0 shadow-lg glow-primary hover:opacity-90 transition-opacity">
                    Send Message <Send className="ml-2 w-4 h-4" />
                  </Button>
                </form>
              </div>
            </div>

            <div className="lg:col-span-2 flex flex-col gap-4">
              {contactInfo.map((item, i) => (
                <div key={i} className="glass-card hover-lift p-5 flex items-start gap-4">
                  <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center shrink-0 shadow-lg`}>
                    <item.icon className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-muted-foreground">{item.label}</div>
                    {item.href ? (
                      <a href={item.href} className="text-foreground font-medium hover:text-primary transition-colors">
                        {item.value}
                      </a>
                    ) : (
                      <div className="text-foreground font-medium whitespace-pre-line">{item.value}</div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="h-[400px] w-full relative">
        <div className="absolute inset-x-0 top-0 h-8 bg-gradient-to-b from-background to-transparent z-10" />
        <iframe
          title="DispatchPro Office Location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2970.123456789!2d-87.6298!3d41.8781!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDHCsDUyJzQxLjIiTiA4N8KwMzcnNDcuMyJX!5e0!3m2!1sen!2sus!4v1"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </section>
    </Layout>
  );
};

export default Contact;
