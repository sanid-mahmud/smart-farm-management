export const ROLES = ["ADMIN", "MANAGER", "WORKER"] as const;
export type Role = (typeof ROLES)[number];

export const CROP_STATUSES = ["Planned", "Growing", "Harvested"] as const;
export const HEALTH_STATUSES = ["Healthy", "Under Treatment", "Sick", "Quarantined"] as const;
export const TASK_STATUSES = ["PENDING", "COMPLETED"] as const;

export const SESSION_COOKIE = "session";
export const SESSION_MAX_AGE = 60 * 60 * 8; // 8 hours
