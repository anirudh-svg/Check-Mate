import { useState } from "react";
import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import OrganizerDashboard from "./OrganizerDashboard";
import ParticipantDashboard from "./ParticipantDashboard";

interface DashboardProps {
  userProfile: {
    role: "organizer" | "participant";
    name: string;
    phone?: string;
  };
}

export default function Dashboard({ userProfile }: DashboardProps) {
  const [activeTab, setActiveTab] = useState<"events" | "registrations">("events");

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Welcome back, {userProfile.name}!
        </h1>
        <p className="text-gray-600">
          {userProfile.role === "organizer" 
            ? "Manage your events and track registrations" 
            : "Discover and register for amazing events"}
        </p>
      </div>

      {userProfile.role === "organizer" ? (
        <OrganizerDashboard />
      ) : (
        <ParticipantDashboard />
      )}
    </div>
  );
}
