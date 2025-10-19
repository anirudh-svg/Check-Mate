import { useState } from "react";
import { useQuery, useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { Id } from "../../convex/_generated/dataModel";
import { toast } from "sonner";

interface AnnouncementBoardProps {
  eventId: Id<"events">;
  isOrganizer: boolean;
}

export default function AnnouncementBoard({ eventId, isOrganizer }: AnnouncementBoardProps) {
  const [newMessage, setNewMessage] = useState("");
  const [isSending, setIsSending] = useState(false);
  
  const announcements = useQuery(api.announcements.getEventAnnouncements, { eventId });
  const sendAnnouncement = useMutation(api.announcements.sendAnnouncement);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    setIsSending(true);
    try {
      await sendAnnouncement({
        eventId,
        message: newMessage.trim(),
      });
      setNewMessage("");
      toast.success("Announcement sent!");
    } catch (error: any) {
      toast.error(error.message || "Failed to send announcement");
    } finally {
      setIsSending(false);
    }
  };

  if (announcements === undefined) {
    return (
      <div className="flex justify-center items-center min-h-[200px]">
        <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {isOrganizer && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-center mb-2">
            <span className="text-blue-600 mr-2">📧</span>
            <span className="text-sm text-blue-700 font-medium">
              Email notifications will be sent to all verified participants
            </span>
          </div>
          <form onSubmit={handleSendMessage} className="space-y-2">
            <textarea
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              placeholder="Send an announcement to all participants..."
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              rows={3}
            />
            <button
              type="submit"
              disabled={!newMessage.trim() || isSending}
              className="bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {isSending ? "Sending..." : "Send Announcement"}
            </button>
          </form>
        </div>
      )}

      <div className="space-y-3">
        {announcements.length === 0 ? (
          <p className="text-gray-500 text-center py-8">
            No announcements yet.
          </p>
        ) : (
          announcements.map((announcement) => (
            <div key={announcement._id} className="bg-gray-50 rounded-lg p-4">
              <div className="flex justify-between items-start mb-2">
                <span className="font-medium text-gray-900">
                  {announcement.author?.name || "Organizer"}
                </span>
                <span className="text-sm text-gray-500">
                  {new Date(announcement.timestamp).toLocaleString()}
                </span>
              </div>
              <p className="text-gray-700 whitespace-pre-wrap">{announcement.message}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
