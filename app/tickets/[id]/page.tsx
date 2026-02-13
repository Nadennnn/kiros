"use client";

import { useTicket, useUpdateTicket } from "@/lib/queries";
import { useState, use } from "react";
import { useRouter } from "next/navigation";
import {
  Loader2,
  AlertCircle,
  ArrowLeft,
  CheckCircle,
  Edit2,
  Save,
} from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { TicketStatus } from "@/types/ticket";
import {
  getUrgencyColor,
  getStatusIcon,
  getStatusColor,
} from "@/components/TicketCard";

export default function TicketDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const router = useRouter();
  const resolvedParams = use(params);
  const ticketId = parseInt(resolvedParams.id);

  const { data: ticket, isLoading, isError, error } = useTicket(ticketId);
  const updateTicket = useUpdateTicket(ticketId);

  const [isEditing, setIsEditing] = useState(false);
  const [editedDraft, setEditedDraft] = useState("");

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="bg-white rounded-lg shadow-md p-10 flex flex-col items-center">
          <Loader2 className="w-10 h-10 text-blue-500 animate-spin mb-4" />
          <p className="text-gray-600">Loading ticket details...</p>
        </div>
      </div>
    );
  }

  if (isError || !ticket) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
        <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-md p-10">
          <div className="flex items-center gap-3 text-red-600 mb-4">
            <AlertCircle className="w-6 h-6" />
            <h2 className="text-lg font-semibold">Error Loading Ticket</h2>
          </div>
          <p className="text-gray-700 mb-4">
            {error instanceof Error ? error.message : "Ticket not found"}
          </p>
          <button
            onClick={() => router.push("/")}
            className="text-blue-600 hover:text-blue-800 font-medium"
          >
            ← Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  const handleSaveDraft = async () => {
    try {
      await updateTicket.mutateAsync({ ai_draft: editedDraft });
      setIsEditing(false);
    } catch (error) {
      console.error("Error saving draft:", error);
      alert("Failed to save draft");
    }
  };

  const handleResolve = async () => {
    if (!confirm("Mark this ticket as resolved?")) return;

    try {
      await updateTicket.mutateAsync({ status: TicketStatus.RESOLVED });
      alert("Ticket marked as resolved!");
    } catch (error) {
      console.error("Error resolving ticket:", error);
      alert("Failed to resolve ticket");
    }
  };

  const timeAgo = formatDistanceToNow(new Date(ticket.created_at), {
    addSuffix: true,
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <button
            onClick={() => router.push("/")}
            className="flex items-center gap-2 text-blue-600 hover:text-blue-800 font-medium mb-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </button>
          <h1 className="text-3xl font-bold text-gray-900">
            Ticket #{ticket.id}
          </h1>
          <p className="text-sm text-gray-600 mt-1">Created {timeAgo}</p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-6">
          {/* Status & Badges */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">
              Ticket Information
            </h2>
            <div className="flex items-center gap-3 flex-wrap">
              <span
                className={`px-4 py-2 rounded-md text-sm font-medium border flex items-center gap-2 ${getStatusColor(
                  ticket.status as TicketStatus
                )}`}
              >
                {getStatusIcon(ticket.status as TicketStatus)}
                {ticket.status.toUpperCase()}
              </span>

              {ticket.category && (
                <span className="px-4 py-2 rounded-md text-sm font-medium bg-indigo-100 text-indigo-700 border border-indigo-300">
                  {ticket.category}
                </span>
              )}

              {ticket.urgency && (
                <span
                  className={`px-4 py-2 rounded-md text-sm font-bold ${getUrgencyColor(
                    ticket.urgency
                  )}`}
                >
                  {ticket.urgency} Urgency
                </span>
              )}

              {ticket.sentiment_score && (
                <span className="px-4 py-2 rounded-md text-sm font-medium bg-gray-100 text-gray-700 border border-gray-300">
                  Sentiment Score: {ticket.sentiment_score}/10
                </span>
              )}
            </div>
          </div>

          {/* Original Complaint */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-lg font-semibold text-gray-800 mb-3">
              Customer Complaint
            </h2>
            <p className="text-gray-700 whitespace-pre-wrap leading-relaxed">
              {ticket.content}
            </p>
          </div>

          {/* AI Draft Response */}
          {ticket.ai_draft ? (
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-800">
                  AI-Generated Draft Response
                </h2>
                {!isEditing && (
                  <button
                    onClick={() => {
                      setEditedDraft(ticket.ai_draft || "");
                      setIsEditing(true);
                    }}
                    className="flex items-center gap-2 text-blue-600 hover:text-blue-800 font-medium text-sm"
                  >
                    <Edit2 className="w-4 h-4" />
                    Edit Draft
                  </button>
                )}
              </div>

              {isEditing ? (
                <div>
                  <textarea
                    value={editedDraft}
                    onChange={(e) => setEditedDraft(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                    rows={10}
                  />
                  <div className="flex gap-3 mt-4">
                    <button
                      onClick={handleSaveDraft}
                      disabled={updateTicket.isPending}
                      className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
                    >
                      {updateTicket.isPending ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <Save className="w-4 h-4" />
                      )}
                      Save Draft
                    </button>
                    <button
                      onClick={() => setIsEditing(false)}
                      className="bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold py-2 px-4 rounded-lg transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <p className="text-gray-700 whitespace-pre-wrap leading-relaxed bg-blue-50 p-4 rounded-lg border border-blue-200">
                  {ticket.ai_draft}
                </p>
              )}
            </div>
          ) : (
            ticket.status === TicketStatus.PROCESSING && (
              <div className="bg-white rounded-lg shadow-md p-10 flex flex-col items-center">
                <Loader2 className="w-10 h-10 text-blue-500 animate-spin mb-4" />
                <p className="text-gray-600">
                  AI is analyzing this ticket...
                </p>
                <p className="text-sm text-gray-500 mt-2">
                  This usually takes 5-10 seconds
                </p>
              </div>
            )
          )}

          {/* Error Message */}
          {ticket.error_message && (
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center gap-3 text-red-600 mb-2">
                <AlertCircle className="w-5 h-5" />
                <h2 className="text-lg font-semibold">Processing Error</h2>
              </div>
              <p className="text-gray-700">{ticket.error_message}</p>
            </div>
          )}

          {/* Resolve Button */}
          {ticket.status !== TicketStatus.RESOLVED &&
            ticket.status !== TicketStatus.ERROR && (
              <div className="bg-white rounded-lg shadow-md p-6">
                <button
                  onClick={handleResolve}
                  disabled={updateTicket.isPending}
                  className="w-full bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white font-semibold py-3 px-6 rounded-lg flex items-center justify-center gap-2 transition-colors"
                >
                  {updateTicket.isPending ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <CheckCircle className="w-5 h-5" />
                  )}
                  Mark as Resolved
                </button>
              </div>
            )}
        </div>
      </main>
    </div>
  );
}

