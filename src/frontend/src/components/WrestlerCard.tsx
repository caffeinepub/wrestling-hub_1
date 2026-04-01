import { Badge } from "@/components/ui/badge";
import { motion } from "motion/react";
import type { Wrestler } from "../backend.d";
import { WrestlerRole } from "../backend.d";

interface WrestlerCardProps {
  wrestler: Wrestler;
  index: number;
  accentColor: "red" | "gold";
}

const roleLabels: Record<WrestlerRole, string> = {
  [WrestlerRole.Champion]: "Champion",
  [WrestlerRole.SuperStar]: "Superstar",
  [WrestlerRole.TagTeam]: "Tag Team",
  [WrestlerRole.Stable]: "Stable",
};

const roleColors: Record<WrestlerRole, string> = {
  [WrestlerRole.Champion]:
    "bg-yellow-500/20 text-yellow-300 border-yellow-500/40",
  [WrestlerRole.SuperStar]: "bg-blue-500/20 text-blue-300 border-blue-500/40",
  [WrestlerRole.TagTeam]: "bg-green-500/20 text-green-300 border-green-500/40",
  [WrestlerRole.Stable]:
    "bg-purple-500/20 text-purple-300 border-purple-500/40",
};

export function WrestlerCard({
  wrestler,
  index,
  accentColor,
}: WrestlerCardProps) {
  const isRed = accentColor === "red";
  const hoverClass = isRed
    ? "hover:border-wwe-red hover:shadow-red-glow"
    : "hover:border-aew-gold hover:shadow-gold-glow";
  const accentBar = isRed ? "bg-wwe-red" : "bg-aew-gold";

  const initials = wrestler.name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.07 }}
      data-ocid={`wrestler.item.${index + 1}`}
      className={`relative group bg-card border border-border rounded-sm overflow-hidden transition-all duration-300 ${hoverClass}`}
    >
      <div className={`h-1 w-full ${accentBar}`} />
      <div className="p-5">
        <div className="flex items-start gap-4">
          <div
            className={`w-14 h-14 rounded-sm flex items-center justify-center text-lg font-display font-black flex-shrink-0 ${
              isRed
                ? "bg-wwe-red/20 text-wwe-red"
                : "bg-aew-gold/20 text-aew-gold"
            }`}
          >
            {initials}
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="font-display font-bold text-lg text-foreground leading-tight truncate">
              {wrestler.name}
            </h3>
            <p
              className={`text-sm font-semibold mt-0.5 ${isRed ? "text-wwe-red" : "text-aew-gold"}`}
            >
              {wrestler.brand}
            </p>
          </div>
        </div>
        <div className="mt-3">
          <span
            className={`inline-block text-xs px-2 py-0.5 rounded-sm border font-semibold tracking-wide uppercase ${roleColors[wrestler.role]}`}
          >
            {roleLabels[wrestler.role]}
          </span>
        </div>
        <p className="mt-3 text-sm text-muted-foreground leading-relaxed line-clamp-3">
          {wrestler.description}
        </p>
      </div>
    </motion.div>
  );
}
