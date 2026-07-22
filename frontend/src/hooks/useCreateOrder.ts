import { useMutation } from "@tanstack/react-query";
import {
  createOrder,
  type CreateOrderData,
} from "../api/order.api";

export const useCreateOrder = () => {
  return useMutation({
    mutationFn: (order: CreateOrderData) =>
      createOrder(order),
  });
};