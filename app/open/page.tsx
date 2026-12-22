import type { Metadata } from "next";
import { StoreButtons } from "@/components/StoreButtons";

// Where /m/<mate> and /g/<group> links land when the app isn't installed (see next.config.ts).
export const metadata: Metadata = { title: "Open in BornMate", description: "Someone shared a BornMate profile or group with you.", robots: { index: false } };

export default function OpenInApp() {
  return (
    <main id="main" className="center-page">
      <div>
        <h1>Someone shared BornMate with you</h1>
        <p>Profiles and groups open in the app. Get BornMate, sign up with your birthday, then tap the link again.</p>
        <StoreButtons />
      </div>
    </main>
  );
}
