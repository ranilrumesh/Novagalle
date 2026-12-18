import {
  Bath,
  Brain,
  Compass,
  Droplet,
  Droplets,
  Feather,
  Flame,
  Flower2,
  Footprints,
  Gem,
  Hand,
  HandHeart,
  Leaf,
  Mountain,
  Sparkles,
  Sprout,
  Waves,
} from "lucide-react";

const ICONS = {
  Bath,
  Brain,
  Compass,
  Droplet,
  Droplets,
  Feather,
  Flame,
  Flower2,
  Footprints,
  Gem,
  Hand,
  HandHeart,
  Leaf,
  Mountain,
  Sparkles,
  Sprout,
  Waves,
};

export default function TreatmentIcon({ name, className = "h-5 w-5" }) {
  const Icon = ICONS[name] || Leaf;
  return <Icon className={className} aria-hidden="true" />;
}
