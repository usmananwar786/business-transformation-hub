import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { ArrowRight, Rocket, CheckCircle, User, Briefcase, Target, Database, Monitor, Users, BarChart3, Settings, FileSpreadsheet, Headphones, Search, Mail, Phone, MessageSquare, MapPin, Send, TrendingUp, Zap, Cpu, Award, Clock, Globe, Calendar, ShieldCheck } from "lucide-react";
import ParticleBackground from "@/components/ParticleBackground";
import SectionHeading from "@/components/SectionHeading";
import { useToast } from "@/hooks/use-toast";
import profileImg from "@/assets/ammar-profile.jpeg";

const heroWords = [
  { text: "Automation", icon: Cpu },
  { text: "Growth", icon: TrendingUp },
  { text: "Efficiency", icon: Zap },
];

const stats = [
  { end: 50, suffix: "+", label: "ERP Projects" },
  { end: 100, suffix: "+", label: "Happy Clients" },
  { end: 5, suffix: "+", label: "Years Experience" },
  { end: 99, suffix: "%", label: "Client Satisfaction" },
];

const Counter = ({ end, suffix, label, delay }: { end: number; suffix: string; label: string; delay: number }) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = end / 60;
    const t = setInterval(() => {
      start += step;
      if (start >= end) { setCount(end); clearInterval(t); }
      else setCount(Math.floor(start));
    }, 25);
    return () => clearInterval(t);
  }, [inView, end]);
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay, duration: 0.6 }}
      whileHover={{ y: -4 }} className="glass-card rounded-2xl p-6 text-center group cursor-default">
      <div className="w-10 h-10 mx-auto mb-3 rounded-full gold-gradient flex items-center justify-center group-hover:scale-110 transition-transform">
        <Award size={18} className="text-primary-foreground" />
      </div>
      <div className="text-3xl md:text-4xl font-display font-bold text-primary">{count}{suffix}</div>
      <p className="text-muted-foreground text-xs mt-1.5">{label}</p>
    </motion.div>
  );
};

const aboutCards = [
  { icon: User, title: "Who I Am", desc: "Ammar Saleem — an ERP Implementation Specialist with hands-on experience in Administration, Sales, and full ERP deployment." },
  { icon: Briefcase, title: "What I Do", desc: "I help businesses transform manual operations into fully automated ERP systems that improve efficiency, control, and profitability." },
  { icon: Target, title: "My Mission", desc: "I don't just implement software — I optimize your entire business workflow for lasting results." },
];

const highlights = [
  "Complete ERP Setup & Configuration",
  "Opening Balances & Data Migration",
  "Inventory & Stock Audit Alignment",
  "Accounts & Financial Structuring",
  "Client Training & Ongoing Support",
];

const services = [
  { icon: Database, title: "Accounts & Finance", desc: "Complete financial module setup, chart of accounts, opening balances, and real-time reporting." },
  { icon: Monitor, title: "Inventory Management", desc: "Stock tracking, warehouse management, audit alignment, and automated reorder systems." },
  { icon: Users, title: "HR & Payroll", desc: "Employee management, payroll configuration, attendance tracking, and compliance setup." },
  { icon: BarChart3, title: "Sales & Purchase", desc: "End-to-end sales and purchase workflow automation with integrated invoicing." },
  { icon: Settings, title: "ERP Configuration", desc: "Full system setup, module customization, user roles, and permission management." },
  { icon: FileSpreadsheet, title: "Data Migration", desc: "Seamless data transfer from legacy systems with validation and integrity checks." },
  { icon: Headphones, title: "Training & Support", desc: "Comprehensive client training sessions with ongoing technical support." },
  { icon: Search, title: "Business Analysis", desc: "Process analysis, requirement gathering, and workflow optimization consulting." },
];

