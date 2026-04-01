import { Skeleton } from "@/components/ui/skeleton";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Calendar,
  ChevronDown,
  Menu,
  Shield,
  Trophy,
  X,
  Zap,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Promotion } from "./backend.d";
import { ChampionshipCard } from "./components/ChampionshipCard";
import { EventCard } from "./components/EventCard";
import { WrestlerCard } from "./components/WrestlerCard";
import {
  useAEWWrestlers,
  useAllChampionships,
  useAllEvents,
  useWWEWrestlers,
} from "./hooks/useQueries";

const queryClient = new QueryClient();

const SECTIONS = ["home", "wwe", "aew", "champions", "events"] as const;
type Section = (typeof SECTIONS)[number];

const sectionLabels: Record<Section, string> = {
  home: "Home",
  wwe: "WWE",
  aew: "AEW",
  champions: "Champions",
  events: "Events",
};

function WrestlingApp() {
  const [activeSection, setActiveSection] = useState<Section>("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const wwe = useWWEWrestlers();
  const aew = useAEWWrestlers();
  const championships = useAllChampionships();
  const events = useAllEvents();

  const wweTitles = (championships.data ?? []).filter(
    (c) => c.promotion === Promotion.WWE,
  );
  const aewTitles = (championships.data ?? []).filter(
    (c) => c.promotion === Promotion.AEW || c.promotion === Promotion.Both,
  );
  const sortedEvents = [...(events.data ?? [])].sort(
    (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime(),
  );

  function scrollToSection(id: string) {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
    setActiveSection(id as Section);
    setMobileMenuOpen(false);
  }

  return (
    <div className="min-h-screen bg-background text-foreground noise-bg">
      {/* STICKY NAV */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2"
          >
            <Zap className="w-5 h-5 text-wwe-red" />
            <span className="font-display font-black text-xl tracking-tight">
              WRESTLING<span className="text-wwe-red">HUB</span>
            </span>
          </motion.div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {SECTIONS.map((section) => (
              <button
                type="button"
                key={section}
                data-ocid={`nav.${section}.link`}
                onClick={() => scrollToSection(section)}
                className={`px-4 py-2 text-sm font-semibold uppercase tracking-widest transition-all duration-200 rounded-sm ${
                  activeSection === section
                    ? section === "wwe" || section === "home"
                      ? "text-wwe-red bg-wwe-red/10"
                      : section === "aew"
                        ? "text-aew-gold bg-aew-gold/10"
                        : "text-foreground bg-muted"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {sectionLabels[section]}
              </button>
            ))}
          </nav>

          {/* Mobile toggle */}
          <button
            type="button"
            className="md:hidden p-2 text-muted-foreground hover:text-foreground"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label="Toggle menu"
            data-ocid="nav.toggle"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="md:hidden border-t border-border overflow-hidden"
            >
              {SECTIONS.map((section) => (
                <button
                  type="button"
                  key={section}
                  data-ocid={`nav.mobile.${section}.link`}
                  onClick={() => scrollToSection(section)}
                  className="block w-full text-left px-6 py-3 text-sm font-semibold uppercase tracking-widest text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors"
                >
                  {sectionLabels[section]}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* HERO SECTION */}
      <section
        id="home"
        className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden"
      >
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage:
              "url('/assets/generated/wrestling-hero-bg.dim_1920x1080.jpg')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/40 to-background" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-transparent to-background/80" />

        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center justify-center gap-4 mb-6"
          >
            <span className="px-4 py-1.5 text-xs font-bold uppercase tracking-[0.3em] bg-wwe-red/20 text-wwe-red border border-wwe-red/40 rounded-sm">
              WWE
            </span>
            <span className="text-muted-foreground text-lg font-display font-light">
              &
            </span>
            <span className="px-4 py-1.5 text-xs font-bold uppercase tracking-[0.3em] bg-aew-gold/20 text-aew-gold border border-aew-gold/40 rounded-sm">
              AEW
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="font-display font-black text-5xl sm:text-7xl lg:text-8xl leading-none tracking-tighter text-foreground"
          >
            THE PREMIER
            <br />
            <span className="text-wwe-red">WRESTLING</span>
            <br />
            DESTINATION
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed"
          >
            Your all-access pass to WWE and AEW — rosters, championships,
            upcoming events, and everything in between.
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="flex flex-wrap gap-4 justify-center mt-10"
          >
            <button
              type="button"
              data-ocid="hero.wwe.button"
              onClick={() => scrollToSection("wwe")}
              className="px-8 py-3 bg-wwe-red text-white font-display font-bold uppercase tracking-widest text-sm hover:shadow-red-glow transition-all duration-300 rounded-sm"
            >
              Explore WWE
            </button>
            <button
              type="button"
              data-ocid="hero.aew.button"
              onClick={() => scrollToSection("aew")}
              className="px-8 py-3 bg-aew-gold text-background font-display font-bold uppercase tracking-widest text-sm hover:shadow-gold-glow transition-all duration-300 rounded-sm"
            >
              Explore AEW
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="mt-16"
          >
            <button
              type="button"
              onClick={() => scrollToSection("wwe")}
              className="text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Scroll down"
            >
              <ChevronDown className="w-6 h-6 mx-auto animate-bounce" />
            </button>
          </motion.div>
        </div>
      </section>

      {/* WWE SECTION */}
      <section id="wwe" className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <div className="flex items-center gap-4 mb-3">
              <Shield className="w-8 h-8 text-wwe-red" />
              <h2 className="font-display font-black text-5xl sm:text-6xl tracking-tighter">
                <span className="text-wwe-red">WWE</span> ROSTER
              </h2>
            </div>
            <div className="h-1 w-24 bg-wwe-red" />
            <p className="mt-4 text-muted-foreground max-w-xl">
              The superstars of Raw, SmackDown, and NXT — the biggest names in
              sports entertainment.
            </p>
          </motion.div>

          {wwe.isLoading ? (
            <div
              data-ocid="wwe.loading_state"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
            >
              {Array.from({ length: 8 }, (_, i) => i).map((i) => (
                <Skeleton key={i} className="h-52 rounded-sm" />
              ))}
            </div>
          ) : wwe.isError ? (
            <div
              data-ocid="wwe.error_state"
              className="text-center py-16 text-muted-foreground"
            >
              <p className="text-wwe-red font-display font-bold text-2xl">
                Failed to load WWE roster
              </p>
            </div>
          ) : (wwe.data ?? []).length === 0 ? (
            <div
              data-ocid="wwe.empty_state"
              className="text-center py-16 text-muted-foreground"
            >
              <Shield className="w-16 h-16 mx-auto mb-4 opacity-20" />
              <p className="font-display font-bold text-xl">
                No wrestlers found
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {(wwe.data ?? []).map((wrestler, i) => (
                <WrestlerCard
                  key={wrestler.name}
                  wrestler={wrestler}
                  index={i}
                  accentColor="red"
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* AEW SECTION */}
      <section id="aew" className="py-24 px-4 bg-muted/20">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <div className="flex items-center gap-4 mb-3">
              <Zap className="w-8 h-8 text-aew-gold" />
              <h2 className="font-display font-black text-5xl sm:text-6xl tracking-tighter">
                <span className="text-aew-gold">AEW</span> ROSTER
              </h2>
            </div>
            <div className="h-1 w-24 bg-aew-gold" />
            <p className="mt-4 text-muted-foreground max-w-xl">
              All Elite Wrestling's finest — stars of Dynamite and Collision
              making history every week.
            </p>
          </motion.div>

          {aew.isLoading ? (
            <div
              data-ocid="aew.loading_state"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
            >
              {Array.from({ length: 8 }, (_, i) => i).map((i) => (
                <Skeleton key={i} className="h-52 rounded-sm" />
              ))}
            </div>
          ) : aew.isError ? (
            <div
              data-ocid="aew.error_state"
              className="text-center py-16 text-muted-foreground"
            >
              <p className="text-aew-gold font-display font-bold text-2xl">
                Failed to load AEW roster
              </p>
            </div>
          ) : (aew.data ?? []).length === 0 ? (
            <div
              data-ocid="aew.empty_state"
              className="text-center py-16 text-muted-foreground"
            >
              <Zap className="w-16 h-16 mx-auto mb-4 opacity-20" />
              <p className="font-display font-bold text-xl">
                No wrestlers found
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {(aew.data ?? []).map((wrestler, i) => (
                <WrestlerCard
                  key={wrestler.name}
                  wrestler={wrestler}
                  index={i}
                  accentColor="gold"
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CHAMPIONS SECTION */}
      <section id="champions" className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12 text-center"
          >
            <div className="flex items-center justify-center gap-4 mb-3">
              <Trophy className="w-8 h-8 text-aew-gold" />
              <h2 className="font-display font-black text-5xl sm:text-6xl tracking-tighter">
                CHAMPIONS
              </h2>
              <Trophy className="w-8 h-8 text-wwe-red" />
            </div>
            <div className="h-1 w-24 bg-gradient-to-r from-wwe-red via-foreground to-aew-gold mx-auto" />
          </motion.div>

          {championships.isLoading ? (
            <div
              data-ocid="champions.loading_state"
              className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4"
            >
              {Array.from({ length: 8 }, (_, i) => i).map((i) => (
                <Skeleton key={i} className="h-56 rounded-sm" />
              ))}
            </div>
          ) : (
            <>
              {/* WWE Championships */}
              {wweTitles.length > 0 && (
                <div className="mb-16">
                  <div className="flex items-center gap-3 mb-6">
                    <span className="font-display font-black text-2xl text-wwe-red uppercase tracking-wider">
                      WWE Championships
                    </span>
                    <div className="flex-1 h-px bg-wwe-red/30" />
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                    {wweTitles.map((c, i) => (
                      <ChampionshipCard
                        key={c.titleName}
                        championship={c}
                        index={i}
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* AEW Championships */}
              {aewTitles.length > 0 && (
                <div>
                  <div className="flex items-center gap-3 mb-6">
                    <span className="font-display font-black text-2xl text-aew-gold uppercase tracking-wider">
                      AEW Championships
                    </span>
                    <div className="flex-1 h-px bg-aew-gold/30" />
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                    {aewTitles.map((c, i) => (
                      <ChampionshipCard
                        key={c.titleName}
                        championship={c}
                        index={wweTitles.length + i}
                      />
                    ))}
                  </div>
                </div>
              )}

              {championships.data?.length === 0 && (
                <div
                  data-ocid="champions.empty_state"
                  className="text-center py-16 text-muted-foreground"
                >
                  <Trophy className="w-16 h-16 mx-auto mb-4 opacity-20" />
                  <p className="font-display font-bold text-xl">
                    No championships found
                  </p>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* EVENTS SECTION */}
      <section id="events" className="py-24 px-4 bg-muted/20">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <div className="flex items-center gap-4 mb-3">
              <Calendar className="w-8 h-8 text-foreground" />
              <h2 className="font-display font-black text-5xl sm:text-6xl tracking-tighter">
                EVENTS
              </h2>
            </div>
            <div className="h-1 w-24 bg-foreground" />
            <p className="mt-4 text-muted-foreground max-w-xl">
              Upcoming WWE and AEW events — from weekly shows to premium live
              events.
            </p>
          </motion.div>

          {events.isLoading ? (
            <div
              data-ocid="events.loading_state"
              className="grid grid-cols-1 md:grid-cols-2 gap-4"
            >
              {Array.from({ length: 6 }, (_, i) => i).map((i) => (
                <Skeleton key={i} className="h-40 rounded-sm" />
              ))}
            </div>
          ) : events.isError ? (
            <div
              data-ocid="events.error_state"
              className="text-center py-16 text-muted-foreground"
            >
              <p className="font-display font-bold text-2xl">
                Failed to load events
              </p>
            </div>
          ) : sortedEvents.length === 0 ? (
            <div
              data-ocid="events.empty_state"
              className="text-center py-16 text-muted-foreground"
            >
              <Calendar className="w-16 h-16 mx-auto mb-4 opacity-20" />
              <p className="font-display font-bold text-xl">
                No upcoming events
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {sortedEvents.map((event, i) => (
                <EventCard key={event.name} event={event} index={i} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-border py-10 px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Zap className="w-4 h-4 text-wwe-red" />
            <span className="font-display font-black tracking-tight">
              WRESTLING<span className="text-wwe-red">HUB</span>
            </span>
          </div>
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()}. Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-foreground transition-colors"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <WrestlingApp />
    </QueryClientProvider>
  );
}
