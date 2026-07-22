import { useOrders } from "../../hooks/useOrders";

const MyOrders = () => {
  const {
    data: orders = [],
    isLoading,
    isError,
  } = useOrders();

  if (isLoading) {
    return (
      <div className="text-center mt-10 text-xl">
        Loading orders...
      </div>
    );
  }

  if (isError) {
    return (
      <div className="text-center mt-10 text-red-600">
        Failed to load orders.
      </div>
    );
  }

  return (
    <div className="container mx-auto py-10">

      <h1 className="text-4xl font-bold mb-8">
        My Orders
      </h1>

      {orders.length === 0 ? (
        <p>No orders found.</p>
      ) : (
        <div className="space-y-5">

          {orders.map((order: any) => (
            <div
              key={order.id}
              className="bg-white shadow-md rounded-xl p-5"
            >
              <h2 className="font-bold text-xl">
                Order #{order.id.slice(0, 8)}
              </h2>

              <p className="mt-2">
                Status: {order.status}
              </p>

              <p>
                Total: ${Number(order.total).toFixed(2)}
              </p>

              <p className="text-gray-500">
                {new Date(order.created_at).toLocaleString()}
              </p>
            </div>
          ))}

        </div>
      )}

    </div>
  );
};

export default MyOrders;