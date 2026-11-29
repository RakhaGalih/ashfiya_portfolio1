import { useEffect, useRef, useState } from "react";
import styles from "./EditorialCursor.module.css";

export function EditorialCursor() {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const pos = useRef({ x: -120, y: -120, tx: -120, ty: -120 });
  const [label, setLabel] = useState<string>("");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    if (isTouch) return;

    let rafId = 0;

    const onMove = (e: MouseEvent) => {
      pos.current.tx = e.clientX;
      pos.current.ty = e.clientY;
      setVisible(true);

      const target = (e.target as HTMLElement | null)?.closest(
        "[data-cursor]"
      ) as HTMLElement | null;
      setLabel(target?.dataset.cursor ?? "");
    };

    const onLeave = () => setVisible(false);

    const loop = () => {
      pos.current.x += (pos.current.tx - pos.current.x) * 0.22;
      pos.current.y += (pos.current.ty - pos.current.y) * 0.22;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${pos.current.x}px, ${pos.current.y}px, 0)`;
      }
      rafId = requestAnimationFrame(loop);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    rafId = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={dotRef}
      className={styles.cursorDot}
      style={{ opacity: visible ? 1 : 0 }}
      aria-hidden="true"
    >
      <span className={`${styles.pill} ${label ? styles.pillLabeled : ""}`}>
        {label}
      </span>
    </div>
  );
}
