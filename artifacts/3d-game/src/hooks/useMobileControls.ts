import { useState, useCallback, useRef } from "react";

export interface JoystickState {
  x: number;
  y: number;
}

export interface MobileControlsHandlers {
  joystick: JoystickState;
  setJoystick: (j: JoystickState) => void;
  jumpPressedRef: React.MutableRefObject<boolean>;
  attackPressedRef: React.MutableRefObject<boolean>;
  onJump: () => void;
  onAttack: () => void;
}

export function useMobileControls(): MobileControlsHandlers {
  const [joystick, setJoystickState] = useState<JoystickState>({ x: 0, y: 0 });
  const jumpPressedRef   = useRef(false);
  const attackPressedRef = useRef(false);

  const setJoystick = useCallback((j: JoystickState) => {
    setJoystickState(j);
  }, []);

  const onJump = useCallback(() => {
    jumpPressedRef.current = true;
  }, []);

  const onAttack = useCallback(() => {
    attackPressedRef.current = true;
  }, []);

  return { joystick, setJoystick, jumpPressedRef, attackPressedRef, onJump, onAttack };
}
