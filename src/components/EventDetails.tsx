import { useState, useRef } from "react";
import { useMutation, useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { Id } from "../../convex/_generated/dataModel";
import { toast } from "sonner";
import AnnouncementBoard from "./AnnouncementBoard";

interface EventDetailsProps {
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
    qrCodeImageId?: Id<"_storage">;
  };
  onBack: () => void;
  isOrganizer: boolean;
}

export default function EventDetails({ event, onBack, isOrganizer }: EventDetailsProps) {
  const [activeTab, setActiveTab] = useState<"details" | "announcements">("details");
  const [selectedQRFile, setSelectedQRFile] = useState<File | null>(null);
  const qrFileInput = useRef<HTMLInputElement>(null);
  
  const generateUploadUrl = useMutation(api.events.generateUploadUrl);
  const updateEvent = useMutation(api.events.updateEvent);
  const eventDetails = useQuery(api.events.getEventById, { eventId: event._id });

  const handleQRUpload = async () => {
    if (!selectedQRFile) return;

    try {
      const postUrl = await generateUploadUrl();
      const result = await fetch(postUrl, {
        method: "POST",
        headers: { "Content-Type": selectedQRFile.type },
        body: selectedQRFile,
      });
      
      const json = await result.json();
      if (!result.ok) {
        throw new Error(`Upload failed: ${JSON.stringify(json)}`);
      }
      
      const { storageId } = json;
      await updateEvent({
        eventId: event._id,
        qrCodeImageId: storageId,
      });
      
      toast.success("QR code uploaded successfully!");
      setSelectedQRFile(null);
      if (qrFileInput.current) {
        qrFileInput.current.value = "";
      }
    } catch (error) {
      toast.error("Failed to upload QR code");
      console.error(error);
    }
  };

  if (eventDetails === undefined) {
    return (
      <div className="flex justify-center items-center min-h-[200px]">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!eventDetails) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">Event not found.</p>
        <button
          onClick={onBack}
          className="mt-4 text-blue-600 hover:text-blue-800 font-medium"
        >
          ← Go Back
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-md">
      <div className="p-6 border-b">
        <button
          onClick={onBack}
          className="mb-4 text-blue-600 hover:text-blue-800 font-medium"
        >
          ← Back
        </button>
        
        <h1 className="text-3xl font-bold text-gray-900 mb-2">{eventDetails.title}</h1>
        <span className={`px-3 py-1 rounded-full text-sm font-medium ${
          eventDetails.status === "published" ? "bg-green-100 text-green-800" :
          eventDetails.status === "draft" ? "bg-yellow-100 text-yellow-800" :
          "bg-red-100 text-red-800"
        }`}>
          {eventDetails.status}
        </span>
      </div>

      <div className="flex border-b">
        <button
          onClick={() => setActiveTab("details")}
          className={`px-6 py-3 font-medium ${
            activeTab === "details"
              ? "text-blue-600 border-b-2 border-blue-600"
              : "text-gray-500 hover:text-gray-700"
          }`}
        >
          Event Details
        </button>
        <button
          onClick={() => setActiveTab("announcements")}
          className={`px-6 py-3 font-medium ${
            activeTab === "announcements"
              ? "text-blue-600 border-b-2 border-blue-600"
              : "text-gray-500 hover:text-gray-700"
          }`}
        >
          Announcements
        </button>
      </div>

      <div className="p-6">
        {activeTab === "details" && (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Description</h3>
              <p className="text-gray-700 whitespace-pre-wrap">{eventDetails.description}</p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <h4 className="font-medium text-gray-900">Date & Time</h4>
                  <p className="text-gray-600">{eventDetails.date} at {eventDetails.time}</p>
                </div>
                <div>
                  <h4 className="font-medium text-gray-900">Location</h4>
                  <p className="text-gray-600">{eventDetails.location}</p>
                </div>
                <div>
                  <h4 className="font-medium text-gray-900">Price</h4>
                  <p className="text-gray-600">₹{eventDetails.price}</p>
                </div>
                <div>
                  <h4 className="font-medium text-gray-900">Capacity</h4>
                  <p className="text-gray-600">{eventDetails.maxParticipants} participants</p>
                </div>
              </div>
              
              <div>
                <h4 className="font-medium text-gray-900 mb-2">Payment QR Code</h4>
                {eventDetails.qrCodeUrl ? (
                  <div className="space-y-2">
                    <img
                      src={eventDetails.qrCodeUrl}
                      alt="Payment QR Code"
                      className="w-48 h-48 object-contain border rounded-md"
                    />
                    {isOrganizer && (
                      <p className="text-sm text-gray-500">
                        Participants will use this QR code for payments
                      </p>
                    )}
                  </div>
                ) : isOrganizer ? (
                  <div className="space-y-2">
                    <input
                      type="file"
                      accept="image/*"
                      ref={qrFileInput}
                      onChange={(e) => setSelectedQRFile(e.target.files?.[0] || null)}
                      className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-medium file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                    />
                    <button
                      onClick={handleQRUpload}
                      disabled={!selectedQRFile}
                      className="bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                      Upload QR Code
                    </button>
                  </div>
                ) : (
                  <p className="text-gray-500">QR code not available yet</p>
                )}
              </div>
            </div>
          </div>
        )}
        
        {activeTab === "announcements" && (
          <AnnouncementBoard eventId={eventDetails._id} isOrganizer={isOrganizer} />
        )}
      </div>
    </div>
  );
}
