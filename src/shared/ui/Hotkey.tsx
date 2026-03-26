import { useHotkey } from "../hooks";

interface HotkeyProps {
  code: KeyboardEvent["code"];
  onTrigger?: () => void;
}

export const Hotkey = ({
  code,
  onTrigger,
  children,
}: React.PropsWithChildren<HotkeyProps>) => {
  useHotkey(code, onTrigger);
  return <>{children}</>;
};
