import { motion } from "framer-motion";
import SectionHeading from "@/components/SectionHeading";
import { ExternalLink } from "lucide-react";

const projects = [
  { title: "Manufacturing ERP", category: "Production & Inventory", desc: "Full ERP deployment for a textile manufacturing unit — inventory, production, and financial modules." },
  { title: "Retail Chain Setup", category: "Sales & POS", desc: "Multi-branch POS integration with centralized inventory and real-time sales dashboards." },
  { title: "Healthcare Clinic", category: "HR & Accounts", desc: "Payroll, HR, and accounting modules for a multi-location healthcare provider." },
  { title: "Distribution Company", category: "Supply Chain", desc: "Purchase, sales, and warehouse management for a FMCG distribution network." },
  { title: "Construction Firm", category: "Project Costing", desc: "Project-based costing, material tracking, and financial reporting modules." },
  { title: "E-commerce Integration", category: "Sales & Inventory", desc: "ERP integration with e-commerce platforms for automated order and stock management." },
];

const PortfolioPage = () => (
  <div className="min-h-screen pt-28 pb-20 px-6">
    <div className="container mx-auto">
      <SectionHeading
        tag="Portfolio"
        title="Projects & Success Stories"
        subtitle="A showcase of ERP implementations that transformed businesses."
      />

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((p, i) => (
          <motion.div
            key={p.title}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            whileHover={{ y: -8 }}
            className="glass-card rounded-xl overflow-hidden group"
          >
            <div className="h-40 gold-gradient/10 bg-gradient-to-br from-primary/10 to-secondary flex items-center justify-center">
              <ExternalLink size={32} className="text-primary/40 group-hover:text-primary transition-colors" />
            </div>
            <div className="p-6">
              <span className="text-primary text-xs font-semibold tracking-wide uppercase">{p.category}</span>
              <h3 className="text-xl font-display font-bold text-foreground mt-2 mb-3">{p.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{p.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </div>
);

export default PortfolioPage;
