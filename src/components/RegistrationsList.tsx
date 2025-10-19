import { useQuery, useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { Id } from "../../convex/_generated/dataModel";
import { toast } from "sonner";

interface RegistrationsListProps {
  eventId: Id<"events">;
}

export default function RegistrationsList({ eventId }: RegistrationsListProps) {
  const registrations = useQuery(api.registrations.getEventRegistrations, { eventId });
  const verifyPayment = useMutation(api.registrations.verifyPayment);

  const handleVerifyPayment = async (registrationId: Id<"registrations">, status: "verified" | "rejected") => {
    try {
      await verifyPayment({ registrationId, status });
      toast.success(`Payment ${status} successfully!`);
    } catch (error) {
      toast.error(`Failed to ${status} payment`);
      console.error(error);
    }
  };

  if (registrations === undefined) {
    return (
      <div className="flex justify-center items-center min-h-[200px]">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  const getPaymentStatusColor = (status: string) => {
    switch (status) {
      case "pending": return "bg-yellow-100 text-yellow-800";
      case "verified": return "bg-green-100 text-green-800";
      case "rejected": return "bg-red-100 text-red-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900">Event Registrations</h2>
      
      {registrations.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500">No registrations yet.</p>
        </div>
      ) : (
        <div className="grid gap-6">
          {registrations.map((registration) => (
            <div key={registration._id} className="bg-white rounded-lg shadow-md p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">
                    {registration.participant?.name || "Unknown Participant"}
                  </h3>
                  <p className="text-gray-600">
                    Registered: {new Date(registration.registrationDate).toLocaleDateString()}
                  </p>
                </div>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${getPaymentStatusColor(registration.paymentStatus)}`}>
                  {registration.paymentStatus}
                </span>
              </div>

              {registration.paymentScreenshotUrl && (
                <div className="border-t pt-4">
                  <h4 className="font-medium text-gray-900 mb-2">Payment Screenshot</h4>
                  <div className="flex items-start space-x-4">
                    <img
                      src={registration.paymentScreenshotUrl}
                      alt="Payment Screenshot"
                      className="w-48 h-48 object-contain border rounded-md"
                    />
                    
                    {registration.paymentStatus === "pending" && (
                      <div className="space-y-2">
                        <button
                          onClick={() => handleVerifyPayment(registration._id, "verified")}
                          className="block w-full bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 transition-colors"
                        >
                          Verify Payment
                        </button>
                        <button
                          onClick={() => handleVerifyPayment(registration._id, "rejected")}
                          className="block w-full bg-red-600 text-white py-2 px-4 rounded-md hover:bg-red-700 transition-colors"
                        >
                          Reject Payment
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              )}
              
              {!registration.paymentScreenshotUrl && registration.paymentStatus === "pending" && (
                <div className="border-t pt-4">
                  <p className="text-gray-500">Waiting for payment screenshot...</p>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
