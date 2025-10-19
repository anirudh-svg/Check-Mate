import { motion } from 'framer-motion';
import { SignOutButton } from '../SignOutButton';
import { Authenticated } from 'convex/react';

export default function CyberHeader() {
  return (
    <motion.header 
      className="sticky top-0 z-50 backdrop-blur-2xl bg-black/20 border-b border-cyan-500/30 shadow-2xl"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
    >
      <div className="h-16 flex justify-between items-center px-6">
        {/* Animated logo */}
        <motion.div
          className="flex items-center space-x-3"
          whileHover={{ scale: 1.05 }}
          transition={{ type: "spring", stiffness: 400, damping: 25 }}
        >
          <motion.div
            className="w-8 h-8 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-lg"
            animate={{ 
              rotate: [0, 360],
              boxShadow: [
                "0 0 20px rgba(6, 182, 212, 0.5)",
                "0 0 40px rgba(6, 182, 212, 0.8)",
                "0 0 20px rgba(6, 182, 212, 0.5)"
              ]
            }}
            transition={{ 
              rotate: { duration: 10, repeat: Infinity, ease: "linear" },
              boxShadow: { duration: 2, repeat: Infinity, ease: "easeInOut" }
            }}
          />
          
          <motion.h2 
            className="text-2xl font-bold bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent"
            animate={{
              backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            style={{
              backgroundSize: "200% 200%",
            }}
          >
            Check-Mate 🎯
          </motion.h2>
        </motion.div>

        {/* Animated sign out button */}
        <Authenticated>
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <div className="relative">
              {/* Glow effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-red-500 to-pink-600 rounded-lg blur opacity-75" />
              <div className="relative">
                <SignOutButton />
              </div>
            </div>
          </motion.div>
        </Authenticated>
      </div>

      {/* Animated border */}
      <motion.div
        className="h-[2px] bg-gradient-to-r from-transparent via-cyan-500 to-transparent"
        animate={{
          scaleX: [0, 1, 0],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    </motion.header>
  );
}
