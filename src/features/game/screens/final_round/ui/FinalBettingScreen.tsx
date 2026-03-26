import { useState, type SubmitEvent } from "react";
import { PlayerCard, type Player } from "~/entities/player";
import { useFinalBetter, useFinalBetterId } from "~/features/game";
import {
  useFinalBettedIds,
  useFinalPlayers,
  useFinalRound,
  useGameMachine,
} from "~/features/game/model";
import {
  GameHeader,
  PlayerBalanceEditor,
  PlayersDock,
  PlayersDockEl,
} from "~/features/game/ui";
import { ArrowLeftIcon } from "~/shared/icons";
import { AnimatedPage, Button } from "~/shared/ui";
import { QuestionBottom } from "../../question/ui/widgets/QuestionBottom";
import { QuestionMain } from "../../question/ui/widgets/QuestionMain";

export const FinalBettingScreen = () => {
  const players = useFinalPlayers();
  const round = useFinalRound();
  const better = useFinalBetter();

  return (
    <AnimatedPage>
      <GameHeader>
        <p className="text-muted-foreground text-xl font-medium italic font-stretch-extra-condensed">
          ФИНАЛЬНЫЙ РАУНД
        </p>
      </GameHeader>
      <QuestionMain>
        <div className="flex w-full max-w-400 flex-1 flex-col justify-center text-center">
          <p className="text-muted-foreground text-3xl font-medium">
            ТЕМА ФИНАЛА
          </p>
          <h1 className="mt-3 text-6xl leading-22 font-bold">
            «{round?.theme.title}»
          </h1>
        </div>
      </QuestionMain>
      <QuestionBottom>
        <h2 className="mb-8 text-center text-4xl font-bold italic font-stretch-extra-condensed">
          {better && (
            <>
              СДЕЛАЙ СТАВКУ,{" "}
              <span className={`text-${better.color}`}>{better.name}</span>
            </>
          )}
        </h2>
        <PlayersDock>
          {players?.map((player) => (
            <PlayersDockEl key={player.id}>
              <PlayerCard player={player}>
                <PlayerBalanceEditor player={player} />
              </PlayerCard>
              <FinalBet player={player} />
            </PlayersDockEl>
          ))}
        </PlayersDock>
      </QuestionBottom>
    </AnimatedPage>
  );
};

const FinalBet = ({ player }: { player: Player }) => {
  const betterId = useFinalBetterId();
  const betted = useFinalBettedIds();
  const [bet, setBet] = useState<string>("");
  const [, send] = useGameMachine();

  if (betted.includes(player.id)) {
    return (
      <p className="text-coin-foreground text-[34px] leading-16 font-medium font-stretch-semi-condensed">
        СТАВКА ПРИНЯТА
      </p>
    );
  }

  if (player.id !== betterId) {
    return null;
  }

  const isValid = bet && Number(bet) >= 1 && Number(bet) <= player.balance;

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!isValid) return;
    send?.({ type: "final.bet", playerId: player.id, amount: Number(bet) });
  };

  return (
    <form className="flex w-full justify-center gap-4" onSubmit={handleSubmit}>
      <input
        className="bg-input/30 placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 border-input [&::-webkit-outer-spin-button]:bg-red h-16 w-full rounded-3xl border px-6 text-2xl font-medium font-stretch-condensed transition-colors outline-none"
        placeholder={`СТАВКА ОТ 1 ДО ${player.balance}`}
        type="number"
        min={1}
        max={player.balance}
        autoFocus
        value={bet}
        onChange={(e) => setBet(e.target.value)}
      />
      <Button
        size={"icon-lg"}
        className={` bg-${player.color} `}
        type="submit"
        disabled={!isValid}
      >
        <ArrowLeftIcon className="fill-background m-auto size-8" />
      </Button>
    </form>
  );
};
