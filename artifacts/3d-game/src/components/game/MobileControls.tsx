import { useRef, useCallback, useEffect } from "react";
import { JoystickState } from "@/hooks/useMobileControls";

interface Props {
  onJoystick: (j: JoystickState) => void;
  onJump: () => void;
  onAttack: () => void;
}

const BASE_SIZE = 140;
const KNOB_SIZE = 56;
const RADIUS    = 52;

export default function MobileControls({ onJoystick, onJump, onAttack }: Props) {
  const containerRef  = useRef<HTMLDivElement>(null);
  const knobRef       = useRef<HTMLDivElement>(null);
  const touchIdRef    = useRef<number | null>(null);
  const baseCenterRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    function move(cx: number, cy: number) {
      const dx = cx - baseCenterRef.current.x;
      const dy = cy - baseCenterRef.current.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const clamped = Math.min(dist, RADIUS);
      const angle = Math.atan2(dy, dx);
      const nx = Math.cos(angle) * clamped;
      const ny = Math.sin(angle) * clamped;
      if (knobRef.current) {
        knobRef.current.style.left      = `${BASE_SIZE / 2 + nx}px`;
        knobRef.current.style.top       = `${BASE_SIZE / 2 + ny}px`;
        knobRef.current.style.transform = "translate(-50%,-50%)";
      }
      onJoystick({ x: nx / RADIUS, y: ny / RADIUS });
    }

    const onStart = (e: TouchEvent) => {
      e.preventDefault();
      if (touchIdRef.current !== null) return;
      const t = e.changedTouches[0];
      touchIdRef.current = t.identifier;
      const rect = (el as HTMLDivElement).getBoundingClientRect();
      baseCenterRef.current = { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
      move(t.clientX, t.clientY);
    };
    const onMove = (e: TouchEvent) => {
      e.preventDefault();
      for (let i = 0; i < e.changedTouches.length; i++) {
        if (e.changedTouches[i].identifier === touchIdRef.current) {
          move(e.changedTouches[i].clientX, e.changedTouches[i].clientY); break;
        }
      }
    };
    const onEnd = (e: TouchEvent) => {
      for (let i = 0; i < e.changedTouches.length; i++) {
        if (e.changedTouches[i].identifier === touchIdRef.current) {
          touchIdRef.current = null;
          if (knobRef.current) {
            knobRef.current.style.left      = `${BASE_SIZE / 2}px`;
            knobRef.current.style.top       = `${BASE_SIZE / 2}px`;
            knobRef.current.style.transform = "translate(-50%,-50%)";
          }
          onJoystick({ x: 0, y: 0 }); break;
        }
      }
    };
    el.addEventListener("touchstart", onStart, { passive: false });
    el.addEventListener("touchmove",  onMove,  { passive: false });
    el.addEventListener("touchend",   onEnd,   { passive: false });
    el.addEventListener("touchcancel",onEnd,   { passive: false });
    return () => {
      el.removeEventListener("touchstart", onStart);
      el.removeEventListener("touchmove",  onMove);
      el.removeEventListener("touchend",   onEnd);
      el.removeEventListener("touchcancel",onEnd);
    };
  }, [onJoystick]);

  const handleJump   = useCallback((e: React.TouchEvent | React.MouseEvent) => { e.preventDefault(); onJump();   }, [onJump]);
  const handleAttack = useCallback((e: React.TouchEvent | React.MouseEvent) => { e.preventDefault(); onAttack(); }, [onAttack]);

  /* Bottom safe-area offset — push buttons up enough for modern phones */
  const safeBottom = "max(100px, calc(env(safe-area-inset-bottom) + 80px))";

  return (
    <>
      {/* ── LEFT: Joystick ── */}
      <div style={{
        position: "absolute",
        left: "clamp(14px,3.5vw,32px)",
        bottom: safeBottom,
        zIndex: 30,
        userSelect: "none",
        touchAction: "none",
      }}>
        <div ref={containerRef} style={{
          width: `${BASE_SIZE}px`, height: `${BASE_SIZE}px`,
          borderRadius: "20px",
          background: "rgba(8,8,24,0.62)",
          border: "2px solid rgba(255,255,255,0.16)",
          backdropFilter: "blur(10px)",
          position: "relative", overflow: "hidden",
          boxShadow: "0 6px 28px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.08)",
        }}>
          {/* Cross guides */}
          <div style={{ position:"absolute", left:0, right:0, top:"50%", height:"1px",
            background:"rgba(255,255,255,0.09)", transform:"translateY(-50%)", pointerEvents:"none" }} />
          <div style={{ position:"absolute", top:0, bottom:0, left:"50%", width:"1px",
            background:"rgba(255,255,255,0.09)", transform:"translateX(-50%)", pointerEvents:"none" }} />
          {/* Direction arrows */}
          {(["↑","↓","←","→"] as const).map((a, i) => {
            const p: React.CSSProperties =
              i===0 ? { top:5,   left:"50%", transform:"translateX(-50%)" }
            : i===1 ? { bottom:5,left:"50%", transform:"translateX(-50%)" }
            : i===2 ? { left:5,  top:"50%",  transform:"translateY(-50%)" }
            :         { right:5, top:"50%",  transform:"translateY(-50%)" };
            return <span key={i} style={{ position:"absolute", fontSize:"11px",
              color:"rgba(255,255,255,0.26)", lineHeight:1, pointerEvents:"none", ...p }}>{a}</span>;
          })}
          {/* Knob */}
          <div ref={knobRef} style={{
            width: `${KNOB_SIZE}px`, height: `${KNOB_SIZE}px`,
            borderRadius: "13px",
            background: "linear-gradient(145deg,#ffb030,#e04a00)",
            border: "2px solid rgba(255,230,140,0.55)",
            boxShadow: "0 0 18px rgba(255,130,0,0.5), 0 3px 10px rgba(0,0,0,0.5)",
            position: "absolute",
            left: `${BASE_SIZE/2}px`, top: `${BASE_SIZE/2}px`,
            transform: "translate(-50%,-50%)",
            pointerEvents: "none",
          }}>
            <div style={{ position:"absolute", top:5, left:5, right:5, height:3,
              borderRadius:4, background:"rgba(255,255,255,0.2)", pointerEvents:"none" }} />
          </div>
        </div>
        <p style={{ textAlign:"center", marginTop:"5px", color:"rgba(255,255,255,0.25)",
          fontSize:"9px", fontFamily:"system-ui,sans-serif", letterSpacing:"0.6px", margin:"4px 0 0" }}>MOVER</p>
      </div>

      {/* ── RIGHT: Action buttons ── */}
      <div style={{
        position: "absolute",
        right: "clamp(14px,3.5vw,32px)",
        bottom: safeBottom,
        zIndex: 30,
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-end",
        gap: "14px",
      }}>

        {/* JUMP */}
        <div style={{ display:"flex", alignItems:"center", gap:"9px" }}>
          <span style={{ color:"rgba(255,255,255,0.3)", fontSize:"10px",
            fontFamily:"system-ui,sans-serif", letterSpacing:"0.5px" }}>SALTAR</span>
          <button
            onTouchStart={handleJump}
            onMouseDown={handleJump}
            style={{
              width:"72px", height:"72px",
              borderRadius:"50%",
              background: "radial-gradient(circle at 35% 35%, #60b8ff, #2060d0)",
              border: "2.5px solid rgba(140,200,255,0.55)",
              boxShadow: "0 0 20px rgba(80,140,255,0.45), 0 4px 14px rgba(0,0,0,0.4), inset 0 2px 0 rgba(255,255,255,0.22)",
              cursor:"pointer", userSelect:"none", touchAction:"manipulation",
              fontSize:"26px", display:"flex", alignItems:"center", justifyContent:"center",
              WebkitTapHighlightColor:"transparent",
              flexShrink: 0,
            }}
          >
            <span style={{ transform:"translateY(-1px)" }}>↑</span>
          </button>
        </div>

        {/* ATTACK */}
        <div style={{ display:"flex", alignItems:"center", gap:"9px" }}>
          <span style={{ color:"rgba(255,255,255,0.3)", fontSize:"10px",
            fontFamily:"system-ui,sans-serif", letterSpacing:"0.5px" }}>ATACAR</span>
          <button
            onTouchStart={handleAttack}
            onMouseDown={handleAttack}
            style={{
              width:"72px", height:"72px",
              borderRadius:"50%",
              background: "radial-gradient(circle at 35% 35%, #ff7040, #c01810)",
              border: "2.5px solid rgba(255,160,100,0.55)",
              boxShadow: "0 0 20px rgba(255,80,40,0.45), 0 4px 14px rgba(0,0,0,0.4), inset 0 2px 0 rgba(255,255,255,0.22)",
              cursor:"pointer", userSelect:"none", touchAction:"manipulation",
              fontSize:"24px", display:"flex", alignItems:"center", justifyContent:"center",
              WebkitTapHighlightColor:"transparent",
              flexShrink: 0,
            }}
          >
            ⚔️
          </button>
        </div>

      </div>
    </>
  );
}
