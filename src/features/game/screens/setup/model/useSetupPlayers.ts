import { useCallback, useEffect, useMemo, useState } from "react";
import { getShuffledColors, PLAYER_CODES } from "~/entities/player";
import { useGameMachine } from "~/features/game";
import { DEFAULT_AVATARS } from "~/shared/data/avatars";
import { MAX_PLAYERS, MIN_PLAYERS } from "./config";
import { mapFormToPlayer } from "./mappers";
import type { CreatePlayerForm } from "./types";

export const useSetupPlayers = () => {
  const [, send] = useGameMachine();
  const shuffledColors = useMemo(() => getShuffledColors(), []);

  const emptyPlayerForm = useCallback(
    (id: number): CreatePlayerForm => ({
      id,
      name: "",
      color: shuffledColors[id],
      isReady: false,
      code: PLAYER_CODES[id],
      avatarId: DEFAULT_AVATARS[id].id,
    }),
    [shuffledColors],
  );

  const [playerForms, setPlayerForms] = useState<CreatePlayerForm[]>(() => [
    emptyPlayerForm(0),
    emptyPlayerForm(1),
    emptyPlayerForm(2),
  ]);

  const addPlayer = useCallback(() => {
    if (playerForms.length >= MAX_PLAYERS) {
      return;
    }

    setPlayerForms((prev) => [...prev, emptyPlayerForm(prev.length)]);
  }, [emptyPlayerForm, playerForms.length]);

  const deletePlayer = useCallback(() => {
    if (playerForms.length <= MIN_PLAYERS) {
      return;
    }

    setPlayerForms((prev) => prev.slice(0, -1));
  }, [playerForms.length]);

  const updatePlayerForm = useCallback(
    (id: number, updates: Partial<CreatePlayerForm>) => {
      setPlayerForms((prev) =>
        prev.map((player) =>
          player.id === id ? { ...player, ...updates } : player,
        ),
      );
    },
    [],
  );

  const takenAvatars = useMemo(
    () => playerForms.map((p) => p.avatarId ?? ""),
    [playerForms],
  );

  const takenColors = useMemo(
    () => playerForms.map((p) => p.color),
    [playerForms],
  );

  const allReady = useMemo(
    () =>
      playerForms.length > 0 && playerForms.every((player) => player.isReady),
    [playerForms],
  );

  useEffect(() => {
    if (allReady) {
      const players = playerForms.map((player) => mapFormToPlayer(player));
      send?.({ type: "game.ready", players });
    }
  }, [allReady, playerForms, send]);

  return {
    playerForms,
    updatePlayerForm,
    takenAvatars,
    takenColors,
    addPlayer,
    deletePlayer,
  };
};
