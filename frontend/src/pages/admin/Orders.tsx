import { useAdminOrders } from "../../hooks/useAdminOrders";
import { useOrderStore } from "../../store/order.store";
import { useDeleteOrder } from "../../hooks/useDeleteOrder";

const Orders = () => {
  const { data , isLoading } = useAdminOrders();

  const orders = Array.isArray(data) ? data : [];
  
  const {
  selectedOrder,
  setSelectedOrder,
  clearSelectedOrder,
} = useOrderStore();

const deleteMutation = useDeleteOrder();

  if (isLoading) {
    return <h1 className="text-center mt-10">Loading...</h1>;
  }

  return (
    <div className="container mx-auto py-10">

      <h1 className="text-4xl font-bold mb-8">
        Customer Orders
      </h1>

      <div className="overflow-x-auto">

        <table className="w-full bg-white shadow rounded-xl">

          <thead className="bg-gray-100">

            <tr>

              <th className="p-3 text-left">Customer</th>

              <th className="p-3 text-left">Email</th>

              <th className="p-3 text-left">Total</th>

              <th className="p-3 text-left">Status</th>

              <th className="p-3 text-left">Date</th>

              <th className="p-3 text-left">Details</th>

              <th className="p-3 text-left">Delete</th>

            </tr>

          </thead>

          <tbody>

            {orders.map((order: any) => (

              <tr key={order.id} className="border-t">

                <td className="p-3">{order.customer}</td>

                <td className="p-3">{order.email}</td>

                <td className="p-3">${order.total}</td>

                <td className="p-3">{order.status}</td>

               <td className="p-3">
                  {new Date(order.created_at).toLocaleDateString()}
               </td>

               <td className="p-3">
                  <button
                    onClick={() => setSelectedOrder(order)}
                      className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
                  >
                    View Details
                  </button>
               </td>
               <td className="p-3">

                  <button
                     onClick={() => {

                      if (confirm("Delete this order?")) {
                        deleteMutation.mutate(order.id);
                      }

                    }}
                   className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg"
                  >
                    Delete
                 </button>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>
      {selectedOrder && (
  <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">

    <div className="bg-white rounded-xl shadow-xl w-[650px] max-w-[95%] p-6">

      <div className="flex justify-between items-center mb-6">

        <h2 className="text-2xl font-bold">
          Order Details
        </h2>

        <button
          onClick={clearSelectedOrder}
          className="text-red-600 text-2xl"
        >
          ✕
        </button>

      </div>

      <div className="space-y-2">

        <p>
          <strong>Customer:</strong> {selectedOrder.customer}
        </p>

        <p>
          <strong>Email:</strong> {selectedOrder.email}
        </p>

        <p>
          <strong>Total:</strong> ${selectedOrder.total}
        </p>

        <p>
          <strong>Status:</strong> {selectedOrder.status}
        </p>

      </div>

      <hr className="my-5" />

      <h3 className="text-xl font-bold mb-3">
        Products
      </h3>

      <table className="w-full">

        <thead>

          <tr className="border-b">

            <th className="text-left py-2">Product</th>

            <th className="text-left py-2">Quantity</th>

            <th className="text-left py-2">Price</th>

          </tr>

        </thead>

        <tbody>

          {selectedOrder.items?.map((item: any) => (

            <tr key={item.name} className="border-b">

              <td className="py-2">
                {item.name}
              </td>

              <td className="py-2">
                {item.quantity}
              </td>

              <td className="py-2">
                ${item.price}
              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>

  </div>
)}

    </div>
  );
};

export default Orders;