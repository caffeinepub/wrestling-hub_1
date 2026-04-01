import { Calendar, MapPin, Star } from "lucide-react";
import { motion } from "motion/react";
import type { Event } from "../backend.d";
import { Promotion } from "../backend.d";

interface EventCardProps {
  event: Event;
  index: number;
}

export function EventCard({ event, index }: EventCardProps) {
  const isWWE = event.promotion === Promotion.WWE;
  const isBoth = event.promotion === Promotion.Both;
  const accentClass = isWWE || isBoth ? "text-wwe-red" : "text-aew-gold";
  const borderClass = event.isPPV
    ? isWWE || isBoth
      ? "border-wwe-red/60 shadow-red-glow"
      : "border-aew-gold/60 shadow-gold-glow"
    : "border-border hover:border-muted";
  const barClass = isWWE || isBoth ? "bg-wwe-red" : "bg-aew-gold";
  const promotionLabel = isBoth ? "WWE & AEW" : isWWE ? "WWE" : "AEW";

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.35, delay: index * 0.07 }}
      data-ocid={`event.item.${index + 1}`}
      className={`relative bg-card border rounded-sm overflow-hidden transition-all duration-300 ${borderClass}`}
    >
      <div className={`h-1 w-full ${barClass}`} />
      <div className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              {event.isPPV && (
                <span
                  className={`flex items-center gap-1 text-xs font-bold uppercase tracking-widest px-2 py-0.5 rounded-sm ${
                    isWWE || isBoth
                      ? "bg-wwe-red/20 text-wwe-red"
                      : "bg-aew-gold/20 text-aew-gold"
                  }`}
                >
                  <Star className="w-3 h-3" />
                  PPV
                </span>
              )}
              <span className="text-xs text-muted-foreground font-semibold uppercase tracking-wider">
                {promotionLabel}
              </span>
            </div>
            <h3 className="font-display font-bold text-lg text-foreground leading-tight">
              {event.name}
            </h3>
            <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
              {event.description}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-4 mt-4 pt-3 border-t border-border">
          <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
            <Calendar className={`w-4 h-4 ${accentClass}`} />
            <span>{event.date}</span>
          </div>
          <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
            <MapPin className={`w-4 h-4 ${accentClass}`} />
            <span>{event.location}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
