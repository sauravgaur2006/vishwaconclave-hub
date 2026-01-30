import { motion } from "framer-motion";

const FloatingShapes = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Rotating ring 1 */}
      <motion.div
        className="absolute top-[15%] right-[15%] w-32 h-32"
        animate={{ rotate: 360 }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
      >
        <div 
          className="w-full h-full rounded-full border border-primary/20"
          style={{ 
            boxShadow: "0 0 20px hsla(45, 100%, 58%, 0.1), inset 0 0 20px hsla(45, 100%, 58%, 0.05)" 
          }}
        />
      </motion.div>

      {/* Rotating ring 2 */}
      <motion.div
        className="absolute top-[20%] right-[18%] w-20 h-20"
        animate={{ rotate: -360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      >
        <div className="w-full h-full rounded-full border border-accent/30" />
      </motion.div>

      {/* Floating diamond */}
      <motion.div
        className="absolute top-[30%] left-[10%] w-8 h-8"
        style={{
          background: "linear-gradient(135deg, hsla(45, 100%, 58%, 0.3), hsla(45, 100%, 58%, 0.1))",
          transform: "rotate(45deg)",
        }}
        animate={{
          y: [0, -30, 0],
          opacity: [0.5, 1, 0.5],
          scale: [1, 1.2, 1],
        }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Floating dots cluster */}
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 rounded-full bg-primary"
          style={{
            top: `${25 + i * 5}%`,
            left: `${85 + (i % 2) * 3}%`,
            boxShadow: "0 0 10px hsla(45, 100%, 58%, 0.5)",
          }}
          animate={{
            y: [0, -20, 0],
            opacity: [0.3, 1, 0.3],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            delay: i * 0.3,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Large rotating hexagon outline */}
      <motion.svg
        className="absolute bottom-[20%] left-[8%] w-24 h-24 opacity-20"
        viewBox="0 0 100 100"
        animate={{ rotate: 360 }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
      >
        <polygon
          points="50,5 95,27.5 95,72.5 50,95 5,72.5 5,27.5"
          fill="none"
          stroke="hsl(45, 100%, 58%)"
          strokeWidth="1"
        />
      </motion.svg>

      {/* Floating cross */}
      <motion.div
        className="absolute top-[60%] right-[8%]"
        animate={{
          rotate: [0, 180, 360],
          scale: [1, 1.3, 1],
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="relative w-6 h-6">
          <div className="absolute top-1/2 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-accent/50 to-transparent -translate-y-1/2" />
          <div className="absolute top-0 left-1/2 w-[2px] h-full bg-gradient-to-b from-transparent via-accent/50 to-transparent -translate-x-1/2" />
        </div>
      </motion.div>

      {/* Pulsing circles */}
      <motion.div
        className="absolute bottom-[30%] right-[25%] w-16 h-16"
        animate={{ scale: [1, 1.5, 1], opacity: [0.3, 0, 0.3] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeOut" }}
      >
        <div className="w-full h-full rounded-full border border-primary/40" />
      </motion.div>

      {/* Floating triangle */}
      <motion.div
        className="absolute top-[45%] left-[5%]"
        animate={{
          y: [0, -15, 0],
          rotate: [0, 10, 0],
        }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        <div
          className="w-0 h-0"
          style={{
            borderLeft: "8px solid transparent",
            borderRight: "8px solid transparent",
            borderBottom: "14px solid hsla(262, 83%, 58%, 0.4)",
            filter: "drop-shadow(0 0 8px hsla(262, 83%, 58%, 0.3))",
          }}
        />
      </motion.div>
    </div>
  );
};

export default FloatingShapes;
