import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useMutation, useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { Id } from "../../convex/_generated/dataModel";
import { toast } from "sonner";
import EventDetails from "./EventDetails";
import GlassmorphismCard from "./GlassmorphismCard";
import NeonButton from "./NeonButton";
import HolographicCard from "./HolographicCard";

interface AnimatedEventCardProps {
  event: {
    _id: Id<"events">;
    title: string;
    description: string;
    date: string;
    time: string;
    location: string;
    price: number;
    maxParticipants: number;
    status: "draft" | "published" | "cancelled";
    organizerId: Id<"users">;
  };
  isOrganizer: boolean;
  onViewRegistrations?: () => void;
  index: number;
}

export default function AnimatedEventCard({ 
  event, 
  isOrganizer, 
  onViewRegistrations,
  index 
}: AnimatedEventCardProps) {
  const [showDetails, setShowDetails] = useState(false);
  const [isRegistering, setIsRegistering] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  
  const updateEvent = useMutation(api.events.updateEvent);
  const registerForEvent = useMutation(api.registrations.registerForEvent);
  const registrationStatus = useQuery(api.registrations.getRegistrationStatus, 
    !isOrganizer ? { eventId: event._id } : "skip"
  );

  const handlePublish = async () => {
    try {
      await updateEvent({
        eventId: event._id,
        status: "published",
      });
      toast.success("Event published successfully!");
    } catch (error) {
      toast.error("Failed to publish event");
    }
  };

  const handleRegister = async () => {
    setIsRegistering(true);
    try {
      await registerForEvent({ eventId: event._id });
      toast.success("Registered successfully! Please upload payment screenshot.");
    } catch (error: any) {
      toast.error(error.message || "Failed to register");
    } finally {
      setIsRegistering(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "draft": return "from-yellow-400 to-orange-500";
      case "published": return "from-green-400 to-emerald-500";
      case "cancelled": return "from-red-400 to-pink-500";
      default: return "from-gray-400 to-gray-500";
    }
  };

  const getPaymentStatusColor = (status: string) => {
    switch (status) {
      case "pending": return "from-yellow-400 to-orange-500";
      case "verified": return "from-green-400 to-emerald-500";
      case "rejected": return "from-red-400 to-pink-500";
      default: return "from-gray-400 to-gray-500";
    }
  };

  if (showDetails) {
    return (
      <AnimatePresence>
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
        >
          <EventDetails
            event={event}
            onBack={() => setShowDetails(false)}
            isOrganizer={isOrganizer}
          />
        </motion.div>
      </AnimatePresence>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 50, rotateX: -15 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{ 
        delay: index * 0.1,
        type: "spring", 
        stiffness: 100, 
        damping: 20 
      }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
    >
      <HolographicCard className="h-full">
        <GlassmorphismCard className="p-6 h-full backdrop-blur-2xl bg-white/5 border-white/10">
          {/* Floating status badge */}
          <motion.div
            className="absolute -top-2 -right-2 z-20"
            animate={{ 
              y: [0, -5, 0],
              rotate: [0, 5, -5, 0]
            }}
            transition={{ 
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <div className={`px-3 py-1 rounded-full text-xs font-bold text-white bg-gradient-to-r ${getStatusColor(event.status)} shadow-lg`}>
              {event.status.toUpperCase()}
            </div>
          </motion.div>

          {/* Glowing title */}
          <motion.h3 
            className="text-xl font-bold text-white mb-3 line-clamp-2"
            animate={isHovered ? {
              textShadow: "0 0 20px rgba(59, 130, 246, 0.8)"
            } : {}}
          >
            {event.title}
          </motion.h3>
          
          <motion.p 
            className="text-gray-300 mb-4 line-clamp-3"
            initial={{ opacity: 0.7 }}
            animate={{ opacity: isHovered ? 1 : 0.7 }}
          >
            {event.description}
          </motion.p>
          
          {/* Animated info cards */}
          <div className="space-y-3 mb-4">
            {[
              { icon: "📅", text: `${event.date} at ${event.time}` },
              { icon: "📍", text: event.location },
              { icon: "💰", text: `₹${event.price}` },
              { icon: "👥", text: `Max ${event.maxParticipants} participants` }
            ].map((item, i) => (
              <motion.div
                key={i}
                className="flex items-center text-sm text-gray-300 bg-white/5 rounded-lg p-2 backdrop-blur-sm"
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: index * 0.1 + i * 0.05 }}
                whileHover={{ 
                  x: 5,
                  backgroundColor: "rgba(255, 255, 255, 0.1)"
                }}
              >
                <span className="mr-2 text-lg">{item.icon}</span>
                {item.text}
              </motion.div>
            ))}
          </div>

          {/* Payment status for participants */}
          {!isOrganizer && registrationStatus && (
            <motion.div 
              className="mb-4"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 400, damping: 25 }}
            >
              <div className={`px-3 py-1 rounded-full text-xs font-bold text-white bg-gradient-to-r ${getPaymentStatusColor(registrationStatus.paymentStatus)} inline-block`}>
                Payment: {registrationStatus.paymentStatus.toUpperCase()}
              </div>
            </motion.div>
          )}
          
          {/* Action buttons */}
          <div className="flex gap-3 mt-auto">
            <motion.div className="flex-1">
              <NeonButton
                onClick={() => setShowDetails(true)}
                variant="secondary"
                className="w-full"
              >
                View Details
              </NeonButton>
            </motion.div>
            
            {isOrganizer ? (
              <>
                {event.status === "draft" && (
                  <NeonButton
                    onClick={handlePublish}
                    variant="success"
                  >
                    Publish
                  </NeonButton>
                )}
                {onViewRegistrations && (
                  <NeonButton
                    onClick={onViewRegistrations}
                    variant="primary"
                  >
                    Registrations
                  </NeonButton>
                )}
              </>
            ) : (
              <>
                {!registrationStatus && event.status === "published" && (
                  <NeonButton
                    onClick={handleRegister}
                    disabled={isRegistering}
                    variant="primary"
                  >
                    {isRegistering ? "Registering..." : "Register"}
                  </NeonButton>
                )}
              </>
            )}
          </div>

          {/* Particle effect on hover */}
          <AnimatePresence>
            {isHovered && (
              <div className="absolute inset-0 pointer-events-none">
                {Array.from({ length: 6 }).map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-1 h-1 bg-blue-400 rounded-full"
                    initial={{ 
                      x: Math.random() * 300,
                      y: Math.random() * 200,
                      opacity: 0 
                    }}
                    animate={{ 
                      y: -50,
                      opacity: [0, 1, 0],
                      scale: [0, 1, 0]
                    }}
                    exit={{ opacity: 0 }}
                    transition={{ 
                      duration: 2,
                      repeat: Infinity,
                      delay: i * 0.2
                    }}
                  />
                ))}
              </div>
            )}
          </AnimatePresence>
        </GlassmorphismCard>
      </HolographicCard>
    </motion.div>
  );
}
