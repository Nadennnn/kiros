"use client";

import { useState } from "react";
import { useCreateTicket } from "@/lib/queries";
import { Loader2, Send } from "lucide-react";

export default function TicketForm() {
  const [content, setContent] = useState("");
  const createTicket = useCreateTicket();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!content.trim()) {
      alert("Please enter your complaint");
      return;
    }

    try {
      await createTicket.mutateAsync({ content });
      setContent("");
      alert("Ticket submitted successfully! AI is processing it now.");
    } catch (error) {
      console.error("Error creating ticket:", error);
      alert(
        error instanceof Error
          ? error.message
          : "Failed to create ticket. Please try again."
      );
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">
        Submit Support Ticket
      </h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label
            htmlFor="content"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            Describe your issue
          </label>
          <textarea
            id="content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
            rows={6}
            placeholder="Example: My billing is completely wrong. I was charged twice for the same subscription..."
            disabled={createTicket.isPending}
          />
        </div>

        <button
          type="submit"
          disabled={createTicket.isPending || !content.trim()}
          className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white font-semibold py-3 px-6 rounded-lg flex items-center justify-center gap-2 transition-colors"
        >
          {createTicket.isPending ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Submitting...
            </>
          ) : (
            <>
              <Send className="w-5 h-5" />
              Submit Ticket
            </>
          )}
        </button>
      </form>
    </div>
  );
}
