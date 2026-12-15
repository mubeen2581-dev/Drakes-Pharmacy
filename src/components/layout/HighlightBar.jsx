import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Icon } from "../ui/Icon";
import { pharmacy } from "../../config/pharmacy";
import { isActive } from "../../lib/season";

const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Slim rotating bar above the header. Messages, order and seasonal windows come from the pharmacy config.
 * Manual arrows, a pause button, pauses on hover/focus, and does not auto-rotate for reduced-motion users.
 */
export default function HighlightBar() {
  const [messages] = useState(() => pharmacy.highlights.filter(m => isActive(m)));
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(prefersReducedMotion);
  const [hovering, setHovering] = useState(false);

  const count = messages.length;
  const running = !paused && !hovering && count > 1;

  useEffect(() => {
    if (!running) return;
    const t = setInterval(() => setIndex(i => (i + 1) % count), pharmacy.highlightInterval || 6000);
    return () => clearInterval(t);
  }, [running, count]);

  if (!count) return null;
  const go = step => setIndex(i => (i + step + count) % count);
  const msg = messages[index];

  return (
    <div
      className="hbar"
      role="region"
      aria-roledescription="carousel"
      aria-label="Pharmacy news and services"
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      onFocus={() => setHovering(true)}
      onBlur={() => setHovering(false)}
    >
      <div className="container hbar__inner">
        {count > 1 && (
          <button className="hbar__btn" onClick={() => go(-1)} aria-label="Previous message">
            <Icon name="chevronLeft" />
          </button>
        )}
        <div className="hbar__track" aria-live={running ? "off" : "polite"}>
          <Link key={index} to={msg.to} className="hbar__msg">
            {msg.text} <Icon name="arrow" />
          </Link>
        </div>
        {count > 1 && (
          <>
            <button className="hbar__btn" onClick={() => go(1)} aria-label="Next message">
              <Icon name="chevronRight" />
            </button>
            <button
              className="hbar__btn hbar__pause"
              onClick={() => setPaused(p => !p)}
              aria-label={paused ? "Play rotating messages" : "Pause rotating messages"}
              aria-pressed={paused}
            >
              <Icon name={paused ? "play" : "pause"} />
            </button>
          </>
        )}
      </div>
    </div>
  );
}
