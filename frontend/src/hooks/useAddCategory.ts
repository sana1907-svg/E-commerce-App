import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createCategory } from "../api/category.api";

export const useAddCategory = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createCategory,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["categories"],
      });
    },
  });
};