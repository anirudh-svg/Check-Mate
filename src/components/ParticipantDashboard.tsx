import { useState } from "react";
import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import AnimatedEventCard from "./AnimatedEventCard";
import MyRegistrations from "./MyRegistrations";
import GlassmorphismCard from "./GlassmorphismCard";
import { motion, AnimatePresence } from "framer-motion";

export default function ParticipantDashboard() {
  const [activeTab, setActiveTab] = useState<"events" | "registrations">("events");
  const [searchTerm, setSearchTerm] = useState("");
  
  const events = useQuery(api.events.searchEvents, { searchTerm });

  if (events === undefined) {
    return (
      <div className="flex justify-center items-center min-h-[200px]">
        <motion.div
          className="relative"
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
        >
          <div className="w-12 h-12 border-4 border-cyan-500/30 border-t-cyan-500 rounded-full" />
        </motion.div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Animated tab selector */}
      <motion.div 
        className="flex space-x-2 mb-8 p-2 bg-black/20 backdrop-blur-xl rounded-2xl w-fit border border-white/10"
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        {[
          { key: "events", label: "Discover Events", icon: "🔍" },
          { key: "registrations", label: "My Registrations", icon: "🎫" }
        ].map((tab) => (
          <motion.button
            key={tab.key}
            onClick={() => setActiveTab(tab.key as "events" | "registrations")}
            className={`px-6 py-3 rounded-xl font-medium transition-all duration-300 flex items-center space-x-2 ${
              activeTab === tab.key
                ? "bg-gradient-to-r from-purple-500 to-pink-600 text-white shadow-lg shadow-purple-500/25"
                : "text-gray-300 hover:text-white hover:bg-white/5"
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span>{tab.icon}</span>
            <span>{tab.label}</span>
          </motion.button>
        ))}
      </motion.div>

      <AnimatePresence mode="wait">
        {activeTab === "events" && (
          <motion.div
            key="events"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {/* Futuristic search bar */}
            <motion.div
              className="mb-8"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 }}
            >
              <GlassmorphismCard className="p-6">
                <div className="relative">
                  <motion.div
                    className="absolute left-4 top-1/2 transform -translate-y-1/2 text-cyan-400"
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    🔍
                  </motion.div>
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search for amazing events..."
                    className="w-full pl-12 pr-4 py-4 bg-black/20 border border-cyan-500/30 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 transition-all backdrop-blur-sm"
                  />
                  <motion.div
                    className="absolute inset-0 border border-cyan-400/50 rounded-xl pointer-events-none"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: searchTerm ? 1 : 0 }}
                    transition={{ duration: 0.3 }}
                  />
                </div>
              </GlassmorphismCard>
            </motion.div>

            {events.length === 0 ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 }}
              >
                <GlassmorphismCard className="text-center py-16">
                  <motion.div
                    animate={{ 
                      rotate: [0, 10, -10, 0],
                      scale: [1, 1.1, 1]
                    }}
                    transition={{ 
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                    className="text-6xl mb-4"
                  >
                    🎭
                  </motion.div>
                  <p className="text-gray-300 text-lg">
                    {searchTerm ? "No events found matching your search." : "No events available at the moment."}
                  </p>
                </GlassmorphismCard>
              </motion.div>
            ) : (
              <motion.div 
                className="grid gap-8 md:grid-cols-2 lg:grid-cols-3"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.1 }}
              >
                {events.map((event, index) => (
                  <AnimatedEventCard
                    key={event._id}
                    event={event}
                    isOrganizer={false}
                    index={index}
                  />
                ))}
              </motion.div>
            )}
          </motion.div>
        )}

        {activeTab === "registrations" && (
          <motion.div
            key="registrations"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <MyRegistrations />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
