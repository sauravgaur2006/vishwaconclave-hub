import { motion } from "framer-motion";
import { ArrowRight, Globe, Users, Calendar, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import ParticleField from "./ParticleField";
import GradientOrbs from "./GradientOrbs";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated mesh gradient background */}
      <div className="absolute inset-0">
        <div 
          className="absolute inset-0"
          style={{ 
            background: `
              radial-gradient(ellipse 80% 50% at 50% -20%, hsla(262, 83%, 58%, 0.15) 0%, transparent 50%),
              radial-gradient(ellipse 60% 40% at 100% 50%, hsla(45, 100%, 58%, 0.1) 0%, transparent 50%),
              radial-gradient(ellipse 60% 40% at 0% 80%, hsla(262, 83%, 58%, 0.08) 0%, transparent 50%),
              linear-gradient(180deg, hsl(222 47% 5%) 0%, hsl(222 47% 8%) 50%, hsl(222 47% 6%) 100%)
            ` 
          }}
        />
      </div>

      {/* Animated gradient orbs */}
      <GradientOrbs />
      
      {/* Particle field */}
      <ParticleField />

      {/* Grid overlay */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(hsla(45, 100%, 58%, 0.3) 1px, transparent 1px),
            linear-gradient(90deg, hsla(45, 100%, 58%, 0.3) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px'
        }}
      />

      {/* Scanline effect */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-[0.02]"
        style={{
          background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, hsla(0, 0%, 0%, 0.1) 2px, hsla(0, 0%, 0%, 0.1) 4px)'
        }}
      />
      
      <div className="container relative z-10 px-4 py-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-4xl mx-auto"
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-gradient-to-r from-primary/20 via-primary/10 to-accent/20 backdrop-blur-sm mb-8"
          >
            <Sparkles className="w-4 h-4 text-primary animate-pulse" />
            <span className="text-sm font-medium text-primary">VIT Pune's Premier Club</span>
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          </motion.div>

          {/* Main heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-5xl md:text-7xl lg:text-8xl font-bold font-display tracking-tight mb-6"
          >
            <span className="gradient-text">Vishwa</span>
            <span className="text-foreground">Conclave</span>
          </motion.h1>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-xl md:text-2xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed"
          >
            Where global minds converge. Join us in building a community of 
            <span className="text-foreground font-medium"> innovators, thinkers, and leaders</span>.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Button size="lg" className="group text-lg px-8 py-6">
              Join the Conclave
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-8 py-6 border-muted-foreground/30 hover:bg-secondary">
              Explore Events
            </Button>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
            className="mt-20 grid grid-cols-3 gap-8 max-w-lg mx-auto"
          >
            {[
              { icon: Users, value: "500+", label: "Members" },
              { icon: Calendar, value: "50+", label: "Events" },
              { icon: Globe, value: "15+", label: "Collaborations" },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <stat.icon className="w-6 h-6 text-primary mx-auto mb-2" />
                <div className="text-2xl md:text-3xl font-bold font-display text-foreground">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom fade with glow */}
      <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-background via-background/80 to-transparent" />
      
      {/* Animated bottom glow line */}
      <motion.div 
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{
          background: 'linear-gradient(90deg, transparent, hsl(45 100% 58% / 0.5), hsl(262 83% 58% / 0.5), transparent)'
        }}
        animate={{
          opacity: [0.3, 0.8, 0.3],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
    </section>
  );
};

export default Hero;
