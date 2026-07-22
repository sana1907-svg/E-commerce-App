import { Link } from "react-router-dom";

const OrderSuccess = () => {
  return (
    <div className="container mx-auto py-20 text-center">

      <h1 className="text-5xl font-bold text-green-600 mb-6">
        🎉 Order Placed Successfully!
      </h1>

      <p className="text-gray-600 text-lg mb-10">
        Thank you for your purchase.
        Your order has been received and is currently pending.
      </p>

      <div className="flex justify-center gap-4">

        <Link
          to="/products"
          className="bg-blue-600 text-white px-6 py-3 rounded-lg"
        >
          Continue Shopping
        </Link>

        <Link
          to="/orders"
          className="bg-green-600 text-white px-6 py-3 rounded-lg"
        >
          My Orders
        </Link>

      </div>

    </div>
  );
};

export default OrderSuccess;