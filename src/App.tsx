import { Authenticated, Unauthenticated, useQuery } from "convex/react";
import { api } from "../convex/_generated/api";
import { SignInForm } from "./SignInForm";
import { Toaster } from "sonner";
import Dashboard from "./components/Dashboard";
import ProfileSetup from "./components/ProfileSetup";
import CyberHeader from "./components/CyberHeader";
import AnimatedBackground from "./components/AnimatedBackground";
import FloatingParticles from "./components/FloatingParticles";
import MorphingShape from "./components/MorphingShape";
import ParallaxText from "./components/ParallaxText";
import GlassmorphismCard from "./components/GlassmorphismCard";
import { motion } from "framer-motion";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden">
      {/* Animated background elements */}
      <AnimatedBackground />
      <FloatingParticles />
      <MorphingShape />
      
      {/* Cyber grid overlay */}
      <div className="fixed inset-0 cyber-grid opacity-30 pointer-events-none z-0" />
      
      <CyberHeader />
      
      <main className="flex-1 relative z-10">
        <Content />
      </main>
      
      <Toaster 
        theme="dark"
        toastOptions={{
          style: {
            background: 'rgba(0, 0, 0, 0.8)',
            backdropFilter: 'blur(16px)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            color: 'white',
          },
        }}
      />
    </div>
  );
}

function Content() {
  const loggedInUser = useQuery(api.auth.loggedInUser);
  const userProfile = useQuery(api.users.getUserProfile);

  if (loggedInUser === undefined || userProfile === undefined) {
    return (
      <div className="flex justify-center items-center min-h-[400px]">
        <motion.div
          className="relative"
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
        >
          <div className="w-16 h-16 border-4 border-cyan-500/30 border-t-cyan-500 rounded-full animate-spin" />
          <div className="absolute inset-0 w-16 h-16 border-4 border-purple-500/30 border-b-purple-500 rounded-full animate-spin" 
               style={{ animationDirection: 'reverse', animationDuration: '1.5s' }} />
        </motion.div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12 relative z-10">
      <Authenticated>
        {!userProfile ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          >
            <ProfileSetup />
          </motion.div>
        ) : (
          <Dashboard userProfile={userProfile} />
        )}
      </Authenticated>
      
      <Unauthenticated>
        <div className="max-w-md mx-auto">
          <motion.div 
            className="text-center mb-8 mt-8"
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          >
            <motion.h1 
              className="text-5xl font-bold bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent mb-4 neon-text"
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
              Welcome to Check-Mate
            </motion.h1>
            <motion.p 
              className="text-xl text-gray-300 font-medium"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              Your ultimate event management platform
            </motion.p>
            
            {/* Floating decorative elements */}
            <div className="relative mt-6">
              {[...Array(3)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-2 h-2 bg-cyan-400 rounded-full"
                  style={{
                    left: `${30 + i * 20}%`,
                    top: `${-10 + i * 5}px`,
                  }}
                  animate={{
                    y: [0, -20, 0],
                    opacity: [0.3, 1, 0.3],
                    scale: [1, 1.5, 1],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: i * 0.3,
                    ease: "easeInOut",
                  }}
                />
              ))}
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, type: "spring", stiffness: 300, damping: 30 }}
          >
            <GlassmorphismCard>
              <div className="p-6">
                <SignInForm />
              </div>
            </GlassmorphismCard>
          </motion.div>
        </div>
      </Unauthenticated>
    </div>
  );
}
