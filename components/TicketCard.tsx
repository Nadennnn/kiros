import { Ticket, TicketUrgency, TicketStatus } from "@/types/ticket";
import { formatDistanceToNow } from "date-fns";
import Link from "next/link";
import { AlertCircle, CheckCircle, Clock, Loader2 } from "lucide-react";

interface TicketCardProps {
  ticket: Ticket;
}

export function getUrgencyColor(urgency: TicketUrgency | null) {
  if (!urgency) return "bg-gray-200 text-gray-700";

  switch (urgency) {
    case TicketUrgency.HIGH:
      return "bg-red-500 text-white";
    case TicketUrgency.MEDIUM:
      return "bg-yellow-500 text-white";
    case TicketUrgency.LOW:
      return "bg-green-500 text-white";
    default:
      return "bg-gray-200 text-gray-700";
  }
}

export function getStatusIcon(status: TicketStatus) {
  switch (status) {
    case TicketStatus.PENDING:
      return <Clock className="w-4 h-4" />;
    case TicketStatus.PROCESSING:
      return <Loader2 className="w-4 h-4 animate-spin" />;
    case TicketStatus.PROCESSED:
      return <CheckCircle className="w-4 h-4" />;
    case TicketStatus.ERROR:
      return <AlertCircle className="w-4 h-4" />;
    case TicketStatus.RESOLVED:
      return <CheckCircle className="w-4 h-4" />;
  }
}

export function getStatusColor(status: TicketStatus) {
  switch (status) {
    case TicketStatus.PENDING:
      return "bg-gray-100 text-gray-700 border-gray-300";
    case TicketStatus.PROCESSING:
      return "bg-blue-100 text-blue-700 border-blue-300";
    case TicketStatus.PROCESSED:
      return "bg-green-100 text-green-700 border-green-300";
    case TicketStatus.ERROR:
      return "bg-red-100 text-red-700 border-red-300";
    case TicketStatus.RESOLVED:
      return "bg-purple-100 text-purple-700 border-purple-300";
  }
}

export default function TicketCard({ ticket }: TicketCardProps) {
  const timeAgo = formatDistanceToNow(new Date(ticket.created_at), {
    addSuffix: true,
  });

  return (
    <Link href={`/tickets/${ticket.id}`}>
      <div className="bg-white border border-gray-200 rounded-lg p-5 hover:shadow-lg transition-shadow cursor-pointer">
        {/* Header */}
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold text-gray-500">
              #{ticket.id}
            </span>
            <span className="text-xs text-gray-400">{timeAgo}</span>
          </div>

          {/* Urgency Badge */}
          {ticket.urgency && (
            <span
              className={`px-3 py-1 rounded-full text-xs font-bold ${getUrgencyColor(
                ticket.urgency
              )}`}
            >
              {ticket.urgency}
            </span>
          )}
        </div>

        {/* Content Preview */}
        <p className="text-gray-700 mb-3 line-clamp-2">{ticket.content}</p>

        {/* Footer */}
        <div className="flex items-center gap-2 flex-wrap">
          {/* Status Badge */}
          <span
            className={`px-3 py-1 rounded-md text-xs font-medium border flex items-center gap-1 ${getStatusColor(
              ticket.status as TicketStatus
            )}`}
          >
            {getStatusIcon(ticket.status as TicketStatus)}
            {ticket.status}
          </span>

          {/* Category Badge */}
          {ticket.category && (
            <span className="px-3 py-1 rounded-md text-xs font-medium bg-indigo-100 text-indigo-700 border border-indigo-300">
              {ticket.category}
            </span>
          )}

          {/* Sentiment Score */}
          {ticket.sentiment_score && (
            <span className="px-3 py-1 rounded-md text-xs font-medium bg-gray-100 text-gray-700 border border-gray-300">
              Sentiment: {ticket.sentiment_score}/10
            </span>
          )}
        </div>

        {/* Error Message */}
        {ticket.error_message && (
          <div className="mt-3 p-2 bg-red-50 border border-red-200 rounded text-xs text-red-700">
            Error: {ticket.error_message}
          </div>
        )}
      </div>
    </Link>
  );
}
