import type { Role } from "@/lib/constants";

export type NavItem = { href: string; label: string; roles: Role[]; icon: string };

// To add a new module (e.g. Finance): create src/app/(app)/finance/page.tsx
// and add ONE entry here. The sidebar and role access pick it up automatically.
export const NAV: NavItem[] = [
  { href: "/dashboard", label: "Dashboard", roles: ["ADMIN", "MANAGER", "WORKER"], icon: "▦" },
  { href: "/crops", label: "Crops", roles: ["ADMIN", "MANAGER"], icon: "🌾" },
  { href: "/livestock", label: "Livestock", roles: ["ADMIN", "MANAGER"], icon: "🐄" },
  { href: "/employees", label: "Employees", roles: ["ADMIN"], icon: "👥" },
  { href: "/tasks", label: "Tasks", roles: ["ADMIN", "MANAGER", "WORKER"], icon: "✔" },
  { href: "/users", label: "User accounts", roles: ["ADMIN"], icon: "🔑" },
  { href: "/notifications", label: "Notifications", roles: ["ADMIN", "MANAGER", "WORKER"], icon: "🔔" },
];
