"use server";

import { supabase } from "@/lib/supabase";

export type ReportInput = {
  encounter_type: string;
  latitude: number | null;
  longitude: number | null;
  location_text: string | null;
  photo_url: string | null;
  involved_mobility_aid: string | null;
  notes: string | null;
  email: string | null;
  email_consent: boolean;
};

export async function submitReport(input: ReportInput) {
  // Light server-side validation. The form already validates, but never trust the client.
  const validTypes = [
    "just_saw",
    "blocked_path",
    "near_miss",
    "collision",
    "received_delivery",
    "other",
  ];
  if (!validTypes.includes(input.encounter_type)) {
    return { error: "Invalid encounter type" };
  }

  const validMobilityAid = ["yes", "no", "unknown", null];
  if (!validMobilityAid.includes(input.involved_mobility_aid)) {
    return { error: "Invalid mobility aid value" };
  }

  // Trim text fields and cap length defensively
  const trimmed = {
    ...input,
    location_text: input.location_text?.slice(0, 500) ?? null,
    notes: input.notes?.slice(0, 2000) ?? null,
    email: input.email?.slice(0, 320) ?? null,
  };

  const { error } = await supabase.from("reports").insert(trimmed);

  if (error) {
    console.error("submitReport error:", error);
    return { error: "Could not save report. Please try again." };
  }

  return { error: null };
}
