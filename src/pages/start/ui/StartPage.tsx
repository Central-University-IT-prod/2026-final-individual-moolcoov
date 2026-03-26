import { useAppMachine } from "~/app";
import { LogoIcon } from "~/shared/icons";
import { AnimatedPage } from "~/shared/ui";

const StartPage = () => {
  const [, send] = useAppMachine();

  const start = () => {
    send({ type: "app.game" });
  };

  return (
    <AnimatedPage>
      <main className="my-12 -mt-[4vh] flex flex-1 flex-col items-center justify-center gap-18">
        <LogoIcon className="h-18" />

        <button
          onClick={start}
          className="cursor-pointer text-7xl font-bold italic font-stretch-condensed transition hover:scale-[1.05] active:scale-[0.95]"
        >
          ИГРАТЬ
        </button>
      </main>
    </AnimatedPage>
  );
};

export { StartPage };
