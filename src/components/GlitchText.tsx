import { motion } from "framer-motion";

interface GlitchTextProps {
  children: string;
  className?: string;
}

const GlitchText = ({ children, className = "" }: GlitchTextProps) => {
  return (
    <motion.span
      className={`relative inline-block ${className}`}
      whileHover="hover"
    >
      {/* Main text */}
      <span className="relative z-10">{children}</span>
      
      {/* Glitch layers */}
      <motion.span
        className="absolute inset-0 opacity-0"
        style={{ 
          color: "hsl(45, 100%, 58%)",
          textShadow: "2px 0 hsl(45, 100%, 58%)",
        }}
        variants={{
          hover: {
            opacity: [0, 1, 0, 1, 0],
            x: [0, 2, -2, 1, 0],
            transition: { duration: 0.3, repeat: Infinity, repeatDelay: 2 }
          }
        }}
        aria-hidden
      >
        {children}
      </motion.span>
      
      <motion.span
        className="absolute inset-0 opacity-0"
        style={{ 
          color: "hsl(262, 83%, 58%)",
          textShadow: "-2px 0 hsl(262, 83%, 58%)",
        }}
        variants={{
          hover: {
            opacity: [0, 1, 0, 1, 0],
            x: [0, -2, 2, -1, 0],
            transition: { duration: 0.3, repeat: Infinity, repeatDelay: 2, delay: 0.05 }
          }
        }}
        aria-hidden
      >
        {children}
      </motion.span>
    </motion.span>
  );
};

export default GlitchText;
