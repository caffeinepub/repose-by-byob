import { useQuery } from "@tanstack/react-query";
import type { ClubInfo, Event } from "../backend.d";
import { useActor } from "./useActor";

// ── Club Info ──────────────────────────────────────────────────────────────
export function useClubInfo() {
  const { actor, isFetching } = useActor();
  return useQuery<ClubInfo>({
    queryKey: ["clubInfo"],
    queryFn: async () => {
      if (!actor) {
        return {
          about:
            "REPOSE by BYOB is Rewari and Bawal's premier lounge and nightclub experience. We bring together curated music, handcrafted cocktails, and an atmosphere of pure sophistication. Whether you're here for a casual evening or a night to remember, REPOSE is your sanctuary.",
          tagline: "Where the night comes alive",
          email: "hello@reposebybyob.com",
          address: "Rewari / Bawal, Haryana, India",
          phone: "+91 98765 43210",
        };
      }
      return actor.getClubInfo();
    },
    enabled: !isFetching,
    staleTime: 5 * 60 * 1000,
  });
}

// ── Events ─────────────────────────────────────────────────────────────────
export function useEvents() {
  const { actor, isFetching } = useActor();
  return useQuery<Event[]>({
    queryKey: ["events"],
    queryFn: async () => {
      if (!actor) return [];
      const events = await actor.getAllEvents();
      return events;
    },
    enabled: !!actor && !isFetching,
    staleTime: 2 * 60 * 1000,
  });
}

// ── Gallery ────────────────────────────────────────────────────────────────
export function useGallery() {
  const { actor, isFetching } = useActor();
  return useQuery<string[]>({
    queryKey: ["gallery"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getGallery();
    },
    enabled: !!actor && !isFetching,
    staleTime: 5 * 60 * 1000,
  });
}