const projects = [
  { title: "Manufacturing ERP", category: "Production & Inventory", desc: "Full ERP deployment for a textile manufacturing unit — inventory, production, and financial modules." },
  { title: "Retail Chain Setup", category: "Sales & POS", desc: "Multi-branch POS integration with centralized inventory and real-time sales dashboards." },
  { title: "Healthcare Clinic", category: "HR & Accounts", desc: "Payroll, HR, and accounting modules for a multi-location healthcare provider." },
  { title: "Distribution Company", category: "Supply Chain", desc: "Purchase, sales, and warehouse management for a FMCG distribution network." },
  { title: "Construction Firm", category: "Project Costing", desc: "Project-based costing, material tracking, and financial reporting modules." },
  { title: "E-commerce Integration", category: "Sales & Inventory", desc: "ERP integration with e-commerce platforms for automated order and stock management." },
];

interface Skill { name: string; level: number }
const coreSkills: Skill[] = [
  { name: "ERP Implementation & Deployment", level: 95 },
  { name: "Accounting & Financial Modules", level: 90 },
  { name: "Inventory & Stock Management", level: 92 },
  { name: "Sales & Purchase Workflows", level: 88 },
  { name: "Payroll & HR Configuration", level: 85 },
  { name: "Data Migration & Setup", level: 90 },
  { name: "Client Training & Support", level: 93 },
  { name: "Business Process Analysis", level: 87 },
];
const techSkills: Skill[] = [
  { name: "ERP Systems (Custom / Cloud)", level: 95 },
  { name: "Excel & Reporting", level: 90 },
  { name: "Database Handling", level: 78 },
  { name: "System Configuration", level: 88 },
];
const softSkills = ["Client Communication", "Problem Solving", "Requirement Gathering", "Project Coordination"];

const contactInfo = [
  { icon: Mail, label: "EMAIL", value: "chammar9012@gmail.com", href: "mailto:chammar9012@gmail.com" },
  { icon: Phone, label: "PHONE", value: "+92 303 6110659", href: "tel:+923036110659" },
  { icon: MessageSquare, label: "WHATSAPP", value: "Chat on WhatsApp", href: "https://wa.me/923036110659" },
  { icon: MapPin, label: "LOCATION", value: "Karachi, Pakistan" },
  { icon: Clock, label: "WORKING HOURS", value: "Mon – Sat · 9 AM – 9 PM (PKT)" },
  { icon: Globe, label: "LANGUAGES", value: "English · Urdu" },
  { icon: ShieldCheck, label: "RESPONSE TIME", value: "Within 24 Hours · Guaranteed" },
];

const SkillBar = ({ skill, delay }: { skill: Skill; delay: number }) => (
  <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay, duration: 0.5 }} className="mb-4">
    <div className="flex justify-between mb-1.5">
      <span className="text-foreground text-xs font-medium">{skill.name}</span>
      <span className="text-primary text-xs font-bold">{skill.level}%</span>
    </div>
    <div className="h-1.5 rounded-full bg-secondary overflow-hidden">
      <motion.div initial={{ width: 0 }} whileInView={{ width: `${skill.level}%` }} viewport={{ once: true }} transition={{ delay: delay + 0.2, duration: 1, ease: "easeOut" }} className="h-full rounded-full gold-gradient" />
    </div>
  </motion.div>
);

