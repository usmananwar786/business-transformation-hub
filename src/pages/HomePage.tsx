import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Rocket } from "lucide-react";
import ParticleBackground from "@/components/ParticleBackground";
import AnimatedCounter from "@/components/AnimatedCounter";

const words = ["Efficiency", "Automation", "Growth", "Scalability"];

const HomePage = () => {
  const [wordIdx, setWordIdx] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setWordIdx((i) => (i + 1) % words.length), 2500);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="min-h-screen relative overflow-hidden">
      <ParticleBackground />

      {/* Hero */}
      <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 pt-24">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-primary/30 bg-primary/5 mb-8">
            <Rocket size={16} className="text-primary" />
            <span className="text-primary text-sm font-semibold tracking-wide uppercase">
              ERP Implementation Specialist
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-7xl font-display font-bold leading-tight max-w-4xl">
            Transform Your Business{" "}
            <br />
            <span className="text-primary">
              With{" "}
              <motion.span
                key={wordIdx}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
                className="inline-block"
              >
                {words[wordIdx]}
              </motion.span>
            </span>
          </h1>

          <p className="text-muted-foreground mt-6 max-w-2xl mx-auto text-lg">
            From messy records to a fully controlled ERP system — I make your
            business structured, automated and scalable.
          </p>

          <div className="flex flex-wrap gap-4 justify-center mt-10">
            <Link
              to="/contact"
              className="gold-gradient px-8 py-4 rounded-full font-semibold text-primary-foreground flex items-center gap-2 hover:scale-105 transition-transform"
            >
              Get Started <ArrowRight size={18} />
            </Link>
            <Link
              to="/services"
              className="px-8 py-4 rounded-full border border-border font-semibold text-foreground hover:border-primary/50 transition-colors"
            >
              View Services
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Stats */}
      <section className="relative py-20 border-t border-b border-border bg-secondary/30">
        <div className="container mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          <AnimatedCounter end={50} suffix="+" label="ERP Projects" />
          <AnimatedCounter end={100} suffix="+" label="Happy Clients" />
          <AnimatedCounter end={5} suffix="+" label="Years Experience" />
          <AnimatedCounter end={99} suffix="%" label="Client Satisfaction" />
        </div>
      </section>
    </div>
  );
};

export default HomePage;
