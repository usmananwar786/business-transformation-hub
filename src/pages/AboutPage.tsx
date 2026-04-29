import { motion } from "framer-motion";
import SectionHeading from "@/components/SectionHeading";
import { CheckCircle, User, Briefcase, Target } from "lucide-react";

const highlights = [
  "Complete ERP Setup & Configuration",
  "Opening Balances & Data Migration",
  "Inventory & Stock Audit Alignment",
  "Accounts & Financial Structuring",
  "Client Training & Ongoing Support",
];

const cards = [
  { icon: User, title: "Who I Am", desc: "Ammar Saleem — an ERP Implementation Specialist with hands-on experience in Administration, Sales, and full ERP deployment." },
  { icon: Briefcase, title: "What I Do", desc: "I help businesses transform manual operations into fully automated ERP systems that improve efficiency, control, and profitability." },
  { icon: Target, title: "My Mission", desc: "I don't just implement software — I optimize your entire business workflow for lasting results." },
];

const AboutPage = () => (
  <div className="min-h-screen pt-28 pb-20 px-6">
    <div className="container mx-auto">
      <SectionHeading tag="About Me" title="Your ERP Partner" subtitle="With hands-on experience in Administration, Sales, and ERP Implementation, I deliver complete business solutions." />

      <div className="grid md:grid-cols-3 gap-6 mb-16">
        {cards.map((c, i) => (
          <motion.div
            key={c.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15, duration: 0.5 }}
            whileHover={{ y: -8, boxShadow: "0 0 30px hsl(42 76% 55% / 0.12)" }}
            className="glass-card rounded-xl p-8"
          >
            <div className="w-12 h-12 rounded-lg gold-gradient flex items-center justify-center mb-5">
              <c.icon size={22} className="text-primary-foreground" />
            </div>
            <h3 className="text-xl font-display font-bold text-foreground mb-3">{c.title}</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">{c.desc}</p>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="glass-card rounded-xl p-8 md:p-12 max-w-3xl mx-auto"
      >
        <h3 className="text-2xl font-display font-bold text-foreground mb-6">What I Deliver</h3>
        <div className="space-y-4">
          {highlights.map((h) => (
            <div key={h} className="flex items-center gap-3">
              <CheckCircle size={20} className="text-primary flex-shrink-0" />
              <span className="text-foreground">{h}</span>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  </div>
);

export default AboutPage;
