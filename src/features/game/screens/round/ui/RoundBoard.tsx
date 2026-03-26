import React from "react";
import { useDevMode } from "~/app";
import type { GameQuestion } from "~/features/game";
import {
  useAnsweredQuestionIds,
  useCurrentRound,
  useGameMachine,
  useRoundPrices,
} from "~/features/game";
import { GavelIcon, LottieIcon, PetsIcon } from "~/shared/icons";
import { cn } from "~/shared/lib/utils";
import { Tooltip, TooltipContent, TooltipTrigger } from "~/shared/ui";

export const RoundBoard = () => {
  const [, send] = useGameMachine();
  const round = useCurrentRound();
  const prices = useRoundPrices();

  const questionGrid = React.useMemo(() => {
    if (!round) return null;

    const grid = round.themes.map(() =>
      Array<GameQuestion | null>(prices.length).fill(null),
    );

    round.questions.forEach((q) => {
      grid[q.position.themeIndex][q.position.priceIndex] = q;
    });

    return grid;
  }, [round, prices]);

  const onSelect = React.useCallback(
    (question: GameQuestion) => {
      send?.({ type: "question.select", question });
    },
    [send],
  );

  if (!round || !questionGrid) {
    return <></>;
  }

  return (
    <table className="-mt-[6vh] w-full max-w-300">
      <tbody>
        {round.themes.map((theme, themeIndex) => (
          <tr key={theme.id} className="h-20">
            <th className="w-1 min-w-72 border-r pr-14 text-left text-2xl font-medium whitespace-nowrap font-stretch-extra-condensed">
              {theme.title}
            </th>
            {prices.map((price, priceIndex) => (
              <BoardCell
                key={price}
                question={questionGrid[themeIndex][priceIndex]}
                price={price}
                onSelect={onSelect}
              />
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
};

interface BoarCellProps {
  question: GameQuestion | null;
  price: number;
  onSelect: (question: GameQuestion) => void;
}

const BoardCell = ({ question, price, onSelect }: BoarCellProps) => {
  const [devMode] = useDevMode();
  const { answeredQuestionIds, answeredQuestionColors } =
    useAnsweredQuestionIds();

  if (!question) {
    return <td>-</td>;
  }

  const answered = answeredQuestionIds.includes(question.id);
  const color = answeredQuestionColors[question.id];

  return (
    <td className="place-items-center pl-5 text-center">
      <button
        className="relative flex h-10 w-15 items-center justify-center text-2xl italic font-stretch-semi-condensed transition-all hover:font-bold active:scale-[0.9] disabled:pointer-events-none"
        onClick={() => onSelect(question)}
        disabled={answered}
      >
        {answered ? (
          <LottieIcon
            className={`size-10 opacity-50 ${color ? `fill-${color}` : "fill-white"}`}
          />
        ) : (
          <span>{price}</span>
        )}

        <div
          className={cn(
            "fill-dev absolute -top-3 -right-3.5 size-5 transition",
            {
              "opacity-0": !devMode,
            },
          )}
        >
          {devMode && question.type != "regular" && (
            <Tooltip>
              <TooltipTrigger asChild>
                {question.type === "cat-in-bag" ? <PetsIcon /> : <GavelIcon />}
              </TooltipTrigger>
              <TooltipContent>
                {question.type === "cat-in-bag" && "Кот в мешке"}
                {question.type === "auction" && "Аукцион"}
              </TooltipContent>
            </Tooltip>
          )}
        </div>
      </button>
    </td>
  );
};
