import type { PropsWithChildren } from "react";

export const QuestionBottom = ({ children }: PropsWithChildren) => {
  return (
    <div className="flex min-h-60 flex-col items-center justify-center px-8 pb-6">
      {children}
    </div>
  );
};
