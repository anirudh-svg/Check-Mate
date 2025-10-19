import { useState } from "react";
import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { Id } from "../../convex/_generated/dataModel";
import EventForm from "./EventForm";
import AnimatedEventCard from "./AnimatedEventCard";
import RegistrationsList from "./RegistrationsList";
import NeonButton from "./NeonButton";
import GlassmorphismCard from "./GlassmorphismCard";
import { motion, AnimatePresence } from "framer-motion";

export default function OrganizerDashboard() {
  const [activeTab, setActiveTab] = useState<"events" | "create">("events");
  const [selectedEventId, setSelectedEventId] = useState<Id<"events"> | null>(null);
  
  const myEvents = useQuery(api.events.getMyEvents);

  if (myEvents === undefined) {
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

  if (selectedEventId) {
    return (
      <motion.div
        initial={{ opacity: 0, x: 100 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -100 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
      >
        <NeonButton
          onClick={() => setSelectedEventId(null)}
          variant="secondary"
          className="mb-6"
        >
          ← Back to Events
        </NeonButton>
        <RegistrationsList eventId={selectedEventId} />
      </motion.div>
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
          { key: "events", label: "My Events", icon: "🎯" },
          { key: "create", label: "Create Event", icon: "✨" }
        ].map((tab) => (
          <motion.button
            key={tab.key}
            onClick={() => setActiveTab(tab.key as "events" | "create")}
            className={`px-6 py-3 rounded-xl font-medium transition-all duration-300 flex items-center space-x-2 ${
              activeTab === tab.key
                ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/25"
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
            {myEvents.length === 0 ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 }}
              >
                <GlassmorphismCard className="text-center py-16">
                  <motion.div
                    animate={{ 
                      y: [0, -10, 0],
                      rotate: [0, 5, -5, 0]
                    }}
                    transition={{ 
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                    className="text-6xl mb-4"
                  >
                    🎪
                  </motion.div>
                  <p className="text-gray-300 mb-6 text-lg">You haven't created any events yet.</p>
                  <NeonButton
                    onClick={() => setActiveTab("create")}
                    variant="primary"
                  >
                    Create Your First Event
                  </NeonButton>
                </GlassmorphismCard>
              </motion.div>
            ) : (
              <motion.div 
                className="grid gap-8 md:grid-cols-2 lg:grid-cols-3"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.1 }}
              >
                {myEvents.map((event, index) => (
                  <AnimatedEventCard
                    key={event._id}
                    event={event}
                    isOrganizer={true}
                    onViewRegistrations={() => setSelectedEventId(event._id)}
                    index={index}
                  />
                ))}
              </motion.div>
            )}
          </motion.div>
        )}

        {activeTab === "create" && (
          <motion.div
            key="create"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <GlassmorphismCard>
              <div className="p-8">
                <EventForm onSuccess={() => setActiveTab("events")} />
              </div>
            </GlassmorphismCard>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
