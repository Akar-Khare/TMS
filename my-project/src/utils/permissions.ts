// utils/permissions.ts
import type { Role } from "../types";

export const canCreateTicket = (role: Role | undefined) => {
  console.log(role)
  return  role === "user";
};

export const canEditTicket = (role?: Role) => {
  return  role === "developer" || role === "reviewer";
};

// export const canViewUsers = (role?: Role) => {
//   return role === "admin";
// };