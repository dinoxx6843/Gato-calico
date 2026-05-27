import { useState, useCallback } from "react";

export interface JoystickState {
  x: number;
  y: number;
}

export function useMobileControls() {
  const [joystick, setJoystickState] = useState<JoystickState>({ x: 0, y: 0 });

  const setJoystick = useCallback((j: JoystickState) => {
    setJoystickState(j);
  }, []);

  return { joystick, setJoystick };
}
