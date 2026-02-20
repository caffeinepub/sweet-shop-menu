import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { Order, Review, CustomBox } from '../backend';

// Hook to fetch all orders
export function useOrders() {
  const { actor, isFetching } = useActor();

  return useQuery<Order[]>({
    queryKey: ['orders'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllOrders();
    },
    enabled: !!actor && !isFetching,
    staleTime: 30000, // 30 seconds
  });
}

// Hook to fetch all reviews
export function useReviews() {
  const { actor, isFetching } = useActor();

  return useQuery<Review[]>({
    queryKey: ['reviews'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllReviews();
    },
    enabled: !!actor && !isFetching,
    staleTime: 30000, // 30 seconds
  });
}

// Hook to fetch all custom boxes
export function useCustomBoxes() {
  const { actor, isFetching } = useActor();

  return useQuery<CustomBox[]>({
    queryKey: ['customBoxes'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllCustomBoxes();
    },
    enabled: !!actor && !isFetching,
    staleTime: 30000, // 30 seconds
  });
}

// Hook to add a new order
export function useAddOrder() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (order: Order) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.addOrder(order);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['orders'] });
    },
  });
}

// Hook to add a new review
export function useAddReview() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (review: Review) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.addReview(review);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['reviews'] });
    },
  });
}

// Hook to add a new custom box
export function useAddCustomBox() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (customBox: CustomBox) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.addCustomBox(customBox);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['customBoxes'] });
    },
  });
}
