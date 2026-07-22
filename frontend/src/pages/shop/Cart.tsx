import { Link } from "react-router-dom";
import { useCartStore } from "../../store/cart.store";

const Cart = () => {

  const {
    items,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
    getTotal,
    clearCart
  } = useCartStore();


  if(items.length === 0){

    return (
      <div className="text-center mt-10">

        <h1 className="text-3xl font-bold">
          Your Cart is Empty
        </h1>

      </div>
    );

  }


  return (

    <div className="container mx-auto py-10">


      <h1 className="text-4xl font-bold mb-8">
        Shopping Cart
      </h1>



      <div className="space-y-5">


        {
          items.map(item => (

            <div
              key={item.id}
              className="flex items-center justify-between bg-white shadow-md rounded-xl p-4"
            >


              <div className="flex items-center gap-4">


                <img
                  src={item.image_url}
                  alt={item.name}
                  className="w-20 h-20 object-cover rounded-lg"
                />


                <div>

                  <h2 className="font-semibold text-lg">
                    {item.name}
                  </h2>


                  <p>
                    ${item.price}
                  </p>

                </div>


              </div>



              <div className="flex items-center gap-3">


                <button
                  onClick={() => decreaseQuantity(item.id)}
                  className="px-3 py-1 bg-gray-200 rounded"
                >
                  -
                </button>


                <span>
                  {item.quantity}
                </span>


                <button
                  onClick={() => increaseQuantity(item.id)}
                  className="px-3 py-1 bg-gray-200 rounded"
                >
                  +
                </button>


              </div>



              <button
                onClick={() => removeFromCart(item.id)}
                className="bg-red-600 text-white px-4 py-2 rounded-lg"
              >
                Remove
              </button>


            </div>

          ))
        }


      </div>



      <div className="mt-10 flex justify-between items-center">


        <h2 className="text-2xl font-bold">
          Total: ${getTotal()}
        </h2>



        <div className="flex gap-3">


          <button
            onClick={clearCart}
            className="bg-gray-600 text-white px-5 py-3 rounded-lg"
          >
            Clear
          </button>


          <Link
             to="/checkout"
             className="bg-blue-600 text-white px-5 py-3 rounded-lg"
          >
              Checkout
          </Link>


        </div>


      </div>


    </div>

  );
};


export default Cart;