import { motion } from 'framer-motion';

export default function MorphingShape() {
  return (
    <div className="fixed top-20 right-20 w-32 h-32 pointer-events-none z-10">
      <motion.div
        className="w-full h-full bg-gradient-to-br from-pink-400 to-purple-600 opacity-20"
        animate={{
          borderRadius: [
            "20% 80% 80% 20%",
            "80% 20% 20% 80%",
            "50% 50% 50% 50%",
            "20% 80% 80% 20%"
          ],
          rotate: [0, 90, 180, 270, 360],
          scale: [1, 1.2, 0.8, 1.1, 1],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    </div>
  );
}
