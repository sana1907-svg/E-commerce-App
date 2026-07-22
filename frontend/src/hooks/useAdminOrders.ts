import { useQuery } from "@tanstack/react-query";
import { getAllOrders } from "../api/order.api";
import { useAuth } from "@clerk/clerk-react";

export const useAdminOrders = () => {
  const { getToken } = useAuth();

  return useQuery({
    queryKey: ["admin-orders"],
    queryFn: async () => {
      const token = await getToken();
      return getAllOrders(token);
    },
  });
};