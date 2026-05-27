import { useRef, useCallback } from "react";
import { JoystickState } from "@/hooks/useMobileControls";

interface Props {
  onJoystick: (j: JoystickState) => void;
}

export default function MobileControls({ onJoystick }: Props) {
  const baseRef = useRef<HTMLDivElement>(null);
  const touchIdRef = useRef<number | null>(null);
  const basePositionRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const knobRef = useRef<HTMLDivElement>(null);

  const RADIUS = 50;

  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    if (touchIdRef.current !== null) return;
    const touch = e.changedTouches[0];
    touchIdRef.current = touch.identifier;
    const rect = (e.currentTarget as HTMLDivElement).getBoundingClientRect();
    basePositionRef.current = {
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    };
  }, []);

  const handleTouchMove = useCallback((e: React.TouchEvent) => {
    e.preventDefault();
    let touch: React.Touch | null = null;
    for (let i = 0; i < e.changedTouches.length; i++) {
      if (e.changedTouches[i].identifier === touchIdRef.current) {
        touch = e.changedTouches[i];
        break;
      }
    }
    if (!touch) return;

    const dx = touch.clientX - basePositionRef.current.x;
    const dy = touch.clientY - basePositionRef.current.y;
    const dist = Math.sqrt(dx * dx + dy * dy);
    const clamped = Math.min(dist, RADIUS);
    const angle = Math.atan2(dy, dx);

    const nx = Math.cos(angle) * clamped;
    const ny = Math.sin(angle) * clamped;

    if (knobRef.current) {
      knobRef.current.style.transform = `translate(${nx}px, ${ny}px)`;
    }

    onJoystick({
      x: nx / RADIUS,
      y: ny / RADIUS,
    });
  }, [onJoystick]);

  const handleTouchEnd = useCallback((e: React.TouchEvent) => {
    for (let i = 0; i < e.changedTouches.length; i++) {
      if (e.changedTouches[i].identifier === touchIdRef.current) {
        touchIdRef.current = null;
        if (knobRef.current) {
          knobRef.current.style.transform = "translate(0px, 0px)";
        }
        onJoystick({ x: 0, y: 0 });
        break;
      }
    }
  }, [onJoystick]);

  return (
    <div
      style={{
        position: "absolute",
        bottom: "40px",
        left: "50px",
        zIndex: 20,
        userSelect: "none",
      }}
    >
      <div
        ref={baseRef}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        style={{
          width: "120px",
          height: "120px",
          borderRadius: "50%",
          background: "rgba(255,255,255,0.12)",
          border: "2px solid rgba(255,255,255,0.3)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          backdropFilter: "blur(4px)",
          touchAction: "none",
        }}
      >
        <div
          ref={knobRef}
          style={{
            width: "50px",
            height: "50px",
            borderRadius: "50%",
            background: "rgba(255,140,0,0.7)",
            border: "2px solid rgba(255,200,100,0.8)",
            boxShadow: "0 0 15px rgba(255,140,0,0.4)",
            transition: "none",
            pointerEvents: "none",
            position: "absolute",
          }}
        />
      </div>
    </div>
  );
}
