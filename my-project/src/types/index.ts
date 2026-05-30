export type Role = "reviewer" | "developer" | "user" | null;

export interface User {
  name: string | null
  role: Role;

}

export type TicketStatus = "open" | "inprogress" | "resolved" | "inreview" | "reviewed";

export type Priority = "LOW" | "MEDIUM" | "HIGH";

export interface Ticket {
  
  status: TicketStatus;
  ticketnum: string;
  priority: Priority;
  category: string;
  assignedto?: string;
  description: string;
  title:string;
}
export interface Comment {
  id: string;
  message: string;
  userId: string;
  createdAt: string;
}
export interface PaginatedTickets {
  data: Ticket[];
  total: number;
  page: number;
  totalPages: number;
}