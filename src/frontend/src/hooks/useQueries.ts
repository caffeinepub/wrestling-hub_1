import { useQuery } from "@tanstack/react-query";
import type { Championship, Event, Wrestler } from "../backend.d";
import { Promotion } from "../backend.d";
import { useActor } from "./useActor";

export function useWWEWrestlers() {
  const { actor, isFetching } = useActor();
  return useQuery<Wrestler[]>({
    queryKey: ["wrestlers", "WWE"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getWrestlersByPromotion(Promotion.WWE);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAEWWrestlers() {
  const { actor, isFetching } = useActor();
  return useQuery<Wrestler[]>({
    queryKey: ["wrestlers", "AEW"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getWrestlersByPromotion(Promotion.AEW);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAllChampionships() {
  const { actor, isFetching } = useActor();
  return useQuery<Championship[]>({
    queryKey: ["championships"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllChampionships();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAllEvents() {
  const { actor, isFetching } = useActor();
  return useQuery<Event[]>({
    queryKey: ["events"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllEvents();
    },
    enabled: !!actor && !isFetching,
  });
}
