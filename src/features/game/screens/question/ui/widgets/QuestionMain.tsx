import type { PropsWithChildren } from "react";

export const QuestionMain = ({ children }: PropsWithChildren) => {
  return (
    <main className="flex flex-1 items-center justify-center px-8">
      {children}
    </main>
  );
};
