import { Trophy } from "lucide-react";
import { motion } from "motion/react";
import type { Championship } from "../backend.d";
import { Promotion } from "../backend.d";

interface ChampionshipCardProps {
  championship: Championship;
  index: number;
}

export function ChampionshipCard({
  championship,
  index,
}: ChampionshipCardProps) {
  const isWWE = championship.promotion === Promotion.WWE;
  const accentClass = isWWE ? "text-wwe-red" : "text-aew-gold";
  const borderClass = isWWE
    ? "hover:border-wwe-red hover:shadow-red-glow"
    : "hover:border-aew-gold hover:shadow-gold-glow";
  const barClass = isWWE ? "bg-wwe-red" : "bg-aew-gold";
  const glowBg = isWWE ? "bg-wwe-red/10" : "bg-aew-gold/10";

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.35, delay: index * 0.08 }}
      data-ocid={`championship.item.${index + 1}`}
      className={`relative group bg-card border border-border rounded-sm overflow-hidden transition-all duration-300 ${borderClass}`}
    >
      <div className={`h-1 w-full ${barClass}`} />
      <div className="p-5 text-center">
        <div
          className={`w-16 h-16 rounded-full ${glowBg} flex items-center justify-center mx-auto mb-3`}
        >
          <Trophy className={`w-8 h-8 ${accentClass}`} />
        </div>
        <h3 className="font-display font-bold text-base text-foreground leading-tight">
          {championship.titleName}
        </h3>
        <p className={`text-xl font-display font-black mt-2 ${accentClass}`}>
          {championship.championName}
        </p>
        <div className="mt-3 pt-3 border-t border-border">
          <p className="text-xs text-muted-foreground uppercase tracking-widest">
            Reign
          </p>
          <p className={`text-2xl font-display font-black ${accentClass}`}>
            {championship.reignLength.toString()}
            <span className="text-sm font-body font-normal text-muted-foreground ml-1">
              days
            </span>
          </p>
        </div>
      </div>
    </motion.div>
  );
}
