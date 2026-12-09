/** Used by the /skills page (name + comfort level). */
export const skillGroups = [
  { name: "Mobile", items: [["Flutter", "Primary"], ["Dart", "Primary"], ["GetX", "Experienced"], ["Hive (offline storage)", "Experienced"], ["Animations & custom painting", "Experienced"], ["Localisation (EN / Kannada)", "Experienced"]] },
  { name: "Backend", items: [["Firebase", "Experienced"], ["Supabase", "Experienced"], ["REST APIs", "Experienced"], ["PostgreSQL", "Working Knowledge"], ["Realtime", "Working Knowledge"], ["Edge Functions", "Working Knowledge"]] },
  { name: "Product & Monetisation", items: [["RevenueCat", "Experienced"], ["Google AdMob", "Experienced"], ["Firebase Analytics", "Experienced"], ["Push notifications", "Experienced"], ["Play Console publishing", "Experienced"], ["ML Kit (on-device OCR)", "Working Knowledge"]] },
  { name: "Tools", items: [["Git / GitHub", "Experienced"], ["Android Studio", "Primary"], ["VS Code", "Primary"], ["Postman", "Experienced"], ["Figma", "Working Knowledge"], ["Next.js (admin dashboards)", "Working Knowledge"]] },
] as const;

/** Used by the home page stack section. */
export const stack = [
  {
    name: "Mobile",
    blurb: "Cross-platform apps with native feel.",
    items: ["Flutter", "Dart", "GetX", "Hive", "Animations", "Localisation"],
  },
  {
    name: "Backend & Cloud",
    blurb: "Auth, data, storage and server logic.",
    items: ["Firebase", "Supabase", "PostgreSQL", "REST APIs", "Realtime", "Edge Functions"],
  },
  {
    name: "Product & Monetisation",
    blurb: "Everything after the code compiles.",
    items: ["RevenueCat", "AdMob", "Firebase Analytics", "Push notifications", "Play Console", "ML Kit"],
  },
  {
    name: "Workflow",
    blurb: "Tools I use every day.",
    items: ["Git & GitHub", "Android Studio", "VS Code", "Postman", "Figma", "Next.js"],
  },
] as const;
