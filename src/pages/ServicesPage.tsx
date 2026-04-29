import { motion } from "framer-motion";
import SectionHeading from "@/components/SectionHeading";
import {
  Database, Monitor, Users, BarChart3,
  Settings, FileSpreadsheet, Headphones, Search,
} from "lucide-react";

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

const ServicesPage = () => (
  <div className="min-h-screen pt-28 pb-20 px-6">
    <div className="container mx-auto">
      <SectionHeading
        tag="What I Offer"
        title="Complete ERP Solutions"
        subtitle="I don't just implement software — I optimize your entire business workflow."
      />

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {services.map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08, duration: 0.5 }}
            whileHover={{ y: -8, boxShadow: "0 0 30px hsl(42 76% 55% / 0.12)" }}
            className="glass-card rounded-xl p-6 group cursor-default"
          >
            <div className="w-12 h-12 rounded-lg border border-primary/30 bg-primary/5 flex items-center justify-center mb-5 group-hover:gold-gradient transition-all duration-300">
              <s.icon size={22} className="text-primary group-hover:text-primary-foreground transition-colors" />
            </div>
            <h3 className="text-lg font-display font-bold text-foreground mb-2">{s.title}</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">{s.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </div>
);

export default ServicesPage;
