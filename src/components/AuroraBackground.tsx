import { motion } from "framer-motion";

const AuroraBackground = () => {
  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Aurora wave 1 */}
      <motion.div
        className="absolute w-[200%] h-[50%] -top-[10%] -left-[50%]"
        style={{
          background: `linear-gradient(180deg, 
            transparent 0%, 
            hsla(45, 100%, 58%, 0.03) 20%,
            hsla(45, 100%, 58%, 0.08) 40%,
            hsla(262, 83%, 58%, 0.05) 60%,
            transparent 100%
          )`,
          filter: "blur(40px)",
          transform: "rotate(-5deg)",
        }}
        animate={{
          x: ["-10%", "10%", "-10%"],
          skewX: [0, 5, 0],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Aurora wave 2 */}
      <motion.div
        className="absolute w-[150%] h-[40%] top-[20%] -left-[25%]"
        style={{
          background: `linear-gradient(180deg, 
            transparent 0%, 
            hsla(262, 83%, 58%, 0.04) 30%,
            hsla(45, 100%, 58%, 0.06) 50%,
            hsla(35, 100%, 50%, 0.04) 70%,
            transparent 100%
          )`,
          filter: "blur(60px)",
          transform: "rotate(3deg)",
        }}
        animate={{
          x: ["5%", "-15%", "5%"],
          y: ["-5%", "5%", "-5%"],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Vertical light beam */}
      <motion.div
        className="absolute w-[2px] h-[120%] top-[-10%] left-[30%]"
        style={{
          background: `linear-gradient(180deg, 
            transparent 0%,
            hsla(45, 100%, 58%, 0.3) 30%,
            hsla(45, 100%, 58%, 0.5) 50%,
            hsla(45, 100%, 58%, 0.3) 70%,
            transparent 100%
          )`,
          boxShadow: "0 0 30px 10px hsla(45, 100%, 58%, 0.2)",
        }}
        animate={{
          opacity: [0.3, 0.7, 0.3],
          x: [0, 100, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Second light beam */}
      <motion.div
        className="absolute w-[1px] h-[100%] top-0 right-[25%]"
        style={{
          background: `linear-gradient(180deg, 
            transparent 0%,
            hsla(262, 83%, 58%, 0.4) 40%,
            hsla(262, 83%, 58%, 0.2) 60%,
            transparent 100%
          )`,
          boxShadow: "0 0 20px 5px hsla(262, 83%, 58%, 0.15)",
        }}
        animate={{
          opacity: [0.2, 0.5, 0.2],
          x: [0, -50, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2,
        }}
      />
    </div>
  );
};

export default AuroraBackground;
