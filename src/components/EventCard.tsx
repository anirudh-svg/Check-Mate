import { useState } from "react";
import { useMutation, useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { Id } from "../../convex/_generated/dataModel";
import { toast } from "sonner";
import EventDetails from "./EventDetails";

interface EventCardProps {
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
}

export default function EventCard({ event, isOrganizer, onViewRegistrations }: EventCardProps) {
  const [showDetails, setShowDetails] = useState(false);
  const [isRegistering, setIsRegistering] = useState(false);
  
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
      case "draft": return "bg-yellow-100 text-yellow-800";
      case "published": return "bg-green-100 text-green-800";
      case "cancelled": return "bg-red-100 text-red-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getPaymentStatusColor = (status: string) => {
    switch (status) {
      case "pending": return "bg-yellow-100 text-yellow-800";
      case "verified": return "bg-green-100 text-green-800";
      case "rejected": return "bg-red-100 text-red-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  if (showDetails) {
    return (
      <EventDetails
        event={event}
        onBack={() => setShowDetails(false)}
        isOrganizer={isOrganizer}
      />
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
      <div className="flex justify-between items-start mb-3">
        <h3 className="text-xl font-semibold text-gray-900 line-clamp-2">
          {event.title}
        </h3>
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(event.status)}`}>
          {event.status}
        </span>
      </div>
      
      <p className="text-gray-600 mb-4 line-clamp-3">{event.description}</p>
      
      <div className="space-y-2 text-sm text-gray-500 mb-4">
        <div>📅 {event.date} at {event.time}</div>
        <div>📍 {event.location}</div>
        <div>💰 ₹{event.price}</div>
        <div>👥 Max {event.maxParticipants} participants</div>
      </div>

      {!isOrganizer && registrationStatus && (
        <div className="mb-4">
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPaymentStatusColor(registrationStatus.paymentStatus)}`}>
            Payment: {registrationStatus.paymentStatus}
          </span>
        </div>
      )}
      
      <div className="flex gap-2">
        <button
          onClick={() => setShowDetails(true)}
          className="flex-1 bg-gray-100 text-gray-700 py-2 px-4 rounded-md hover:bg-gray-200 transition-colors"
        >
          View Details
        </button>
        
        {isOrganizer ? (
          <>
            {event.status === "draft" && (
              <button
                onClick={handlePublish}
                className="bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 transition-colors"
              >
                Publish
              </button>
            )}
            {onViewRegistrations && (
              <button
                onClick={onViewRegistrations}
                className="bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors"
              >
                Registrations
              </button>
            )}
          </>
        ) : (
          <>
            {!registrationStatus && event.status === "published" && (
              <button
                onClick={handleRegister}
                disabled={isRegistering}
                className="bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {isRegistering ? "Registering..." : "Register"}
              </button>
            )}
          </>
        )}
      </div>
    </div>
  );
}