const Index = () => {
  const { toast } = useToast();
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    const mailtoLink = `mailto:chammar9012@gmail.com?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`)}`;
    window.open(mailtoLink, "_blank");
    toast({ title: "Message Ready!", description: "Your email client has been opened with the message." });
    setForm({ name: "", email: "", subject: "", message: "" });
    setSending(false);
  };

  const sectionVariants = {
    hidden: { opacity: 0, y: 60 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" as const } },
  };

  return (
    <div className="relative overflow-hidden">
      <ParticleBackground />

      {/* HERO */}
      <section id="home" className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 pt-20">
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8 }}>
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/5 mb-6">
            <Rocket size={14} className="text-primary" />
            <span className="text-primary text-xs font-semibold tracking-wide uppercase">ERP Implementation Specialist</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-6xl font-display font-bold leading-tight max-w-4xl">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="block"
            >
              Transform Your Business
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="inline-flex flex-wrap justify-center items-center gap-x-2 gap-y-1 mt-3"
            >
              {heroWords.map((w, i) => (
                <motion.span
                  key={w.text}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + i * 0.2, duration: 0.5 }}
                  className="inline-flex items-center gap-1.5 text-primary"
                >
                  <w.icon size={22} className="text-primary" />
                  {w.text}
                  {i === 0 && <span className="text-foreground ml-1">With</span>}
                  {i > 0 && i < heroWords.length - 1 && <span className="text-foreground">,</span>}
                </motion.span>
              ))}
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.6 }}
            className="text-muted-foreground mt-6 max-w-2xl mx-auto text-sm md:text-base"
          >
            From messy records to a fully controlled ERP system — I make your business structured, automated and scalable.
          </motion.p>

          <div className="flex flex-wrap gap-3 justify-center mt-8">
            <a href="#contact" className="gold-gradient px-6 py-3 rounded-full font-semibold text-primary-foreground text-sm flex items-center gap-2 hover:scale-105 transition-transform">
              Get Started <ArrowRight size={16} />
            </a>
            <a href="#services" className="px-6 py-3 rounded-full border border-border font-semibold text-foreground text-sm hover:border-primary/50 transition-colors">
              View Services
            </a>
          </div>
        </motion.div>
      </section>

      {/* ABOUT */}
      <motion.section id="about" variants={sectionVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} className="py-12 px-6">
        <div className="container mx-auto">
          <SectionHeading tag="About Me" title="Your ERP Partner" subtitle="With hands-on experience in Administration, Sales, and ERP Implementation, I deliver complete business solutions." />

          <div className="flex flex-col items-center mb-10">
            <motion.div
              initial={{ opacity: 0, scale: 0.8, rotate: -8 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              whileHover={{ scale: 1.06, rotate: 3, y: -6 }}
              className="relative w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden border-4 border-primary/40 glow-gold cursor-pointer group"
            >
              <img src={profileImg} alt="Ammar Saleem" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 }} className="text-center mt-4">
              <h3 className="text-lg font-display font-bold text-foreground">Ammar Saleem</h3>
              <p className="text-primary text-xs font-semibold tracking-wider uppercase mt-1">ERP Implementation Specialist</p>
            </motion.div>
          </div>

          <div className="grid md:grid-cols-3 gap-5 mb-12">
            {aboutCards.map((c, i) => (
              <motion.div
                key={c.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.5 }}
                whileHover={{ y: -8, rotateX: 4, rotateY: -4, boxShadow: "0 25px 50px -12px hsl(42 76% 55% / 0.25)" }}
                style={{ transformStyle: "preserve-3d", transformPerspective: 1000 }}
                className="glass-card rounded-xl p-6 group cursor-default relative overflow-hidden"
              >
                <div className="absolute -top-10 -right-10 w-28 h-28 rounded-full bg-primary/5 group-hover:bg-primary/15 blur-2xl transition-all duration-500" />
                <div className="relative">
                  <div className="w-11 h-11 rounded-lg gold-gradient flex items-center justify-center mb-4 group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300">
                    <c.icon size={20} className="text-primary-foreground" />
                  </div>
                  <h3 className="text-base font-display font-bold text-foreground mb-2 group-hover:text-primary transition-colors">{c.title}</h3>
                  <p className="text-muted-foreground text-xs leading-relaxed">{c.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="glass-card rounded-xl p-6 md:p-10 max-w-3xl mx-auto">
            <h3 className="text-lg font-display font-bold text-foreground mb-5">What I Deliver</h3>
            <div className="space-y-3">
              {highlights.map((h, i) => (
                <motion.div key={h} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="flex items-center gap-3">
                  <CheckCircle size={16} className="text-primary flex-shrink-0" />
                  <span className="text-foreground text-sm">{h}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* SERVICES */}
      <motion.section id="services" variants={sectionVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }} className="py-12 px-6 bg-secondary/20">
        <div className="container mx-auto">
          <SectionHeading tag="What I Offer" title="Complete ERP Solutions" subtitle="I don't just implement software — I optimize your entire business workflow." />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {services.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                whileHover={{ y: -8, rotateX: 5, rotateY: -5, boxShadow: "0 25px 50px -12px hsl(42 76% 55% / 0.25)" }}
                style={{ transformStyle: "preserve-3d", transformPerspective: 1000 }}
                className="glass-card rounded-xl p-5 group cursor-default relative overflow-hidden"
              >
                <div className="absolute -top-8 -right-8 w-24 h-24 rounded-full bg-primary/5 group-hover:bg-primary/20 blur-2xl transition-all duration-500" />
                <div className="relative">
                  <div className="w-11 h-11 rounded-lg border border-primary/30 bg-primary/5 flex items-center justify-center mb-4 group-hover:scale-110 group-hover:rotate-6 group-hover:border-primary/60 transition-all duration-300">
                    <s.icon size={18} className="text-primary" />
                  </div>
                  <h3 className="text-sm font-display font-bold text-foreground mb-1.5 group-hover:text-primary transition-colors">{s.title}</h3>
                  <p className="text-muted-foreground text-xs leading-relaxed">{s.desc}</p>
                  <div className="mt-3 h-0.5 w-0 group-hover:w-full bg-gradient-to-r from-primary to-transparent transition-all duration-500" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* COUNTER */}
      <motion.section variants={sectionVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} className="py-10 px-6">
        <div className="container mx-auto grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl">
          {stats.map((s, i) => (
            <Counter key={s.label} end={s.end} suffix={s.suffix} label={s.label} delay={i * 0.1} />
          ))}
        </div>
      </motion.section>

      {/* PORTFOLIO */}
      <motion.section id="portfolio" variants={sectionVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }} className="py-12 px-6">
        <div className="container mx-auto">
          <SectionHeading tag="Portfolio" title="Projects & Success Stories" subtitle="A showcase of ERP implementations that transformed businesses." />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {projects.map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: i * 0.1, duration: 0.6, ease: "easeOut" }}
                whileHover={{ y: -8, scale: 1.02, boxShadow: "0 20px 40px -10px hsl(42 76% 55% / 0.25)" }}
                className="glass-card rounded-xl p-6 group cursor-default relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/0 via-primary/0 to-primary/0 group-hover:from-primary/10 group-hover:to-primary/0 transition-all duration-500" />
                <div className="absolute -top-12 -right-12 w-32 h-32 rounded-full bg-primary/5 group-hover:bg-primary/15 blur-2xl transition-all duration-500" />
                <div className="relative">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-primary text-[10px] font-semibold tracking-wider uppercase px-2.5 py-1 rounded-full border border-primary/30 bg-primary/5">
                      {p.category}
                    </span>
                    <motion.div
                      initial={{ rotate: 0 }}
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                      className="w-8 h-8 rounded-full gold-gradient flex items-center justify-center opacity-70 group-hover:opacity-100"
                    >
                      <Briefcase size={14} className="text-primary-foreground" />
                    </motion.div>
                  </div>
                  <h3 className="text-lg font-display font-bold text-foreground mb-2 group-hover:text-primary transition-colors">{p.title}</h3>
                  <p className="text-muted-foreground text-xs leading-relaxed">{p.desc}</p>
                  <div className="mt-4 h-0.5 w-0 group-hover:w-full bg-gradient-to-r from-primary to-transparent transition-all duration-500" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* SKILLS */}
      <motion.section id="skills" variants={sectionVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }} className="py-12 px-6 bg-secondary/20">
        <div className="container mx-auto">
          <SectionHeading tag="My Expertise" title="Skills & Proficiency" subtitle="Years of hands-on experience delivering results." />
          <div className="grid md:grid-cols-2 gap-10 max-w-5xl mx-auto">
            <div>
              <h3 className="text-base font-display font-bold text-foreground mb-5">Core Skills</h3>
              {coreSkills.map((s, i) => <SkillBar key={s.name} skill={s} delay={i * 0.06} />)}
            </div>
            <div>
              <h3 className="text-base font-display font-bold text-foreground mb-5">Technical Skills</h3>
              {techSkills.map((s, i) => <SkillBar key={s.name} skill={s} delay={i * 0.06} />)}
              <h3 className="text-base font-display font-bold text-foreground mt-8 mb-5">Soft Skills</h3>
              <div className="flex flex-wrap gap-2">
                {softSkills.map((s, i) => (
                  <motion.span key={s} initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} whileHover={{ scale: 1.08 }}
                    className="px-3 py-1.5 rounded-full border border-primary/30 bg-primary/5 text-primary text-xs font-medium">
                    {s}
                  </motion.span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* CONTACT */}
      <motion.section id="contact" variants={sectionVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }} className="py-12 px-6">
        <div className="container mx-auto">
          <SectionHeading tag="Get in Touch" title="Contact Me" subtitle="Let's discuss your requirements and take your business to the next level." />
          <div className="grid lg:grid-cols-5 gap-6 max-w-6xl mx-auto">
            <div className="lg:col-span-2 space-y-3">
              {contactInfo.map((c, i) => (
                <motion.div key={c.label} initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1, duration: 0.5 }} whileHover={{ x: 5 }}
                  className="glass-card rounded-xl p-4 flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg border border-primary/30 bg-primary/5 flex items-center justify-center flex-shrink-0">
                    <c.icon size={16} className="text-primary" />
                  </div>
                  <div>
                    <span className="text-primary text-[10px] font-semibold tracking-wider">{c.label}</span>
                    {c.href ? (
                      <a href={c.href} target="_blank" rel="noopener noreferrer" className="block text-foreground text-xs font-medium hover:text-primary transition-colors">
                        {c.value}
                      </a>
                    ) : (
                      <p className="text-foreground text-xs font-medium">{c.value}</p>
                    )}
                  </div>
                </motion.div>
              ))}
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="glass-card rounded-xl p-4">
                <p className="text-muted-foreground text-xs mb-2">Also available on:</p>
                <div className="flex gap-2">
                  <a href="https://fiverr.com" target="_blank" rel="noopener noreferrer" className="px-3 py-1.5 rounded-full text-xs font-medium border border-primary/30 text-primary hover:bg-primary/10 transition-colors">Fiverr</a>
                  <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="px-3 py-1.5 rounded-full text-xs font-medium border border-primary/30 text-primary hover:bg-primary/10 transition-colors">LinkedIn</a>
                </div>
              </motion.div>
            </div>

            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="lg:col-span-3 glass-card rounded-xl p-6">
              <h3 className="text-lg font-display font-bold text-foreground mb-1">Send Me a Message</h3>
              <p className="text-muted-foreground text-xs mb-6">Fill out the form below and I'll respond within 24 hours.</p>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-foreground text-xs font-medium mb-1.5 block">Your Name *</label>
                    <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="John Doe"
                      className="w-full bg-secondary/50 border border-border rounded-lg px-3 py-2.5 text-foreground placeholder:text-muted-foreground text-xs focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all" />
                  </div>
                  <div>
                    <label className="text-foreground text-xs font-medium mb-1.5 block">Your Email *</label>
                    <input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="john@company.com"
                      className="w-full bg-secondary/50 border border-border rounded-lg px-3 py-2.5 text-foreground placeholder:text-muted-foreground text-xs focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all" />
                  </div>
                </div>
                <div>
                  <label className="text-foreground text-xs font-medium mb-1.5 block">Subject *</label>
                  <input required value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} placeholder="ERP Implementation for my business"
                    className="w-full bg-secondary/50 border border-border rounded-lg px-3 py-2.5 text-foreground placeholder:text-muted-foreground text-xs focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all" />
                </div>
                <div>
                  <label className="text-foreground text-xs font-medium mb-1.5 block">Message *</label>
                  <textarea required rows={4} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Describe your requirements..."
                    className="w-full bg-secondary/50 border border-border rounded-lg px-3 py-2.5 text-foreground placeholder:text-muted-foreground text-xs focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all resize-none" />
                </div>
                <button type="submit" disabled={sending}
                  className="w-full gold-gradient py-3 rounded-lg font-semibold text-primary-foreground text-sm flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-[0.98] transition-transform disabled:opacity-60">
                  <Send size={14} /> Send Message
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </motion.section>
    </div>
  );
};

export default Index;
