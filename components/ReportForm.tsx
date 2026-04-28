"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { submitReport } from "@/app/actions";
import { supabase, PHOTO_BUCKET } from "@/lib/supabase";

type EncounterType =
  | "just_saw"
  | "blocked_path"
  | "near_miss"
  | "collision"
  | "received_delivery"
  | "other";

type MobilityAid = "yes" | "no" | "unknown";

const ENCOUNTER_OPTIONS: { value: EncounterType; label: string; emoji: string }[] = [
  { value: "just_saw", label: "Just saw one", emoji: "👀" },
  { value: "blocked_path", label: "It got in my way", emoji: "🚧" },
  { value: "near_miss", label: "Close call — near-miss", emoji: "😬" },
  { value: "collision", label: "It hit me or someone", emoji: "💥" },
  { value: "received_delivery", label: "Received a delivery", emoji: "📦" },
  { value: "other", label: "Something else", emoji: "✨" },
];

const MOBILITY_OPTIONS: { value: MobilityAid; label: string }[] = [
  { value: "yes", label: "Yes" },
  { value: "no", label: "No" },
  { value: "unknown", label: "Don't know" },
];

export default function ReportForm() {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  // Form state
  const [encounterType, setEncounterType] = useState<EncounterType | "">("");
  const [latitude, setLatitude] = useState<number | null>(null);
  const [longitude, setLongitude] = useState<number | null>(null);
  const [locationText, setLocationText] = useState("");
  const [photo, setPhoto] = useState<File | null>(null);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [mobilityAid, setMobilityAid] = useState<MobilityAid | "">("");
  const [notes, setNotes] = useState("");
  const [email, setEmail] = useState("");
  const [emailConsent, setEmailConsent] = useState(false);

  // UI state
  const [gpsStatus, setGpsStatus] = useState<
    "idle" | "loading" | "captured" | "denied"
  >("idle");
  const [error, setError] = useState<string | null>(null);

  const captureLocation = () => {
    if (!navigator.geolocation) {
      setGpsStatus("denied");
      return;
    }
    setGpsStatus("loading");
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLatitude(position.coords.latitude);
        setLongitude(position.coords.longitude);
        setGpsStatus("captured");
      },
      () => setGpsStatus("denied"),
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
    );
  };

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 10 * 1024 * 1024) {
      setError("Photo must be smaller than 10MB.");
      return;
    }
    setPhoto(file);
    setPhotoPreview(URL.createObjectURL(file));
    setError(null);
  };

  const clearPhoto = () => {
    setPhoto(null);
    if (photoPreview) URL.revokeObjectURL(photoPreview);
    setPhotoPreview(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!encounterType) {
      setError("Pick what happened first — that's the only required field.");
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    if (emailConsent && !email) {
      setError("If you want updates, we need an email address.");
      return;
    }

    startTransition(async () => {
      let photoPath: string | null = null;

      // Upload photo directly to Supabase Storage if present
      if (photo) {
        const ext = photo.name.split(".").pop()?.toLowerCase() || "jpg";
        const fileName = `${Date.now()}-${Math.random()
          .toString(36)
          .slice(2, 10)}.${ext}`;

        const { data, error: uploadError } = await supabase.storage
          .from(PHOTO_BUCKET)
          .upload(fileName, photo, {
            cacheControl: "3600",
            upsert: false,
            contentType: photo.type,
          });

        if (uploadError) {
          console.error("Photo upload error:", uploadError);
          setError(
            "Photo upload didn't work. You can submit without the photo, or try again."
          );
          return;
        }

        photoPath = data.path;
      }

      // Insert the report row via server action
      const result = await submitReport({
        encounter_type: encounterType,
        latitude,
        longitude,
        location_text: locationText.trim() || null,
        photo_url: photoPath,
        involved_mobility_aid: mobilityAid || null,
        notes: notes.trim() || null,
        email: emailConsent ? email.trim() : null,
        email_consent: emailConsent,
      });

      if (result.error) {
        setError(result.error);
        return;
      }

      router.push("/thanks");
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 sm:space-y-8">
      {/* Question 1: What happened */}
      <section className="question-card">
        <SectionLabel number={1} required>
          What did you see?
        </SectionLabel>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {ENCOUNTER_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => setEncounterType(opt.value)}
              className={`option-button ${
                encounterType === opt.value ? "option-button-selected" : ""
              }`}
            >
              <span className="mr-2">{opt.emoji}</span>
              {opt.label}
            </button>
          ))}
        </div>
      </section>

      {/* Question 2: Where */}
      <section className="question-card">
        <SectionLabel number={2}>Where did this happen?</SectionLabel>
        <div className="space-y-4">
          {gpsStatus === "captured" && latitude !== null && longitude !== null ? (
            <div className="flex items-center gap-3 p-4 bg-brand-yellow-soft/40 rounded-xl">
              <span className="text-2xl">📍</span>
              <div className="text-sm">
                <p className="font-medium">Location captured</p>
                <p className="text-brand-brown-mid font-mono text-xs">
                  {latitude.toFixed(5)}, {longitude.toFixed(5)}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setLatitude(null);
                  setLongitude(null);
                  setGpsStatus("idle");
                }}
                className="ml-auto text-sm text-brand-orange underline underline-offset-2"
              >
                Clear
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={captureLocation}
              disabled={gpsStatus === "loading"}
              className="option-button flex items-center gap-3"
            >
              <span className="text-2xl">📍</span>
              <span>
                {gpsStatus === "loading"
                  ? "Getting your location..."
                  : gpsStatus === "denied"
                  ? "Couldn't get location — type the address below"
                  : "Use my current location"}
              </span>
            </button>
          )}

          <div>
            <label className="block text-sm text-brand-brown-mid mb-2">
              Or describe where (cross streets, neighborhood, etc.)
            </label>
            <input
              type="text"
              value={locationText}
              onChange={(e) => setLocationText(e.target.value)}
              placeholder="e.g., Westwood Blvd & Weyburn Ave"
              className="text-input"
              maxLength={500}
            />
          </div>
        </div>
      </section>

      {/* Question 3: Photo */}
      <section className="question-card">
        <SectionLabel number={3}>Got a photo?</SectionLabel>
        <p className="text-sm text-brand-brown-mid mb-4">
          Optional, but photos help us verify what happened. No faces of strangers,
          please.
        </p>

        {photoPreview ? (
          <div className="relative inline-block">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={photoPreview}
              alt="Your upload preview"
              className="rounded-xl max-h-64 shadow-soft"
            />
            <button
              type="button"
              onClick={clearPhoto}
              className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-brand-brown-dark text-white text-sm shadow-warm"
              aria-label="Remove photo"
            >
              ×
            </button>
          </div>
        ) : (
          <label className="option-button flex items-center gap-3 cursor-pointer">
            <span className="text-2xl">📸</span>
            <span>Add a photo</span>
            <input
              type="file"
              accept="image/jpeg,image/png,image/heic,image/webp"
              onChange={handlePhotoChange}
              className="hidden"
            />
          </label>
        )}
      </section>

      {/* Question 4: Mobility aid */}
      <section className="question-card">
        <SectionLabel number={4}>
          Did this involve someone using a wheelchair, scooter, walker, cane, or
          stroller?
        </SectionLabel>
        <div className="flex flex-wrap gap-3">
          {MOBILITY_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => setMobilityAid(opt.value)}
              className={`option-button flex-1 min-w-[100px] text-center ${
                mobilityAid === opt.value ? "option-button-selected" : ""
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </section>

      {/* Question 5: Notes */}
      <section className="question-card">
        <SectionLabel number={5}>Anything else worth knowing?</SectionLabel>
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="What surprised you? What should someone know?"
          className="text-input min-h-[120px] resize-y"
          maxLength={2000}
        />
      </section>

      {/* Question 6: Email opt-in */}
      <section className="question-card">
        <SectionLabel number={6}>Want updates? (optional)</SectionLabel>
        <div className="space-y-4">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="text-input"
            maxLength={320}
          />
          <label className="flex items-start gap-3 cursor-pointer text-sm text-brand-brown-mid">
            <input
              type="checkbox"
              checked={emailConsent}
              onChange={(e) => setEmailConsent(e.target.checked)}
              className="mt-1 w-5 h-5 rounded accent-brand-orange"
            />
            <span>
              Email me when there&rsquo;s news about Robot Reports. Unsubscribe
              anytime. We won&rsquo;t share your address.
            </span>
          </label>
        </div>
      </section>

      {/* Error */}
      {error && (
        <div className="p-4 rounded-xl bg-brand-orange/10 border-2 border-brand-orange/30 text-brand-brown-dark animate-fade-up">
          {error}
        </div>
      )}

      {/* Submit */}
      <button type="submit" disabled={isPending} className="submit-button">
        {isPending ? "Sending..." : "Send it →"}
      </button>

      <p className="text-xs text-center text-brand-brown-mid pt-2">
        By submitting, you agree your report may appear in a public, moderated
        database. We never publish your email.
      </p>
    </form>
  );
}

function SectionLabel({
  number,
  required,
  children,
}: {
  number: number;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="mb-5">
      <div className="flex items-baseline gap-3 mb-1">
        <span className="font-display text-2xl text-brand-orange tabular-nums">
          {String(number).padStart(2, "0")}
        </span>
        <h2 className="font-display text-xl sm:text-2xl text-brand-brown-dark leading-tight">
          {children}
          {required && (
            <span
              className="text-brand-orange ml-1"
              aria-label="required"
              title="Required"
            >
              *
            </span>
          )}
        </h2>
      </div>
    </div>
  );
}
