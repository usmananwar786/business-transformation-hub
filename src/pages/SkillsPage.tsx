import { motion } from "framer-motion";
import SectionHeading from "@/components/SectionHeading";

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

const SkillBar = ({ skill, delay }: { skill: Skill; delay: number }) => (
  <motion.div
    initial={{ opacity: 0, x: -30 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ delay, duration: 0.5 }}
    className="mb-5"
  >
    <div className="flex justify-between mb-2">
      <span className="text-foreground text-sm font-medium">{skill.name}</span>
      <span className="text-primary text-sm font-bold">{skill.level}%</span>
    </div>
    <div className="h-2 rounded-full bg-secondary overflow-hidden">
      <motion.div
        initial={{ width: 0 }}
        whileInView={{ width: `${skill.level}%` }}
        viewport={{ once: true }}
        transition={{ delay: delay + 0.2, duration: 1, ease: "easeOut" }}
        className="h-full rounded-full gold-gradient"
      />
    </div>
  </motion.div>
);

const SkillsPage = () => (
  <div className="min-h-screen pt-28 pb-20 px-6">
    <div className="container mx-auto">
      <SectionHeading tag="My Expertise" title="Skills & Proficiency" subtitle="Years of hands-on experience delivering results." />

      <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
        <div>
          <h3 className="text-xl font-display font-bold text-foreground mb-6">Core Skills</h3>
          {coreSkills.map((s, i) => (
            <SkillBar key={s.name} skill={s} delay={i * 0.06} />
          ))}
        </div>
        <div>
          <h3 className="text-xl font-display font-bold text-foreground mb-6">Technical Skills</h3>
          {techSkills.map((s, i) => (
            <SkillBar key={s.name} skill={s} delay={i * 0.06} />
          ))}

          <h3 className="text-xl font-display font-bold text-foreground mt-10 mb-6">Soft Skills</h3>
          <div className="flex flex-wrap gap-3">
            {softSkills.map((s, i) => (
              <motion.span
                key={s}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="px-4 py-2 rounded-full border border-primary/30 bg-primary/5 text-primary text-sm font-medium"
              >
                {s}
              </motion.span>
            ))}
          </div>
        </div>
      </div>
    </div>
  </div>
);

export default SkillsPage;
