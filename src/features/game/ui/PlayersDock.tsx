import { motion } from "motion/react";
import {
  useState,
  type ComponentProps,
  type PropsWithChildren,
  type SubmitEvent,
} from "react";
import { useDevMode } from "~/app";
import type { Player } from "~/entities/player";
import { EditIcon } from "~/shared/icons";
import {
  Button,
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  Input,
} from "~/shared/ui";
import { useGameMachine } from "../model";
import { useQuestionMachine } from "../screens/question";

interface PlayersDockProps extends ComponentProps<typeof motion.div> {
  animateExit?: boolean;

  inDelay?: number;
  outDelay?: number;
}

export const PlayersDock = ({
  children,
  animateExit = false,
  inDelay,
  outDelay,
  ...props
}: PlayersDockProps) => {
  return (
    <motion.div
      className="flex w-full flex-wrap justify-center gap-10"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, transition: { delay: inDelay } }}
      exit={
        animateExit
          ? { opacity: 0, transition: { delay: outDelay } }
          : undefined
      }
      {...props}
    >
      {children}
    </motion.div>
  );
};

export const PlayersDockEl = ({ children }: PropsWithChildren) => {
  return (
    <div className="relative flex max-w-125 min-w-110 flex-1 flex-col gap-4">
      {children}
    </div>
  );
};

export const PlayerBalanceEditor = ({ player }: { player: Player }) => {
  const [open, setOpen] = useState(false);
  const [devMode] = useDevMode();
  const [balance, setBalance] = useState(`${player.balance}`);
  const [, sendGame] = useGameMachine();
  const [, sendQuestion] = useQuestionMachine();

  if (!devMode) {
    return null;
  }

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (balance === "") {
      return;
    }

    sendGame?.({
      type: "player.update_balance",
      playerId: player.id,
      balance: Number(balance),
    });
    sendQuestion?.({
      type: "player.update_balance",
      playerId: player.id,
      balance: Number(balance),
    });

    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size={"icon-sm"} variant={"secondary"}>
          <EditIcon className="fill-muted-foreground" />
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{player.name}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <Input
            id="balance"
            placeholder="БАЛАНС"
            value={balance}
            onChange={(e) => setBalance(e.target.value)}
            type="number"
          />

          <DialogFooter className="mt-4">
            <DialogClose asChild>
              <Button variant="secondary">ОТМЕНИТЬ</Button>
            </DialogClose>

            <Button type="submit" disabled={balance === ""}>
              СОХРАНИТЬ
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};
