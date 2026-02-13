import TicketForm from "@/components/TicketForm";
import TicketList from "@/components/TicketList";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <h1 className="text-3xl font-bold text-gray-900">
            AI Support Triage Hub
          </h1>
          <p className="mt-1 text-sm text-gray-600">
            Submit tickets and let AI analyze urgency, category, and draft
            responses
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column: Ticket Form */}
          <div>
            <TicketForm />
          </div>

          {/* Right Column: Ticket List */}
          <div>
            <TicketList />
          </div>
        </div>
      </main>
    </div>
  );
}

