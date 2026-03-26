import { MotionConfig } from "motion/react";
import { AvatarsProvider } from "~/features/avatars";
import { TooltipProvider } from "~/shared/ui";
import { AppMachineProvider } from "./providers";
import { AppRouter } from "./routers";

export function App() {
  return (
    <AppMachineProvider>
      <TooltipProvider>
        <AvatarsProvider>
          <MotionConfig reducedMotion="user">
            <AppRouter />
          </MotionConfig>
        </AvatarsProvider>
      </TooltipProvider>
    </AppMachineProvider>
  );
}
