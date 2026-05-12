import type { ServiceTag } from "@/data/services";
import ServiceIcon from "./Icons";

const tagToIcon: Record<ServiceTag, "manor" | "crane" | "window" | "sofa"> = {
  "historic-restoration": "manor",
  "additions-new-construction": "crane",
  "window-restoration": "window",
  "custom-milwork-interiors": "sofa",
};

interface Props {
  tag: ServiceTag;
  className?: string;
}

export default function TagIcon({ tag, className = "w-5 h-5" }: Props) {
  return <ServiceIcon name={tagToIcon[tag]} className={className} />;
}
