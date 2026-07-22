import { useQuery } from "@tanstack/react-query";
import { getCategory } from "../api/category.api";

export const useCategory = (id: string) => {
  return useQuery({
    queryKey: ["category", id],
    queryFn: () => getCategory(id),
    enabled: !!id,
  });
};