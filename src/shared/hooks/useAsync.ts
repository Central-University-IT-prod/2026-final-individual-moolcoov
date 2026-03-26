import React from "react";

interface AsyncState<T> {
  status: "idle" | "loading" | "success" | "error";
  data: T | null;
  error: Error | null;
}

interface UseAsyncOptions {
  immediate?: boolean;
  clearDataOnLoad?: boolean;
}

export const useAsync = <T>(
  fn: () => Promise<T>,
  deps: React.DependencyList = [],
  options: UseAsyncOptions = {},
) => {
  const { immediate = true, clearDataOnLoad = false } = options;

  const [state, setState] = React.useState<AsyncState<T>>({
    status: immediate ? "loading" : "idle",
    data: null,
    error: null,
  });

  const fnRef = React.useRef(fn);
  React.useEffect(() => {
    fnRef.current = fn;
  }, [fn]);

  const abortControllerRef = React.useRef<AbortController | null>(null);

  const execute = React.useCallback(
    async (clearData = clearDataOnLoad) => {
      abortControllerRef.current?.abort();
      abortControllerRef.current = new AbortController();

      const currentController = abortControllerRef.current;

      setState((prev) => ({
        status: "loading",
        data: clearData ? null : prev.data,
        error: null,
      }));

      try {
        const result = await fnRef.current();

        if (!currentController.signal.aborted) {
          setState({
            status: "success",
            data: result,
            error: null,
          });
        }
      } catch (error) {
        if (!currentController.signal.aborted) {
          setState({
            status: "error",
            data: null,
            error: error instanceof Error ? error : new Error(String(error)),
          });
        }
      }
    },
    [clearDataOnLoad],
  );

  React.useEffect(() => {
    if (immediate) {
      void execute();
    }

    return () => {
      abortControllerRef.current?.abort();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return {
    ...state,
    loading: state.status === "loading",
    isIdle: state.status === "idle",
    isLoading: state.status === "loading",
    isSuccess: state.status === "success",
    isError: state.status === "error",
    execute,
    reload: () => execute(false),
    reset: () => setState({ status: "idle", data: null, error: null }),
    abort: () => abortControllerRef.current?.abort(),
  };
};
