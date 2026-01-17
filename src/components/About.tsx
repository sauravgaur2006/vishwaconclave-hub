import { motion } from "framer-motion";
import { Target, Lightbulb, Heart } from "lucide-react";

const About = () => {
  const values = [
    {
      icon: Target,
      title: "Global Vision",
      description: "We bring together diverse perspectives from around the world to foster cross-cultural understanding and collaboration."
    },
    {
      icon: Lightbulb,
      title: "Innovation First",
      description: "We encourage creative thinking and bold ideas that push boundaries and create meaningful impact."
    },
    {
      icon: Heart,
      title: "Community Driven",
      description: "At our core, we believe in the power of community to inspire, support, and elevate each other."
    }
  ];

  return (
    <section id="about" className="py-24 relative">
      <div className="container px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-medium text-sm uppercase tracking-wider">About Us</span>
          <h2 className="text-4xl md:text-5xl font-bold font-display mt-4 mb-6">
            More Than Just a <span className="gradient-text">Club</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            VishwaConclave is VIT Pune's gateway to global perspectives. We organize events, 
            workshops, and initiatives that connect students with ideas and opportunities from around the world.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {values.map((value, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              className="gradient-border rounded-2xl p-8 hover:scale-[1.02] transition-transform duration-300"
              style={{ boxShadow: 'var(--shadow-card)' }}
            >
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                <value.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-bold font-display mb-3">{value.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{value.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
