export type ServiceTag =
  | "historic-restoration"
  | "additions-new-construction"
  | "window-restoration"
  | "custom-milwork-interiors";

export interface Service {
  title: string;
  tag: ServiceTag;
  description: string;
  icon: "manor" | "crane" | "window" | "sofa";
}

export const services: Service[] = [
  {
    title: "Historic Restoration",
    tag: "historic-restoration",
    description:
      "Preserving architectural heritage with meticulous attention to period-accurate materials, techniques, and craftsmanship.",
    icon: "manor",
  },
  {
    title: "Additions & New Construction",
    tag: "additions-new-construction",
    description:
      "Seamlessly blending new construction with existing character, built to stand for another century.",
    icon: "crane",
  },
  {
    title: "Window Restoration",
    tag: "window-restoration",
    description:
      "Restoring original windows to full function and beauty — preserving the glass, the hardware, and the history.",
    icon: "window",
  },
  {
    title: "Custom Milwork & Interiors",
    tag: "custom-milwork-interiors",
    description:
      "Handcrafted moldings, cabinetry, and interior details that honor the home's original design language.",
    icon: "sofa",
  },
];
