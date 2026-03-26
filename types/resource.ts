export type Category =
  | "crisis"
  | "food"
  | "housing"
  | "healthcare"
  | "recovery"
  | "legal"
  | "employment"
  | "transportation"
  | "shelter"
  | "sober-living";

export type VerificationStatus =
  | "verified"    // Independently confirmed across 3+ sources
  | "updated"     // Partially confirmed (IRS/ProPublica match, low confidence)
  | "unreachable" // Could not reach org or confirm existence
  | "unverified"; // Community sourced — not yet independently verified

export type VerificationConfidence = "high" | "medium" | "low" | "none";

export interface Resource {
  id: string;
  name: string;
  category: Category;
  subcategories?: string[];
  description: string;
  address?: string;
  city?: string;
  state?: string;
  zip?: string;
  phone?: string;
  website?: string;
  email?: string;
  contactEmail?: string;
  hours?: string;
  services: string[];
  eligibility?: string[];
  notes?: string;
  lastVerified?: string;
  region?: "north" | "south" | "east" | "west" | "central";
  // Verification fields
  verificationStatus?: VerificationStatus;
  verificationConfidence?: VerificationConfidence;
  verificationNote?: string;
  verificationSources?: string[];
  websiteSource?: string;
}

export const categoryInfo: Record<
  Category,
  {
    name: string;
    description: string;
    color: string;
    icon: string;
  }
> = {
  crisis: {
    name: "Crisis Support",
    description: "988 Lifeline, crisis text, emergency services",
    color: "bg-red-600",
    icon: "🚨",
  },
  food: {
    name: "Food Assistance",
    description: "Meals, pantries, free fridges, SNAP help",
    color: "bg-emerald-600",
    icon: "🍽️",
  },
  housing: {
    name: "Housing & Shelter",
    description: "Emergency shelter, housing programs, rental assistance",
    color: "bg-indigo-600",
    icon: "🏠",
  },
  shelter: {
    name: "Emergency Shelter",
    description: "Overnight shelter, warming centers",
    color: "bg-indigo-600",
    icon: "🏠",
  },
  healthcare: {
    name: "Healthcare",
    description: "Medical, mental health, dental, prescriptions",
    color: "bg-sky-600",
    icon: "🏥",
  },
  recovery: {
    name: "Recovery",
    description: "Treatment, MAT, support groups, sober living",
    color: "bg-purple-600",
    icon: "💜",
  },
  "sober-living": {
    name: "Sober Living",
    description: "Recovery housing, sober living homes",
    color: "bg-purple-600",
    icon: "💜",
  },
  legal: {
    name: "Legal Aid",
    description: "Legal help, documents, advocacy",
    color: "bg-gray-600",
    icon: "⚖️",
  },
  employment: {
    name: "Employment",
    description: "Jobs, training, workforce development",
    color: "bg-fuchsia-600",
    icon: "💼",
  },
  transportation: {
    name: "Transportation",
    description: "Bus passes, rides, transit help",
    color: "bg-teal-600",
    icon: "🚌",
  },
};
