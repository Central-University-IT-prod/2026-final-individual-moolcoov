import type { PropsWithChildren } from "react";
import { GameControls } from "./GameControls";

interface GameHeaderProps {
  center?: boolean;
}

export const GameHeader = ({
  children,
  center,
}: PropsWithChildren<GameHeaderProps>) => {
  return (
    <header className="flex h-30 items-center justify-center px-8">
      <div className="flex w-full max-w-400 items-center justify-center">
        {center && <div className="flex-1" />}
        {children}
        <GameControls className="flex-1" />
      </div>
    </header>
  );
};
