import { useRef, useCallback, useEffect } from "react";
import { JoystickState } from "@/hooks/useMobileControls";

interface Props {
  onJoystick: (j: JoystickState) => void;
}

const BASE_SIZE  = 140;
const KNOB_SIZE  = 58;
const RADIUS     = 52;

export default function MobileControls({ onJoystick }: Props) {
  const containerRef   = useRef<HTMLDivElement>(null);
  const knobRef        = useRef<HTMLDivElement>(null);
  const touchIdRef     = useRef<number | null>(null);
  const baseCenterRef  = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const activeRef      = useRef(false);

  // Track touch on the whole left half of the screen so user doesn't
  // need to hit the circle exactly — more mobile friendly
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    function onStart(e: TouchEvent) {
      e.preventDefault();
      if (touchIdRef.current !== null) return;
      const touch = e.changedTouches[0];
      touchIdRef.current = touch.identifier;
      activeRef.current  = true;
      const rect = el!.getBoundingClientRect();
      baseCenterRef.current = {
        x: rect.left + rect.width  / 2,
        y: rect.top  + rect.height / 2,
      };
      // also handle first position immediately
      move(touch.clientX, touch.clientY);
    }

    function onMove(e: TouchEvent) {
      e.preventDefault();
      if (!activeRef.current) return;
      for (let i = 0; i < e.changedTouches.length; i++) {
        if (e.changedTouches[i].identifier === touchIdRef.current) {
          move(e.changedTouches[i].clientX, e.changedTouches[i].clientY);
          break;
        }
      }
    }

    function onEnd(e: TouchEvent) {
      for (let i = 0; i < e.changedTouches.length; i++) {
        if (e.changedTouches[i].identifier === touchIdRef.current) {
          touchIdRef.current = null;
          activeRef.current  = false;
          if (knobRef.current) {
            knobRef.current.style.transform = "translate(-50%, -50%)";
          }
          onJoystick({ x: 0, y: 0 });
          break;
        }
      }
    }

    function move(cx: number, cy: number) {
      const dx   = cx - baseCenterRef.current.x;
      const dy   = cy - baseCenterRef.current.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const clamped = Math.min(dist, RADIUS);
      const angle   = Math.atan2(dy, dx);
      const nx = Math.cos(angle) * clamped;
      const ny = Math.sin(angle) * clamped;

      if (knobRef.current) {
        const cx2 = BASE_SIZE / 2 + nx;
        const cy2 = BASE_SIZE / 2 + ny;
        knobRef.current.style.left      = `${cx2}px`;
        knobRef.current.style.top       = `${cy2}px`;
        knobRef.current.style.transform = "translate(-50%, -50%)";
      }
      onJoystick({ x: nx / RADIUS, y: ny / RADIUS });
    }

    el.addEventListener("touchstart",  onStart, { passive: false });
    el.addEventListener("touchmove",   onMove,  { passive: false });
    el.addEventListener("touchend",    onEnd,   { passive: false });
    el.addEventListener("touchcancel", onEnd,   { passive: false });

    return () => {
      el.removeEventListener("touchstart",  onStart);
      el.removeEventListener("touchmove",   onMove);
      el.removeEventListener("touchend",    onEnd);
      el.removeEventListener("touchcancel", onEnd);
    };
  }, [onJoystick]);

  return (
    <div
      style={{
        position:    "absolute",
        left:        "clamp(16px, 4vw, 40px)",
        bottom:      "clamp(24px, 5vh, 48px)",
        zIndex:      30,
        userSelect:  "none",
        touchAction: "none",
      }}
    >
      {/* Outer ring */}
      <div
        ref={containerRef}
        style={{
          width:          `${BASE_SIZE}px`,
          height:         `${BASE_SIZE}px`,
          borderRadius:   "18px",
          background:     "rgba(255,255,255,0.08)",
          border:         "2px solid rgba(255,255,255,0.22)",
          backdropFilter: "blur(8px)",
          position:       "relative",
          overflow:       "hidden",
          boxShadow:      "0 4px 24px rgba(0,0,0,0.35)",
        }}
      >
        {/* Direction hints */}
        {(["↑","↓","←","→"] as const).map((arrow, i) => {
          const pos: React.CSSProperties =
            i === 0 ? { top: 6,   left: "50%", transform: "translateX(-50%)" }
          : i === 1 ? { bottom: 6, left: "50%", transform: "translateX(-50%)" }
          : i === 2 ? { left: 6,  top:  "50%", transform: "translateY(-50%)" }
          :           { right: 6, top:  "50%", transform: "translateY(-50%)" };
          return (
            <span
              key={i}
              style={{
                position:   "absolute",
                fontSize:   "14px",
                color:      "rgba(255,255,255,0.3)",
                lineHeight: 1,
                pointerEvents: "none",
                ...pos,
              }}
            >
              {arrow}
            </span>
          );
        })}

        {/* Knob */}
        <div
          ref={knobRef}
          style={{
            width:          `${KNOB_SIZE}px`,
            height:         `${KNOB_SIZE}px`,
            borderRadius:   "12px",
            background:     "linear-gradient(135deg, #ff9c28, #e05508)",
            border:         "2px solid rgba(255,220,120,0.7)",
            boxShadow:      "0 0 16px rgba(255,140,0,0.5), 0 2px 8px rgba(0,0,0,0.4)",
            position:       "absolute",
            left:           `${BASE_SIZE / 2}px`,
            top:            `${BASE_SIZE / 2}px`,
            transform:      "translate(-50%, -50%)",
            pointerEvents:  "none",
            transition:     "box-shadow 0.1s",
          }}
        />
      </div>

      {/* Label */}
      <p style={{
        textAlign:   "center",
        marginTop:   "6px",
        color:       "rgba(255,255,255,0.35)",
        fontSize:    "11px",
        fontFamily:  "system-ui, sans-serif",
        letterSpacing: "0.5px",
      }}>
        MOVER
      </p>
    </div>
  );
}
