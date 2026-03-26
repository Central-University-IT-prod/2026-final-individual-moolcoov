import { useEffect, useRef } from "react";

const IGNORED_TAGS = ["INPUT", "TEXTAREA", "SELECT"];

export const useHotkey = (
  code: KeyboardEvent["code"],
  callback?: () => void,
) => {
  const callbackRef = useRef(callback);

  useEffect(() => {
    callbackRef.current = callback;
  }, [callback]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.code !== code) return;

      const target = e.target as HTMLElement;
      if (IGNORED_TAGS.includes(target.tagName) || target.isContentEditable)
        return;

      e.preventDefault();
      callbackRef.current?.();
    };

    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [code]);
};
