import api from "./axios";

export interface OrderItem {
  product_id: string;
  quantity: number;
  price: number;
}

export interface CreateOrderData {
  total: number;
  items: OrderItem[];
  token:string | null;
}

export const createOrder = async (order: CreateOrderData) => {
  const response = await api.post(
    "/orders",
    {
      total: order.total,
      items: order.items,
    },
    {
      headers: {
        Authorization: `Bearer ${order.token}`,
      },
    }
  );

  return response.data;
};
export const getMyOrders = async () => {
  const response = await api.get("/orders");
  return response.data;
};

export const getAllOrders = async (token: string | null) => {
  const response = await api.get("/orders/all", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};

export const deleteOrder = async (
  id: string,
  token: string | null
) => {
  const response = await api.delete(`/orders/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};