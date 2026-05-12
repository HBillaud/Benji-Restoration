import type { ServiceTag } from "./services";

export interface ProjectImage {
  src: string;
  alt: string;
}

export interface ProjectVideo {
  youtubeId: string;
  title: string;
}

export interface Project {
  id: string;
  title: string;
  tags: ServiceTag[];
  description: string;
  thumbnail: string;
  images: ProjectImage[];
  videos?: ProjectVideo[];
}

export const projects: Project[] = [
  {
    id: "dowell-house",
    title: "The Dowell House",
    tags: ["historic-restoration"],
    description:
      "A complete restoration of one of McKinney's oldest surviving homes, built in the 1870s. Every original element that could be saved was saved. Where new work was needed, each decision was held to the same standard: would this be true to how the house was actually built?",
    thumbnail: "/placeholder-project-1.jpg",
    images: [
      { src: "/placeholder-project-1.jpg", alt: "Dowell House — Front Exterior" },
      { src: "/placeholder-project-2.jpg", alt: "Dowell House — Entry Hall" },
      { src: "/placeholder-project-3.jpg", alt: "Dowell House — Restored Parlor" },
      { src: "/placeholder-project-4.jpg", alt: "Dowell House — Original Staircase" },
    ],
    videos: [
      { youtubeId: "dQw4w9WgXcQ", title: "Dowell House Restoration Walkthrough" },
    ],
  },
  {
    id: "victorian-revival",
    title: "Victorian Revival on Elm Street",
    tags: ["historic-restoration", "window-restoration"],
    description:
      "A late-Victorian home brought back from decades of neglect. Original windows were fully restored, and period-appropriate additions returned the home to its former grandeur.",
    thumbnail: "/placeholder-project-2.jpg",
    images: [
      { src: "/placeholder-project-2.jpg", alt: "Victorian Revival — Exterior" },
      { src: "/placeholder-project-3.jpg", alt: "Victorian Revival — Windows" },
    ],
  },
  {
    id: "colonial-addition",
    title: "Colonial Addition — Heritage Oaks",
    tags: ["additions-new-construction"],
    description:
      "A new wing designed and built to match the original 1920s Colonial Revival style, including custom millwork and hand-matched exterior details.",
    thumbnail: "/placeholder-project-3.jpg",
    images: [
      { src: "/placeholder-project-3.jpg", alt: "Colonial Addition — New Wing" },
      { src: "/placeholder-project-4.jpg", alt: "Colonial Addition — Detail" },
    ],
  },
  {
    id: "craftsman-windows",
    title: "Craftsman Window Restoration",
    tags: ["window-restoration"],
    description:
      "Full restoration of 32 original Craftsman-era windows, including custom reproduction of missing glass panels and re-engineering of weight-and-pulley systems.",
    thumbnail: "/placeholder-project-4.jpg",
    images: [
      { src: "/placeholder-project-4.jpg", alt: "Craftsman Windows — Before" },
      { src: "/placeholder-project-1.jpg", alt: "Craftsman Windows — After" },
    ],
  },
  {
    id: "tudor-interiors",
    title: "Tudor Interior Restoration",
    tags: ["custom-milwork-interiors", "historic-restoration"],
    description:
      "Custom millwork and interior restoration for a 1930s Tudor, including hand-carved mantelpieces, paneled wainscoting, and period-accurate built-in cabinetry.",
    thumbnail: "/placeholder-project-1.jpg",
    images: [
      { src: "/placeholder-project-1.jpg", alt: "Tudor Interiors — Library" },
      { src: "/placeholder-project-2.jpg", alt: "Tudor Interiors — Mantelpiece" },
      { src: "/placeholder-project-3.jpg", alt: "Tudor Interiors — Wainscoting" },
    ],
  },
  {
    id: "modern-farmhouse",
    title: "Modern Farmhouse Build",
    tags: ["additions-new-construction", "custom-milwork-interiors"],
    description:
      "Ground-up construction of a modern farmhouse with custom interior millwork, blending contemporary livability with timeless craft.",
    thumbnail: "/placeholder-project-2.jpg",
    images: [
      { src: "/placeholder-project-2.jpg", alt: "Modern Farmhouse — Exterior" },
      { src: "/placeholder-project-4.jpg", alt: "Modern Farmhouse — Kitchen" },
    ],
  },
];
