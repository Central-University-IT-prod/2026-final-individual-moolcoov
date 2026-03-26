import { useState, type SubmitEvent } from "react";
import { useDevMode } from "~/app";
import { normalizeAnswer } from "~/entities/question";
import { ArrowLeftIcon, CodeIcon } from "~/shared/icons";
import { cn } from "~/shared/lib/utils";
import { Button } from "~/shared/ui";
import {
    useAnsweringPlayer,
    useQuestion,
    useQuestionMachine,
} from "../../model";

export const AnswerField = () => {
  const [devMode] = useDevMode();
  const question = useQuestion();
  const [answer, setAnswer] = useState("");
  const [, send] = useQuestionMachine();
  const player = useAnsweringPlayer();

  if (!player) {
    return null;
  }

  const isValid = Boolean(normalizeAnswer(answer));

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!isValid) return;
    send?.({ type: "answer.submit", answer });
  };

  return (
    <div className="flex w-full flex-col items-center gap-8">
      <h2 className="text-center text-4xl font-bold italic font-stretch-extra-condensed">
        ОТВЕЧАЕТ <span className={`text-${player.color}`}>{player.name}</span>
      </h2>
      <form
        className="flex w-full justify-center gap-4"
        onSubmit={handleSubmit}
      >
        <input
          className="bg-input/30 placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 border-input h-16 w-full max-w-90 rounded-3xl border px-6 text-2xl font-medium font-stretch-condensed transition-colors outline-none"
          placeholder="ОТВЕТ"
          value={answer}
          onChange={(e) => setAnswer(e.currentTarget.value)}
          autoFocus
        />

        <Button
          size={"icon-lg"}
          className={` bg-${player.color} `}
          disabled={!isValid}
          type="submit"
        >
          <ArrowLeftIcon className="fill-background m-auto size-8" />
        </Button>
      </form>
      <div
        className={cn(
          "fill-dev text-dev flex h-6 items-center gap-1 transition",
          {
            "opacity-0": !devMode,
          },
        )}
      >
        {devMode && (
          <>
            <CodeIcon className="size-5" />
            <p>Правильный ответ: {question?.answers[0]}</p>
          </>
        )}
      </div>
    </div>
  );
};
