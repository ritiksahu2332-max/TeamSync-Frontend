
import type { ComponentType } from "react";

// Transform filter options
export const transformOptions = (
  options: string[],
  iconMap?: Record<string, ComponentType<{ className?: string }>>
) =>
  options.map((value) => ({
    label: value
      .replace(/_/g, " ")
      .toLowerCase()
      .replace(/\b\w/g, (char) => char.toUpperCase()),

    value,

    icon: iconMap?.[value],
  }));

// Convert enum status to readable text
export const transformStatusEnum = (status: string): string => {
  return status.replace(/_/g, " ");
};

// Convert readable status to enum format
export const formatStatusToEnum = (status: string): string => {
  return status.toUpperCase().replace(/\s+/g, "_");
};

// Generate consistent avatar colors
export const getAvatarColor = (initials: string): string => {
  const colors = [
    "bg-red-500 text-white",
    "bg-blue-500 text-white",
    "bg-green-500 text-white",
    "bg-yellow-500 text-black",
    "bg-purple-500 text-white",
    "bg-pink-500 text-white",
    "bg-teal-500 text-white",
    "bg-orange-500 text-black",
    "bg-gray-500 text-white",
  ];

  const hash = initials
    .split("")
    .reduce((acc, char) => acc + char.charCodeAt(0), 0);

  return colors[hash % colors.length];
};

// Generate avatar fallback initials
export const getAvatarFallbackText = (name: string): string => {
  if (!name?.trim()) return "NA";

  const initials = name
    .trim()
    .split(/\s+/)
    .map((word) => word.charAt(0).toUpperCase())
    .join("")
    .slice(0, 2);

  return initials || "NA";
};
