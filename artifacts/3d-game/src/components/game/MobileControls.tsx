import { useRef, useCallback, useEffect } from "react";
import { JoystickState } from "@/hooks/useMobileControls";

interface Props {
  onJoystick: (j: JoystickState) => void;
  onJump: () => void;
  onAttack: () => void;
}

const BASE_SIZE = 140;
const KNOB_SIZE = 58;
const RADIUS    = 52;

export default function MobileControls({ onJoystick, onJump, onAttack }: Props) {
  const containerRef  = useRef<HTMLDivElement>(null);
  const knobRef       = useRef<HTMLDivElement>(null);
  const touchIdRef    = useRef<number | null>(null);
  const baseCenterRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  // Joystick touch handler
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    function move(cx: number, cy: number) {
      const dx      = cx - baseCenterRef.current.x;
      const dy      = cy - baseCenterRef.current.y;
      const dist    = Math.sqrt(dx * dx + dy * dy);
      const clamped = Math.min(dist, RADIUS);
      const angle   = Math.atan2(dy, dx);
      const nx = Math.cos(angle) * clamped;
      const ny = Math.sin(angle) * clamped;

      if (knobRef.current) {
        knobRef.current.style.left      = `${BASE_SIZE / 2 + nx}px`;
        knobRef.current.style.top       = `${BASE_SIZE / 2 + ny}px`;
        knobRef.current.style.transform = "translate(-50%,-50%)";
      }
      onJoystick({ x: nx / RADIUS, y: ny / RADIUS });
    }

    function onStart(e: TouchEvent) {
      e.preventDefault();
      if (touchIdRef.current !== null) return;
      const touch = e.changedTouches[0];
      touchIdRef.current = touch.identifier;
      const rect = (el as HTMLDivElement).getBoundingClientRect();
      baseCenterRef.current = { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
      move(touch.clientX, touch.clientY);
    }
    function onMove(e: TouchEvent) {
      e.preventDefault();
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
          if (knobRef.current) {
            knobRef.current.style.left      = `${BASE_SIZE / 2}px`;
            knobRef.current.style.top       = `${BASE_SIZE / 2}px`;
            knobRef.current.style.transform = "translate(-50%,-50%)";
          }
          onJoystick({ x: 0, y: 0 });
          break;
        }
      }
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

  const handleJump = useCallback((e: React.TouchEvent | React.MouseEvent) => {
    e.preventDefault();
    onJump();
  }, [onJump]);

  const handleAttack = useCallback((e: React.TouchEvent | React.MouseEvent) => {
    e.preventDefault();
    onAttack();
  }, [onAttack]);

  const btnBase: React.CSSProperties = {
    width: "72px",
    height: "72px",
    borderRadius: "14px",
    border: "2px solid rgba(255,255,255,0.3)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "28px",
    cursor: "pointer",
    userSelect: "none",
    touchAction: "manipulation",
    backdropFilter: "blur(6px)",
    boxShadow: "0 4px 16px rgba(0,0,0,0.4)",
    WebkitTapHighlightColor: "transparent",
    transition: "transform 0.08s, box-shadow 0.08s",
  };

  return (
    <>
      {/* ── LEFT: Joystick ── */}
      <div style={{
        position:    "absolute",
        left:        "clamp(16px, 4vw, 40px)",
        bottom:      "clamp(24px, 5vh, 48px)",
        zIndex:      30,
        userSelect:  "none",
        touchAction: "none",
      }}>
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
          {(["↑","↓","←","→"] as const).map((a, i) => {
            const pos: React.CSSProperties =
              i === 0 ? { top: 5,   left: "50%", transform: "translateX(-50%)" }
            : i === 1 ? { bottom: 5, left: "50%", transform: "translateX(-50%)" }
            : i === 2 ? { left: 5,  top: "50%",  transform: "translateY(-50%)" }
            :           { right: 5, top: "50%",  transform: "translateY(-50%)" };
            return (
              <span key={i} style={{ position: "absolute", fontSize: "13px",
                color: "rgba(255,255,255,0.3)", lineHeight: 1, pointerEvents: "none", ...pos }}>
                {a}
              </span>
            );
          })}
          <div ref={knobRef} style={{
            width:         `${KNOB_SIZE}px`,
            height:        `${KNOB_SIZE}px`,
            borderRadius:  "12px",
            background:    "linear-gradient(135deg,#ff9c28,#e05508)",
            border:        "2px solid rgba(255,220,120,0.7)",
            boxShadow:     "0 0 16px rgba(255,140,0,0.5), 0 2px 8px rgba(0,0,0,0.4)",
            position:      "absolute",
            left:          `${BASE_SIZE / 2}px`,
            top:           `${BASE_SIZE / 2}px`,
            transform:     "translate(-50%,-50%)",
            pointerEvents: "none",
          }} />
        </div>
        <p style={{ textAlign: "center", marginTop: "5px", color: "rgba(255,255,255,0.3)",
          fontSize: "11px", fontFamily: "system-ui,sans-serif", letterSpacing: "0.5px" }}>
          MOVER
        </p>
      </div>

      {/* ── RIGHT: Jump + Attack buttons ── */}
      <div style={{
        position:    "absolute",
        right:       "clamp(16px, 4vw, 40px)",
        bottom:      "clamp(24px, 5vh, 48px)",
        zIndex:      30,
        display:     "flex",
        flexDirection: "column",
        alignItems:  "flex-end",
        gap:         "14px",
      }}>
        {/* JUMP */}
        <button
          onTouchStart={handleJump}
          onMouseDown={handleJump}
          style={{
            ...btnBase,
            background: "linear-gradient(135deg,rgba(80,160,255,0.75),rgba(40,100,220,0.75))",
          }}
        >
          ↑
        </button>

        {/* ATTACK */}
        <button
          onTouchStart={handleAttack}
          onMouseDown={handleAttack}
          style={{
            ...btnBase,
            background: "linear-gradient(135deg,rgba(255,100,60,0.8),rgba(200,40,20,0.8))",
          }}
        >
          ⚔️
        </button>

        <p style={{ textAlign: "right", margin: 0, color: "rgba(255,255,255,0.3)",
          fontSize: "10px", fontFamily: "system-ui,sans-serif", letterSpacing: "0.5px" }}>
          ↑ SALTAR&nbsp;&nbsp;⚔️ ATACAR
        </p>
      </div>
    </>
  );
}
