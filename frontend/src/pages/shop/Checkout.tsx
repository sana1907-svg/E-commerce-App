import { Navigate, useNavigate } from "react-router-dom";
import { useCartStore } from "../../store/cart.store";
import { useCreateOrder } from "../../hooks/useCreateOrder";
import { useAuth } from "@clerk/clerk-react"; 

const Checkout = () => {
  const navigate = useNavigate();

  const {
    items,
    getTotal,
    clearCart,
  } = useCartStore();

  const { getToken } = useAuth();
  const { mutate, isPending } = useCreateOrder();

  if (items.length === 0) {
    return <Navigate to="/cart" replace />;
  }

const handlePlaceOrder = async () => {
  const token = await getToken();

  mutate(
    {
      total: getTotal(),
      items: items.map((item) => ({
        product_id: item.id,
        quantity: item.quantity,
        price: item.price,
      })),
      token,
    },
    {
      onSuccess: () => {
        clearCart();
        navigate("/order-success");
      },
      onError: () => {
        alert("Failed to create order");
      },
    }
  );
};

  return (
    <div className="container mx-auto py-10">

      <h1 className="text-4xl font-bold mb-8">
        Checkout
      </h1>

      <div className="bg-white shadow-lg rounded-xl p-6">

        <div className="space-y-4">

          {items.map((item) => (
            <div
              key={item.id}
              className="flex justify-between border-b pb-3"
            >
              <span>
                {item.name} × {item.quantity}
              </span>

              <span>
                ${(item.price * item.quantity).toFixed(2)}
              </span>
            </div>
          ))}

        </div>

        <div className="mt-6 flex justify-between text-2xl font-bold">
          <span>Total</span>
          <span>${getTotal().toFixed(2)}</span>
        </div>

        <button
          onClick={handlePlaceOrder}
          disabled={isPending}
          className="w-full mt-8 bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 disabled:bg-gray-400"
        >
          {isPending ? "Placing Order..." : "Place Order"}
        </button>

      </div>

    </div>
  );
};

export default Checkout;