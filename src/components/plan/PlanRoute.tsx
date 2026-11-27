"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";

const EASE = [0.16, 1, 0.3, 1] as const;

/** `direct`: nonstop to Córdoba, no hub (e.g. Madrid). */
type Route = { hub: string; note: string; direct?: boolean };

// Suggested routings into Córdoba (COR), taken from the old site's Trip
// Planning page (flyways.com/trip-planning.html). Córdoba has direct service
// from Buenos Aires, Lima, Santiago, Panama, São Paulo and Rio; everything
// else needs one more connection. `hub` is the most common route.
const routes: Record<string, Route> = {
  Miami: {
    hub: "Santiago",
    note: "Flying from Miami to Córdoba is relatively easy. There are direct flights to Buenos Aires, Lima and Santiago. The most common route is an overnight American or LATAM flight to Santiago, then a morning flight to Córdoba.",
  },
  "New York": {
    hub: "Santiago",
    note: "Flying from New York to Córdoba is relatively easy. There are direct flights from JFK to Buenos Aires and Santiago. The most common route is an overnight American flight to Santiago, then a morning flight to Córdoba.",
  },
  Atlanta: {
    hub: "Santiago",
    note: "Flying from Atlanta to Córdoba is relatively easy. There are direct flights to Buenos Aires and Santiago. The most common route is an overnight Delta flight to Santiago, then a morning flight to Córdoba.",
  },
  Houston: {
    hub: "Buenos Aires (EZE)",
    note: "Flying from Houston to Córdoba is relatively easy. There are direct flights to Buenos Aires, Santiago, Panama and São Paulo, each with a short connection to Córdoba. The most common route is an overnight flight to Buenos Aires, then a connection from EZE to Córdoba.",
  },
  Dallas: {
    hub: "Santiago",
    note: "Flying from Dallas to Córdoba is relatively easy. There are direct flights to Buenos Aires, Santiago, Panama and São Paulo. The most common route is an overnight American flight to Santiago, then a morning flight to Córdoba.",
  },
  "Los Angeles": {
    hub: "Panama",
    note: "Flying from Los Angeles to Córdoba is relatively easy. There are direct flights to Lima and Panama. The most common route is an overnight Copa flight to Panama, then an evening flight to Córdoba.",
  },
  "Other US cities": {
    hub: "a US hub + Santiago",
    note: "Flying from a city not listed here requires two connections: first to one of the major US hubs (Miami, Dallas, Houston, Atlanta or New York), then a direct flight to a South American hub. The most common route is through Dallas on an overnight American flight to Santiago, then on to Córdoba.",
  },
  London: {
    hub: "Buenos Aires (EZE)",
    note: "Flying from London to Córdoba is relatively easy. There are direct flights to Buenos Aires and Santiago. The most common route is an overnight British Airways flight to Buenos Aires, then a connection to Córdoba.",
  },
  Madrid: {
    hub: "",
    direct: true,
    note: "Madrid has a direct flight to Córdoba (COR–MAD) — no connections needed. The easiest way to reach the lodges from Europe.",
  },
  "Europe / Middle East": {
    hub: "Buenos Aires (EZE)",
    note: "Most cities require two connections, first through Madrid, London, Paris, Amsterdam, Rome, Frankfurt, Miami or New York. The most common route is an overnight flight to Buenos Aires, then a connection to Córdoba the next day.",
  },
};

const cities = Object.keys(routes);

export function PlanRoute() {
  const [city, setCity] = useState("Miami");
  const route = routes[city];

  return (
    <div>
      <label className="block text-xs font-medium uppercase tracking-[0.16em] text-paper/60">
        Flying from
      </label>
      <div className="mt-3 flex flex-wrap gap-2">
        {cities.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCity(c)}
            className={
              "rounded-full px-4 py-2 text-sm transition-all duration-150 " +
              (c === city
                ? "bg-sky text-teal"
                : "border border-paper/25 text-paper/75 hover:border-paper/60")
            }
          >
            {c}
          </button>
        ))}
      </div>

      <div className="mt-8 rounded-2xl border border-paper/15 bg-paper/[0.05] p-7">
        <AnimatePresence mode="wait">
          <motion.div
            key={city}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: EASE }}
          >
            <div className="font-display text-xs uppercase tracking-[0.2em] text-sky">
              {city} → Córdoba (COR)
            </div>
            <h3 className="font-display mt-2 text-2xl text-paper">
              {route.direct ? "Fly direct to Córdoba" : `Connect via ${route.hub}`}
            </h3>
            <p className="mt-3 leading-relaxed text-paper/75">{route.note}</p>
            <p className="mt-4 text-sm text-paper/55">
              Airport transfers from Córdoba are included — the lodges are about
              1h20 from the international airport.
            </p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
