import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "@clerk/clerk-react";
import { deleteOrder } from "../api/order.api";

export const useDeleteOrder = () => {
  const queryClient = useQueryClient();

  const { getToken } = useAuth();

  return useMutation({

    mutationFn: async (id: string) => {
      const token = await getToken();
      return deleteOrder(id, token);
    },

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["admin-orders"],
      });
    },

  });
};