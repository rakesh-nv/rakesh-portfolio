export type Screenshot = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type Project = {
  slug: "arrow-escape" | "nekar-okkoota-matrimony" | "quick-doc";
  name: string;
  category: string;
  /** One-line hook shown under the name on cards. */
  tagline: string;
  description: string;
  technologies: string[];
  features: string[];
  /** Brand colour of the app, used for subtle per-project tinting. */
  color: string;
  icon: string;
  /** "contain" for icons with transparent/white padding, "cover" for full-bleed icons. */
  iconFit: "cover" | "contain";
  screenshots: Screenshot[];
  /** Wide promotional image (store feature graphic / banner). */
  banner?: Screenshot;
  storeUrl?: string;
  platform: string;
  overview: string;
  problem: string;
  solution: string;
  contribution: string;
  challenges: string;
  lessons: string;
  architecture: string[];
  rating?: string;
  downloads?: string;
};

const phone = (src: string, alt: string, width = 1080, height = 1920): Screenshot => ({
  src,
  alt,
  width,
  height,
});

export const projects: Project[] = [
  {
    slug: "arrow-escape",
    name: "Arrow Escape",
    category: "Puzzle Game",
    tagline: "Tap. Slide. Escape.",
    description:
      "A minimalist logic puzzle: tap arrows in the right order to clear the maze. Solver-checked levels across 40 worlds, built entirely in Flutter.",
    technologies: ["Flutter", "Dart", "GetX", "Hive", "AdMob", "Firebase Analytics", "Play Games Services"],
    features: [
      "40 worlds of levels, each checked by a solver",
      "Picture puzzles: arrows fill shapes like cats, crowns and butterflies",
      "Hints, undo, restart and pinch-to-zoom on large boards",
      "Daily challenge with streaks and bonus coins",
      "43 collectible themes",
      "Plays fully offline with automatic progress saving",
    ],
    color: "#2F7CF6",
    icon: "/projects/arrow-escape/app-icon.png",
    iconFit: "cover",
    screenshots: [
      phone("/projects/arrow-escape/01_arrow_maze_puzzle.png", "Arrow Escape: arrow maze puzzle game with 1,000 levels, 40 worlds and offline play"),
      phone("/projects/arrow-escape/05_picture_puzzles.png", "Every maze is a picture: cat, crown, elephant and butterfly puzzles"),
      phone("/projects/arrow-escape/04_explore_40_worlds.png", "Explore 40 worlds on the adventure level map"),
      phone("/projects/arrow-escape/02_how_to_play.png", "How to play: tap a free arrow and it slides away along its path"),
      phone("/projects/arrow-escape/03_1000_levels.png", "1,000 levels from easy to expert, every level solvable"),
      phone("/projects/arrow-escape/06_play_offline.png", "Play offline, anytime, with hints and undo"),
      phone("/projects/arrow-escape/07_daily_challenge.png", "A new daily challenge puzzle every day with streaks and coins"),
      phone("/projects/arrow-escape/08_collect_43_themes.png", "Collect 43 themes and unlock new looks"),
    ],
    banner: {
      src: "/projects/arrow-escape/feature.png",
      alt: "Arrow Escape feature graphic: Find the path. Clear the board.",
      width: 1024,
      height: 500,
    },
    storeUrl: "https://play.google.com/store/apps/details?id=com.arrowescape.arrowescapegame",
    platform: "Android · Google Play",
    overview:
      "Arrow Escape is a portrait puzzle game about order. Every board is a maze of bent, winding arrows. An arrow can only slide off the board if the lane in front of its head is clear all the way to the edge, so players have to find the free arrows first and untangle the rest. Tapping a blocked arrow costs a life.",
    problem:
      "Puzzle games live or die on fairness. One unsolvable board or a sudden difficulty spike is enough for a player to quit, and a long campaign is far too large to design and test by hand.",
    solution:
      "Levels are generated procedurally from a seed inside shape masks, so each board forms a picture. A depth-first solver verifies that every generated level can be solved, and quality gates on board occupancy, arrow length and dependency depth control difficulty across the campaign. The same solver drives the in-game hint system.",
    contribution:
      "I designed and built the whole game: the rules engine, the level generator and solver, the board renderer with pinch-to-zoom, progression and the coin economy, themes, the daily challenge, ads and analytics, plus the Play Store listing and its screenshots.",
    challenges:
      "The hardest part was generating boards that look like a recognisable shape, are guaranteed to be solvable, and still feel progressively harder. Late-game boards get very large, so rendering, hit-testing and zooming had to stay smooth, and in-progress puzzles had to be saved reliably so players can resume exactly where they left off.",
    lessons:
      "Keeping the game core in plain Dart, with no Flutter widget dependencies, made the engine, solver and generator easy to test and reason about. I also learned how much polish a small puzzle needs: haptics, sound, animation timing and the store listing all shape how the game feels.",
    architecture: [
      "Flutter UI · GetX modules",
      "Game engine: rules, lives, undo",
      "Level generator + DFS solver",
      "Hive local persistence",
      "AdMob · Analytics · Play Games",
    ],
  },
  {
    slug: "nekar-okkoota-matrimony",
    name: "Nekar Okkoota Matrimony",
    category: "Matrimony App",
    tagline: "Find the right match, in English or ಕನ್ನಡ.",
    description:
      "A bilingual matrimony app for discovering verified profiles, sending interests and connecting with families, with a Pro membership powered by RevenueCat.",
    technologies: ["Flutter", "GetX", "Supabase", "RevenueCat", "Firebase", "Hive"],
    features: [
      "Profile creation with photos and partner preferences",
      "Personalised recommendations and verified members",
      "Search with detailed filters",
      "Send, receive and accept interests",
      "Pro membership through RevenueCat",
      "Full English and Kannada support, with light and dark themes",
      "Push notifications",
      "Separate web admin dashboard",
    ],
    color: "#8E1B3A",
    icon: "/projects/nekar-okkoota/icon.png",
    iconFit: "cover",
    screenshots: [
      phone("/projects/nekar-okkoota/discover.png", "Nekar Okkoota discover screen with verified members", 780, 1688),
      phone("/projects/nekar-okkoota/profile.png", "Nekar Okkoota member profile with match reasons", 780, 1688),
      phone("/projects/nekar-okkoota/discover-kannada.png", "Nekar Okkoota discover screen in Kannada", 720, 1560),
      phone("/projects/nekar-okkoota/discover-dark.png", "Nekar Okkoota discover screen in dark mode", 780, 1688),
    ],
    platform: "Android · Flutter",
    overview:
      "Nekar Okkoota Matrimony helps people and their families find a life partner. Members create a profile, set partner preferences, browse recommended and verified profiles, and send interests. A Pro membership unlocks contact details and starting a conversation on WhatsApp.",
    problem:
      "A matrimony app has to earn trust. Profiles need to feel genuine, contact details must stay private until a member chooses to share them, and the app has to feel natural to families who would rather read Kannada than English.",
    solution:
      "The Flutter app follows a layered GetX architecture (screens, controllers, repositories and services) on top of Supabase for authentication, Postgres, storage and realtime updates. RevenueCat manages the Pro subscription, and a Supabase Edge Function receives its webhooks so membership status stays in sync on the server. Every screen is translated into Kannada, and a test checks that the English and Kannada string sets match.",
    contribution:
      "I built the Flutter app end to end, designed the Supabase schema and migrations, wrote the Edge Functions for subscription webhooks, integrated RevenueCat, Firebase messaging and analytics, and built a separate Next.js admin dashboard for managing members.",
    challenges:
      "Keeping subscription state consistent between the store, RevenueCat and the database took careful webhook handling. Photo uploads needed client-side compression to keep storage costs and load times down, and Kannada strings often run longer than English, so layouts had to be designed for both languages.",
    lessons:
      "A clear separation between UI, controllers and repositories made a large app much easier to change. Building for two languages from the start is far cheaper than retrofitting it, and server-side verification is essential whenever payments unlock features.",
    architecture: [
      "Flutter app · GetX MVVM",
      "Controllers + repositories",
      "Supabase Auth · Postgres · Storage",
      "Edge Functions · RevenueCat webhooks",
      "Firebase messaging + analytics",
    ],
  },
  {
    slug: "quick-doc",
    name: "Quick Doc",
    category: "Document Utility App",
    tagline: "All your documents, simple and quick.",
    description:
      "An all-in-one mobile document utility: scan, OCR, convert, merge, split and manage PDFs right from your phone.",
    technologies: ["Flutter", "ML Kit", "PDF", "RevenueCat", "Firebase"],
    features: [
      "Camera-based document scanning with auto-edge detection",
      "OCR (Optical Character Recognition) for text extraction",
      "PDF creation from images and scanned documents",
      "Merge & split PDF files",
      "Edit, enhance, crop and rotate PDF pages",
      "Password-protect PDFs or remove a password",
      "Resize images to exact dimensions",
      "PDF compression & conversion",
      "In-app PDF reader & viewer",
      "Premium membership via RevenueCat",
      "Secure local & cloud document storage",
    ],
    color: "#1E4FA3",
    icon: "/projects/quick-doc/app-icon.png",
    iconFit: "contain",
    screenshots: [
      phone("/projects/quick-doc/01-home.png", "Quick Doc home screen with folders and recent documents", 1023, 1537),
      phone("/projects/quick-doc/07-scanner.png", "Quick Doc scanner with automatic edge detection", 1023, 1537),
      phone("/projects/quick-doc/05-merge-pdfs.png", "Merge multiple PDFs into one file", 1023, 1537),
      phone("/projects/quick-doc/02-edit-pdf.png", "Edit, enhance and organise PDF pages", 1023, 1537),
      phone("/projects/quick-doc/03-image-to-pdf.png", "Convert images to a high-quality PDF", 1023, 1537),
      phone("/projects/quick-doc/04-image-resize.png", "Resize images to custom dimensions", 1023, 1537),
      phone("/projects/quick-doc/06-pdf-security.png", "Password-protect a PDF or remove its password", 1023, 1537),
      phone("/projects/quick-doc/08-split-pdf.png", "Split a PDF into multiple parts", 1023, 1537),
    ],
    banner: {
      src: "/projects/quick-doc/banner.png",
      alt: "Quick Doc screens: merge PDFs, image to PDF, home, document scanner and PDF security",
      width: 3840,
      height: 2160,
    },
    storeUrl: "https://play.google.com/store/apps/details?id=com.rakesh.quickdoc",
    platform: "Android · Google Play",
    rating: "4.9 ★",
    downloads: "50+",
    overview:
      "Quick Doc is a comprehensive mobile utility that turns your smartphone into a powerful document management hub. Built with Flutter for cross-platform reach, it lets users scan physical documents, extract text via ML Kit's on-device OCR, and perform a wide range of PDF operations — all without uploading sensitive files to a server. Rated 4.9 ★ on the Google Play Store with 50+ downloads since launch.",
    problem:
      "People constantly need to scan, digitise and manage paper documents on the go — receipts, forms, IDs, contracts — but existing solutions are either cluttered with ads, require cloud uploads, or lack essential PDF tools like merge, split and compression in a single app. There was a clear gap for a fast, private, all-in-one document utility.",
    solution:
      "Quick Doc packages every common document workflow into a clean, intuitive UI. On-device ML Kit handles OCR so user data never leaves the phone. PDF operations (create, merge, split, compress, convert) are handled by a native PDF service layer, and RevenueCat manages in-app subscriptions to unlock premium features. The result is a snappy, privacy-first app that handles the full document lifecycle.",
    contribution:
      "I designed and built the entire application end-to-end — from UI/UX design in Figma to Flutter implementation, ML Kit OCR integration, PDF service layer, RevenueCat subscription setup, and Play Store publishing. I also wrote the camera pipeline for auto-edge detection and perspective correction on scanned documents.",
    challenges:
      "The trickiest challenge was building a reliable camera scanning pipeline with real-time edge detection and perspective correction that worked across a wide range of devices and lighting conditions. Integrating ML Kit's OCR with multiple language sets while keeping the app size reasonable also required careful dependency management. Balancing a generous free tier against a compelling premium offering took several iterations of RevenueCat paywall testing.",
    lessons:
      "This project deepened my understanding of on-device ML and native image processing in Flutter. I learned that perceived performance matters as much as raw speed — a well-placed loading animation makes OCR feel instant even when it isn't. I also gained hands-on experience with Play Store monetisation strategies, A/B testing paywalls, and writing effective store listings that convert.",
    architecture: [
      "Flutter App (UI Layer)",
      "State Management (BLoC / Provider)",
      "Camera & Image Processing",
      "ML Kit OCR Service",
      "PDF Service Layer",
      "RevenueCat (Subscriptions)",
      "Local Storage / Firebase",
    ],
  },
];
