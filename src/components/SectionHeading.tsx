import { motion } from "framer-motion";

interface Props {
  tag: string;
  title: string;
  subtitle?: string;
}

const SectionHeading = ({ tag, title, subtitle }: Props) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6 }}
    className="text-center mb-16"
  >
    <span className="text-primary text-sm font-semibold tracking-widest uppercase">
      {tag}
    </span>
    <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mt-3">
      {title}
    </h2>
    {subtitle && (
      <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">{subtitle}</p>
    )}
  </motion.div>
);

export default SectionHeading;
