import { useState, type ComponentProps } from "react";
import { useDevMode } from "~/app";
import { useHotkey } from "~/shared/hooks";
import { CodeIcon } from "~/shared/icons";
import { FastForwardIcon } from "~/shared/icons/FastForward";
import { cn } from "~/shared/lib/utils";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
  Button,
  Hotkey,
  Kbd,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "~/shared/ui";
import { useGameMachine } from "../model";

export const GameControls = ({
  className,
  ...props
}: ComponentProps<"div">) => {
  return (
    <div
      className={cn("flex items-center justify-end gap-3.5", className)}
      {...props}
    >
      <RoundSkipButton />
      <DevModeButton />
      <FinishButton />
    </div>
  );
};

const DevModeButton = () => {
  const [devMode, toogleDevMode] = useDevMode();

  return (
    <Hotkey code="Slash" onTrigger={toogleDevMode}>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant={"secondary"} size="icon" onClick={toogleDevMode}>
            <CodeIcon
              className={cn("fill-muted-foreground size-5", {
                "fill-dev": devMode,
              })}
            />
          </Button>
        </TooltipTrigger>
        <TooltipContent side="bottom" className="pr-1.5">
          <div className="flex items-center gap-2">
            Режим разработчика <Kbd>/</Kbd>
          </div>
        </TooltipContent>
      </Tooltip>
    </Hotkey>
  );
};

const FinishButton = () => {
  const [open, setOpen] = useState(false);
  const [, send] = useGameMachine();

  useHotkey("Escape", () => setOpen((prev) => !prev));

  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogTrigger asChild>
        <Button variant={"secondary"}>ЗАВЕРШИТЬ</Button>
      </AlertDialogTrigger>
      <AlertDialogContent size="sm" onEscapeKeyDown={(e) => e.preventDefault()}>
        <AlertDialogHeader>
          <AlertDialogTitle>Уверены?</AlertDialogTitle>
          <AlertDialogDescription>
            Завершенную игру продолжить не получится
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>НЕТ</AlertDialogCancel>
          <AlertDialogAction
            onClick={send ? () => send({ type: "game.finish" }) : undefined}
          >
            ЗАВЕРШИТЬ
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

const RoundSkipButton = () => {
  const [state, send] = useGameMachine();
  const [devMode] = useDevMode();

  if (!devMode || !state?.matches({ round: "selecting" })) {
    return null;
  }

  const handleSkip = () => {
    send?.({ type: "round.skip" });
  };

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button
          variant={"secondary"}
          size="icon"
          className={cn("transition", devMode ? "opacity-100" : "opacity-0")}
          onClick={handleSkip}
        >
          <FastForwardIcon className={cn("fill-muted-foreground size-5")} />
        </Button>
      </TooltipTrigger>
      <TooltipContent side="bottom">
        <div className="flex items-center gap-2">
          <CodeIcon className={cn("size-4")} />К результатам
        </div>
      </TooltipContent>
    </Tooltip>
  );
};
