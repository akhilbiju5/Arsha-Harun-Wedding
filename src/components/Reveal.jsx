import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "../config/dateUtils.js";

// Fades/slides its children in when they scroll into view.
// repeat=true: the animation plays again every time it scrolls back into view.
// If IntersectionObserver is missing or motion is reduced, content shows immediately.
export default function Reveal({ as: Tag = "div", className = "", delay = 0, repeat = false, children, ...rest }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion() || typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return undefined;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          if (!repeat) observer.disconnect();
        } else if (repeat) {
          setVisible(false);
        }
      },
      { threshold: repeat ? 0.2 : 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [repeat]);

  return (
    <Tag
      ref={ref}
      className={`reveal ${visible ? "is-visible" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
      {...rest}
    >
      {children}
    </Tag>
  );
}