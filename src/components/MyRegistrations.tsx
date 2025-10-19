import { useState, useRef } from "react";
import { useQuery, useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { Id } from "../../convex/_generated/dataModel";
import { toast } from "sonner";

export default function MyRegistrations() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploadingFor, setUploadingFor] = useState<string | null>(null);
  const fileInput = useRef<HTMLInputElement>(null);
  
  const registrations = useQuery(api.registrations.getMyRegistrations);
  const generateUploadUrl = useMutation(api.events.generateUploadUrl);
  const uploadPaymentScreenshot = useMutation(api.registrations.uploadPaymentScreenshot);

  const handleFileUpload = async (registrationId: Id<"registrations">) => {
    if (!selectedFile) return;

    setUploadingFor(registrationId);
    try {
      const postUrl = await generateUploadUrl();
      const result = await fetch(postUrl, {
        method: "POST",
        headers: { "Content-Type": selectedFile.type },
        body: selectedFile,
      });
      
      const json = await result.json();
      if (!result.ok) {
        throw new Error(`Upload failed: ${JSON.stringify(json)}`);
      }
      
      const { storageId } = json;
      await uploadPaymentScreenshot({
        registrationId,
        paymentScreenshotId: storageId,
      });
      
      toast.success("Payment screenshot uploaded successfully!");
      setSelectedFile(null);
      if (fileInput.current) {
        fileInput.current.value = "";
      }
    } catch (error) {
      toast.error("Failed to upload payment screenshot");
      console.error(error);
    } finally {
      setUploadingFor(null);
    }
  };

  if (registrations === undefined) {
    return (
      <div className="flex justify-center items-center min-h-[200px]">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (registrations.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 mb-4">You haven't registered for any events yet.</p>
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
      <h2 className="text-2xl font-bold text-gray-900">My Registrations</h2>
      
      <div className="grid gap-6">
        {registrations.map((registration) => (
          <div key={registration._id} className="bg-white rounded-lg shadow-md p-6">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-xl font-semibold text-gray-900">
                  {registration.event?.title}
                </h3>
                <p className="text-gray-600">
                  {registration.event?.date} at {registration.event?.time}
                </p>
                <p className="text-gray-600">📍 {registration.event?.location}</p>
                <p className="text-gray-600">💰 ₹{registration.event?.price}</p>
              </div>
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${getPaymentStatusColor(registration.paymentStatus)}`}>
                {registration.paymentStatus}
              </span>
            </div>

            {registration.paymentStatus === "pending" && !registration.paymentScreenshotId && (
              <div className="border-t pt-4">
                <h4 className="font-medium text-gray-900 mb-2">Upload Payment Screenshot</h4>
                <div className="space-y-2">
                  <input
                    type="file"
                    accept="image/*"
                    ref={fileInput}
                    onChange={(e) => setSelectedFile(e.target.files?.[0] || null)}
                    className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-medium file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                  />
                  <button
                    onClick={() => handleFileUpload(registration._id)}
                    disabled={!selectedFile || uploadingFor === registration._id}
                    className="bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    {uploadingFor === registration._id ? "Uploading..." : "Upload Screenshot"}
                  </button>
                </div>
              </div>
            )}

            {registration.paymentScreenshotUrl && (
              <div className="border-t pt-4">
                <h4 className="font-medium text-gray-900 mb-2">Payment Screenshot</h4>
                <img
                  src={registration.paymentScreenshotUrl}
                  alt="Payment Screenshot"
                  className="w-48 h-48 object-contain border rounded-md"
                />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
