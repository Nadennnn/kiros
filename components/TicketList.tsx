"use client";

import { useTickets } from "@/lib/queries";
import TicketCard from "./TicketCard";
import { Loader2, AlertCircle } from "lucide-react";

export default function TicketList() {
  const { data: tickets, isLoading, isError, error } = useTickets();

  if (isLoading) {
    return (
      <div className="bg-white rounded-lg shadow-md p-10 flex flex-col items-center justify-center">
        <Loader2 className="w-10 h-10 text-blue-500 animate-spin mb-4" />
        <p className="text-gray-600">Loading tickets...</p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="bg-white rounded-lg shadow-md p-10">
        <div className="flex items-center gap-3 text-red-600 mb-2">
          <AlertCircle className="w-6 h-6" />
          <h3 className="text-lg font-semibold">Error Loading Tickets</h3>
        </div>
        <p className="text-gray-700">
          {error instanceof Error ? error.message : "An error occurred"}
        </p>
        <p className="text-sm text-gray-500 mt-2">
          Make sure the backend server is running at http://localhost:8000
        </p>
      </div>
    );
  }

  if (!tickets || tickets.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-md p-10 text-center">
        <p className="text-gray-500 text-lg">
          No tickets yet. Submit your first support ticket above!
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Support Tickets</h2>
        <span className="text-sm text-gray-500">
          {tickets.length} {tickets.length === 1 ? "ticket" : "tickets"}
        </span>
      </div>

      <div className="space-y-4">
        {tickets.map((ticket) => (
          <TicketCard key={ticket.id} ticket={ticket} />
        ))}
      </div>
    </div>
  );
}
