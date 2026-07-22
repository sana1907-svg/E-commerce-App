import { Link } from "react-router-dom";
import type { Product } from "../../types/product";
import { useCartStore } from "../../store/cart.store";

type Props = {
  product: Product;
};

const ProductCard = ({ product }: Props) => {

  const addToCart = useCartStore(
    (state) => state.addToCart
  );


  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition">

      <img
        src={product.image_url}
        alt={product.name}
        className="w-full h-60 object-cover"
      />


      <div className="p-4">

        <h2 className="text-lg font-semibold">
          {product.name}
        </h2>


        <p className="text-gray-500 text-sm mt-2 line-clamp-2">
          {product.description}
        </p>


        <div className="flex justify-between items-center mt-4">


          <span className="text-xl font-bold text-blue-600">
            ${product.price}
          </span>


          <div className="flex gap-2">


            <button
              onClick={() => addToCart(product)}
              className="bg-green-600 text-white px-3 py-2 rounded-lg hover:bg-green-700 transition"
            >
              Add
            </button>


            <Link
              to={`/products/${product.id}`}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
            >
              View
            </Link>


          </div>


        </div>

      </div>

    </div>
  );
};


export default ProductCard;