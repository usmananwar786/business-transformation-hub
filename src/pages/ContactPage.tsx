import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionHeading from "@/components/SectionHeading";
import { Mail, Phone, MessageSquare, MapPin, Send, CheckCircle2, Loader2, Clock } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const contactInfo = [
  { icon: Mail, label: "EMAIL", value: "chammar9012@gmail.com", href: "mailto:chammar9012@gmail.com" },
  { icon: Phone, label: "PHONE", value: "+92 303 6110659", href: "tel:+923036110659" },
  { icon: MessageSquare, label: "WHATSAPP", value: "Chat on WhatsApp", href: "https://wa.me/923036110659" },
  { icon: MapPin, label: "LOCATION", value: "Lahore, Pakistan" },
  { icon: Clock, label: "TIMING", value: "9:00 AM - 6:00 PM" },
];

const ContactPage = () => {
  const { toast } = useToast();
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sending, setSending] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);

    // Simulate processing
    await new Promise((r) => setTimeout(r, 1200));

    // Trigger mailto silently in background
    const mailtoLink = `mailto:chammar9012@gmail.com?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    )}`;
    window.location.href = mailtoLink;

    setSending(false);
    setSuccess(true);
    toast({
      title: "✅ Form Submitted Successfully!",
      description: "Thank you! Your message has been sent. I'll respond within 24 hours.",
    });
    setForm({ name: "", email: "", subject: "", message: "" });

    setTimeout(() => setSuccess(false), 4000);
  };

  return (
    <div className="min-h-screen pt-28 pb-20 px-6">
      <div className="container mx-auto">
        <SectionHeading
          tag="Get in Touch"
          title="Contact Me"
          subtitle="Let's discuss your requirements and take your business to the next level."
        />

        <div className="grid lg:grid-cols-5 gap-8 max-w-6xl mx-auto">
          {/* Info Section */}
          <div className="lg:col-span-2 space-y-4">
            {contactInfo.map((c, i) => (
              <motion.div
                key={c.label}
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: i * 0.12, duration: 0.5, type: "spring", stiffness: 100 }}
                whileHover={{ x: 8, scale: 1.02, transition: { duration: 0.2 } }}
                whileTap={{ scale: 0.98 }}
                className="glass-card rounded-xl p-5 flex items-center gap-4 cursor-pointer"
              >
                <div className="w-11 h-11 rounded-lg border border-primary/30 bg-primary/5 flex items-center justify-center flex-shrink-0">
                  <c.icon size={20} className="text-primary" />
                </div>
                <div>
                  <span className="text-primary text-xs font-semibold tracking-wider">{c.label}</span>
                  {c.href ? (
                    <a href={c.href} target="_blank" rel="noopener noreferrer" className="block text-foreground text-sm font-medium hover:text-primary transition-colors">
                      {c.value}
                    </a>
                  ) : (
                    <p className="text-foreground text-sm font-medium">{c.value}</p>
                  )}
                </div>
              </motion.div>
            ))}

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass-card rounded-xl p-5"
            >
              <p className="text-muted-foreground text-sm mb-3">Also available on:</p>
              <div className="flex gap-3">
                <a 
                  href="https://www.linkedin.com/in/ammar-saleem-2178a9384" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="px-6 py-2 rounded-full text-sm font-medium border border-primary/30 text-primary hover:bg-primary/10 transition-colors"
                >
                  LinkedIn
                </a>
              </div>
            </motion.div>
          </div>

          {/* Form Section */}
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.97 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.6, type: "spring", stiffness: 80 }}
            className="lg:col-span-3 glass-card rounded-xl p-6 sm:p-8 relative overflow-hidden"
          >
            <motion.div
              className="absolute -top-20 -right-20 w-40 h-40 rounded-full bg-primary/20 blur-3xl"
              animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.6, 0.3] }}
              transition={{ duration: 4, repeat: Infinity }}
            />

            <h3 className="text-2xl font-display font-bold text-foreground mb-2 relative">Send Me a Message</h3>
            <p className="text-muted-foreground text-sm mb-8 relative">Fill out the form below and I'll respond within 24 hours.</p>

            <AnimatePresence mode="wait">
              {success ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.8, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ type: "spring", stiffness: 120 }}
                  className="text-center py-12 relative"
                >
                  <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: "spring", stiffness: 150, delay: 0.1 }}
                    className="w-20 h-20 mx-auto mb-4 rounded-full bg-primary/10 border-2 border-primary flex items-center justify-center"
                  >
                    <CheckCircle2 size={44} className="text-primary" />
                  </motion.div>
                  <motion.h4 className="text-xl font-display font-bold text-foreground mb-2">Form Submitted Successfully! 🎉</motion.h4>
                  <motion.p className="text-muted-foreground text-sm">Thank you for reaching out. I'll get back to you within 24 hours.</motion.p>
                </motion.div>
              ) : (
                <motion.form key="form" onSubmit={handleSubmit} className="space-y-5 relative">
                  <div className="grid sm:grid-cols-2 gap-5">
                    {[
                      { label: "Your Name *", key: "name", type: "text", placeholder: "John Doe" },
                      { label: "Your Email *", key: "email", type: "email", placeholder: "john@company.com" },
                    ].map((f, i) => (
                      <motion.div key={f.key} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                        <label className="text-foreground text-sm font-medium mb-2 block">{f.label}</label>
                        <motion.input
                          whileFocus={{ scale: 1.01 }}
                          required
                          type={f.type}
                          value={form[f.key as keyof typeof form]}
                          onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
                          placeholder={f.placeholder}
                          className="w-full bg-secondary/50 border border-border rounded-lg px-4 py-3 text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
                        />
                      </motion.div>
                    ))}
                  </div>
                  <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
                    <label className="text-foreground text-sm font-medium mb-2 block">Subject *</label>
                    <motion.input
                      whileFocus={{ scale: 1.01 }}
                      required
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      placeholder="ERP Implementation for my business"
                      className="w-full bg-secondary/50 border border-border rounded-lg px-4 py-3 text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
                    />
                  </motion.div>
                  <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 }}>
                    <label className="text-foreground text-sm font-medium mb-2 block">Message *</label>
                    <motion.textarea
                      whileFocus={{ scale: 1.01 }}
                      required
                      rows={5}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Describe your requirements..."
                      className="w-full bg-secondary/50 border border-border rounded-lg px-4 py-3 text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all resize-none"
                    />
                  </motion.div>
                  <motion.button
                    type="submit"
                    disabled={sending}
                    whileHover={{ scale: 1.02, boxShadow: "0 10px 30px -10px hsl(var(--primary) / 0.5)" }}
                    whileTap={{ scale: 0.97 }}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 }}
                    className="w-full gold-gradient py-4 rounded-lg font-semibold text-primary-foreground flex items-center justify-center gap-2 disabled:opacity-60 relative overflow-hidden"
                  >
                    {sending ? (
                      <>
                        <Loader2 size={18} className="animate-spin" /> Sending...
                      </>
                    ) : (
                      <>
                        <Send size={18} /> Send Message
                      </>
                    )}
                  </motion.button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;