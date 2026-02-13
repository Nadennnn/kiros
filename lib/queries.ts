import {
    CreateTicketRequest,
    Ticket,
    TicketStatus,
    UpdateTicketRequest,
} from "@/types/ticket";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiClient } from "./api";

// Query keys for React Query
export const queryKeys = {
  tickets: ["tickets"] as const,
  ticket: (id: number) => ["tickets", id] as const,
};

// Fetch all tickets
export const useTickets = (statusFilter?: string, category?: string) => {
  return useQuery({
    queryKey: [...queryKeys.tickets, { statusFilter, category }],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (statusFilter) params.append("status_filter", statusFilter);
      if (category) params.append("category", category);

      const response = await apiClient.get<Ticket[]>(
        `/tickets?${params.toString()}`
      );
      return response.data;
    },
    // Poll every 5 seconds for real-time updates on pending/processing tickets
    refetchInterval: (query) => {
      const tickets = query.state.data;
      const hasActiveTasks = tickets?.some(
        (ticket) =>
          ticket.status === TicketStatus.PENDING ||
          ticket.status === TicketStatus.PROCESSING
      );
      return hasActiveTasks ? 5000 : false;
    },
  });
};

// Fetch single ticket
export const useTicket = (id: number) => {
  return useQuery({
    queryKey: queryKeys.ticket(id),
    queryFn: async () => {
      const response = await apiClient.get<Ticket>(`/tickets/${id}`);
      return response.data;
    },
    // Poll for updates if ticket is being processed
    refetchInterval: (query) => {
      const ticket = query.state.data;
      if (
        ticket?.status === TicketStatus.PENDING ||
        ticket?.status === TicketStatus.PROCESSING
      ) {
        return 3000; // Poll every 3 seconds
      }
      return false;
    },
  });
};

// Create new ticket
export const useCreateTicket = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: CreateTicketRequest) => {
      const response = await apiClient.post<Ticket>("/tickets", data);
      return response.data;
    },
    onSuccess: () => {
      // Invalidate tickets list to refetch
      queryClient.invalidateQueries({ queryKey: queryKeys.tickets });
    },
  });
};

// Update ticket
export const useUpdateTicket = (id: number) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: UpdateTicketRequest) => {
      const response = await apiClient.patch<Ticket>(`/tickets/${id}`, data);
      return response.data;
    },
    onSuccess: () => {
      // Invalidate both single ticket and tickets list
      queryClient.invalidateQueries({ queryKey: queryKeys.ticket(id) });
      queryClient.invalidateQueries({ queryKey: queryKeys.tickets });
    },
  });
};
