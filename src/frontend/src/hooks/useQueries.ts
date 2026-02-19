import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { PrayerTime, ImmutableMosque, Announcement, MosqueId } from '../backend';
import { Principal } from '@icp-sdk/core/principal';

export function useGetAllPrayerTimes(mosqueId?: MosqueId) {
  const { actor, isFetching } = useActor();

  return useQuery<PrayerTime[]>({
    queryKey: ['prayerTimes', mosqueId?.toString()],
    queryFn: async () => {
      if (!actor || !mosqueId) return [];
      return actor.getAllPrayerTimes(mosqueId);
    },
    enabled: !!actor && !isFetching && !!mosqueId,
    refetchInterval: 30000,
  });
}

export function useGetAnnouncements(mosqueId?: MosqueId) {
  const { actor, isFetching } = useActor();

  return useQuery<Announcement[]>({
    queryKey: ['announcements', mosqueId?.toString()],
    queryFn: async () => {
      if (!actor || !mosqueId) return [];
      return actor.getAnnouncements(mosqueId);
    },
    enabled: !!actor && !isFetching && !!mosqueId,
    refetchInterval: 30000,
  });
}

export function useGetMosquesNearby(latitude?: number, longitude?: number) {
  const { actor, isFetching } = useActor();

  return useQuery<ImmutableMosque[]>({
    queryKey: ['mosques', 'nearby', latitude, longitude],
    queryFn: async () => {
      if (!actor || latitude === undefined || longitude === undefined) return [];
      return actor.getMosquesNearby(latitude, longitude);
    },
    enabled: !!actor && !isFetching && latitude !== undefined && longitude !== undefined,
  });
}

export function useInitializeSuperAdmin() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.initializeSuperAdmin();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['superAdmin'] });
    },
  });
}

export function useAddMosque() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ 
      name, 
      city, 
      address, 
      latitude, 
      longitude 
    }: { 
      name: string; 
      city: string; 
      address: string; 
      latitude: number; 
      longitude: number;
    }) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.addMosque(name, city, address, latitude, longitude);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['mosques'] });
    },
  });
}

export function useApproveMosque() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (mosqueId: MosqueId) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.approveMosque(mosqueId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['mosques'] });
    },
  });
}

export function useAssignImam() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ mosqueId, imamPrincipal }: { mosqueId: MosqueId; imamPrincipal: string }) => {
      if (!actor) throw new Error('Actor not initialized');
      const principal = Principal.fromText(imamPrincipal);
      return actor.assignImam(mosqueId, principal);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['mosques'] });
    },
  });
}

export function useSetPrayerTime() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ mosqueId, name, time }: { mosqueId: MosqueId; name: string; time: bigint }) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.setPrayerTime(mosqueId, name, time);
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['prayerTimes', variables.mosqueId.toString()] });
    },
  });
}

export function useAddAnnouncement() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ mosqueId, message }: { mosqueId: MosqueId; message: string }) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.addAnnouncement(mosqueId, message);
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['announcements', variables.mosqueId.toString()] });
    },
  });
}
