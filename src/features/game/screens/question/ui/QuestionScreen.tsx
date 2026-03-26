import { AnimatedPage } from "~/shared/ui";
import { useQuestion, useQuestionMachine } from "../model";
import { AuctionScreen } from "./views/AuctionScreen";
import { CatInBagScreen } from "./views/CatInBagScreen";
import { FinalScreen } from "./views/FinalScreen";
import { RegularScreen } from "./views/RegularScreen";
import { ResultScreen } from "./views/ResultScreen";
import { PlayerResult } from "./widgets/PlayerResult";
import { QuestionHeader } from "./widgets/QuestionHeader";

export const QuestionScreen = () => {
  const [state] = useQuestionMachine();
  const question = useQuestion();

  if (!state) {
    return null;
  }

  const wrong =
    state.matches({ regular: "wrong" }) ||
    state.matches({ cat_in_bag: "wrong" }) ||
    state.matches({ auction: "wrong" });

  const auction_cancelled = state.matches({ auction: "cancelled" });

  return (
    <AnimatedPage>
      <QuestionHeader />

      {state.matches("regular") && !wrong && <RegularScreen />}
      {state.matches("cat_in_bag") && !wrong && <CatInBagScreen />}
      {state.matches("auction") && !wrong && !auction_cancelled && (
        <AuctionScreen />
      )}

      {state.matches("final") && <FinalScreen />}

      {state.matches("correct") && (
        <ResultScreen key={"correct"} title="ВЕРНЫЙ ОТВЕТ" positive>
          <PlayerResult />
        </ResultScreen>
      )}

      {wrong && (
        <ResultScreen key={"wrong"} title="НЕВЕРНЫЙ ОТВЕТ">
          <PlayerResult />
        </ResultScreen>
      )}

      {state.matches("timeout") && (
        <ResultScreen
          key={"timeout"}
          title="ВРЕМЯ ВЫШЛО"
          description={`ПРАВИЛЬНЫЙ ОТВЕТ — ${question?.answers[0]}`}
        />
      )}

      {state.matches("all_wrong") && (
        <ResultScreen
          key={"all_wrong"}
          title="ВСЕ ОШИБЛИСЬ"
          description={`ПРАВИЛЬНЫЙ ОТВЕТ — ${question?.answers[0]}`}
        />
      )}

      {auction_cancelled && (
        <ResultScreen
          key="auction_cancelled"
          title="АУКЦИОН ОТМЕНЕН"
          description="У ИГРОКОВ НЕДОСТАТОЧНО СРЕДСТВ ДЛЯ МИНИМАЛЬНОЙ СТАВКИ"
        />
      )}
    </AnimatedPage>
  );
};
