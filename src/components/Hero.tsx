import { motion } from "framer-motion";
import { ArrowRight, Globe, Users, Calendar, Sparkles, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import ParticleField from "./ParticleField";
import GradientOrbs from "./GradientOrbs";
import AuroraBackground from "./AuroraBackground";
import FloatingShapes from "./FloatingShapes";
import GlitchText from "./GlitchText";
import AnimatedCounter from "./AnimatedCounter";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Deep dark base */}
      <div className="absolute inset-0 bg-[hsl(222,47%,4%)]" />
      
      {/* Aurora effect */}
      <AuroraBackground />

      {/* Animated mesh gradient background */}
      <div className="absolute inset-0">
        <div 
          className="absolute inset-0"
          style={{ 
            background: `
              radial-gradient(ellipse 80% 50% at 50% -20%, hsla(262, 83%, 58%, 0.15) 0%, transparent 50%),
              radial-gradient(ellipse 60% 40% at 100% 50%, hsla(45, 100%, 58%, 0.1) 0%, transparent 50%),
              radial-gradient(ellipse 60% 40% at 0% 80%, hsla(262, 83%, 58%, 0.08) 0%, transparent 50%)
            ` 
          }}
        />
      </div>

      {/* Animated gradient orbs */}
      <GradientOrbs />
      
      {/* Particle field */}
      <ParticleField />

      {/* Floating geometric shapes */}
      <FloatingShapes />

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

      {/* Noise texture overlay */}
      <div 
        className="absolute inset-0 opacity-[0.015] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        }}
      />
      
      <div className="container relative z-10 px-4 py-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-4xl mx-auto"
        >
          {/* Animated badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-primary/30 backdrop-blur-md mb-10 relative overflow-hidden group cursor-pointer"
            style={{
              background: "linear-gradient(135deg, hsla(45, 100%, 58%, 0.15) 0%, hsla(262, 83%, 58%, 0.1) 100%)",
            }}
            whileHover={{ scale: 1.05 }}
          >
            {/* Shimmer effect */}
            <div className="absolute inset-0 animate-shimmer" />
            
            <Zap className="w-4 h-4 text-primary" />
            <span className="text-sm font-semibold text-primary relative z-10">VIT Pune's Premier Club</span>
            <motion.div 
              className="w-2 h-2 rounded-full bg-primary"
              animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </motion.div>

          {/* Main heading with glitch effect */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-6xl md:text-8xl lg:text-9xl font-bold font-display tracking-tight mb-8"
          >
            <GlitchText className="gradient-text text-glow">Vishwa</GlitchText>
            <br className="md:hidden" />
            <motion.span 
              className="text-foreground relative"
              animate={{ 
                textShadow: [
                  "0 0 20px hsla(45, 100%, 58%, 0)",
                  "0 0 40px hsla(45, 100%, 58%, 0.3)",
                  "0 0 20px hsla(45, 100%, 58%, 0)"
                ]
              }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              Conclave
            </motion.span>
          </motion.h1>

          {/* Animated underline */}
          <motion.div
            className="w-32 h-1 mx-auto mb-8 rounded-full overflow-hidden"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            style={{
              background: "linear-gradient(90deg, hsl(45, 100%, 58%), hsl(262, 83%, 58%), hsl(45, 100%, 58%))",
              backgroundSize: "200% 100%",
            }}
          >
            <motion.div
              className="w-full h-full"
              animate={{ backgroundPosition: ["0% 0%", "200% 0%"] }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              style={{
                background: "linear-gradient(90deg, transparent, white, transparent)",
              }}
            />
          </motion.div>

          {/* Tagline with word animation */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed"
          >
            Where global minds converge. Join us in building a community of{" "}
            <motion.span 
              className="text-foreground font-semibold inline-block"
              animate={{ 
                color: ["hsl(45, 100%, 80%)", "hsl(262, 83%, 80%)", "hsl(45, 100%, 80%)"]
              }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              innovators, thinkers, and leaders
            </motion.span>.
          </motion.p>

          {/* CTA Buttons with enhanced styling */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="flex flex-col sm:flex-row gap-4 justify-center mb-20"
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
            >
              <Button 
                size="lg" 
                className="group text-lg px-10 py-7 relative overflow-hidden"
                style={{
                  boxShadow: "0 0 40px hsla(45, 100%, 58%, 0.3), inset 0 1px 0 hsla(45, 100%, 80%, 0.3)",
                }}
              >
                <span className="relative z-10 flex items-center">
                  Join the Conclave
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" />
                </span>
              </Button>
            </motion.div>
            
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
            >
              <Button 
                size="lg" 
                variant="outline" 
                className="text-lg px-10 py-7 border-primary/30 hover:bg-primary/10 hover:border-primary/50 backdrop-blur-sm transition-all duration-300"
              >
                <Sparkles className="mr-2 w-5 h-5" />
                Explore Events
              </Button>
            </motion.div>
          </motion.div>

          {/* Stats with animated counters */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="grid grid-cols-3 gap-6 max-w-xl mx-auto"
          >
            {[
              { icon: Users, value: "500+", label: "Members" },
              { icon: Calendar, value: "50+", label: "Events" },
              { icon: Globe, value: "15+", label: "Collaborations" },
            ].map((stat, index) => (
              <motion.div 
                key={index} 
                className="text-center p-4 rounded-2xl glass-card"
                whileHover={{ 
                  scale: 1.05,
                  boxShadow: "0 0 30px hsla(45, 100%, 58%, 0.15)"
                }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <motion.div
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 3, repeat: Infinity, delay: index * 0.3 }}
                >
                  <stat.icon className="w-7 h-7 text-primary mx-auto mb-3" />
                </motion.div>
                <div className="text-3xl md:text-4xl font-bold font-display text-foreground">
                  <AnimatedCounter value={stat.value} />
                </div>
                <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom fade with glow */}
      <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-background via-background/80 to-transparent" />
      
      {/* Animated bottom glow line */}
      <motion.div 
        className="absolute bottom-0 left-0 right-0 h-[2px]"
        style={{
          background: 'linear-gradient(90deg, transparent 0%, hsl(45 100% 58% / 0.8) 30%, hsl(262 83% 58% / 0.8) 70%, transparent 100%)'
        }}
        animate={{
          opacity: [0.4, 1, 0.4],
          scaleX: [0.8, 1, 0.8],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      {/* Corner accents */}
      <div className="absolute top-0 left-0 w-32 h-32 border-l-2 border-t-2 border-primary/20 rounded-tl-3xl" />
      <div className="absolute top-0 right-0 w-32 h-32 border-r-2 border-t-2 border-accent/20 rounded-tr-3xl" />
    </section>
  );
};

export default Hero;
