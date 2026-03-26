import { AnimatePresence } from "motion/react";
import { GameTitle } from "~/features/game/ui";
import { SpacebarIcon } from "~/shared/icons";
import { Button, Hotkey, Kbd } from "~/shared/ui";
import { useAnsweringPlayer, useQuestionMachine } from "../../model";
import { AnswerField } from "../widgets/AnswerField";
import { QuestionBottom } from "../widgets/QuestionBottom";
import { QuestionMain } from "../widgets/QuestionMain";
import { QuestionText } from "../widgets/QuestionText";

export const FinalScreen = () => {
  const player = useAnsweringPlayer();
  const [state] = useQuestionMachine();

  if (!state) {
    return null;
  }

  return (
    <>
      <QuestionMain>
        {state.matches({ final: "confirm" }) && (
          <GameTitle
            title={
              <>
                ТЫ ГОТОВ,{" "}
                <span className={`text-${player?.color}`}>{player?.name}</span>?
              </>
            }
          />
        )}
        {state.matches({ final: "answering" }) && <QuestionText />}
      </QuestionMain>
      <QuestionBottom>
        <AnimatePresence mode="wait">
          {state.matches({ final: "confirm" }) && (
            <ReadyButton key={"confirm"} />
          )}
          {state.matches({ final: "answering" }) && (
            <AnswerField key={"answering"} />
          )}
        </AnimatePresence>
      </QuestionBottom>
    </>
  );
};

const ReadyButton = () => {
  const [, send] = useQuestionMachine();

  const handleReady = () => {
    send?.({ type: "final.confirm" });
  };

  return (
    <Hotkey code="Space" onTrigger={handleReady}>
      <Button
        variant={"secondary"}
        size="lg"
        onClick={handleReady}
        className="relative w-full max-w-100"
      >
        ГОТОВ
        <Kbd className="absolute right-3">
          <SpacebarIcon />
        </Kbd>
      </Button>
    </Hotkey>
  );
};
