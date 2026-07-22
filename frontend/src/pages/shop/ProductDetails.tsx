import { useParams } from "react-router-dom";
import { useProduct } from "../../hooks/useProduct";
import { useCartStore } from "../../store/cart.store";


const ProductDetails = () => {

  const { id } = useParams();

  const { data: product, isLoading } = useProduct(id!);

  const addToCart = useCartStore(
    (state) => state.addToCart
  );


  if(isLoading){
    return <h1>Loading...</h1>;
  }


  if(!product){
    return <h1>Product not found</h1>;
  }


  return (

    <div className="p-6">

      <img
        src={product.image_url}
        alt={product.name}
        className="w-64 h-64 object-cover"
      />


      <h1 className="text-3xl font-bold mt-4">
        {product.name}
      </h1>


      <p className="text-xl">
        {product.price} $
      </p>


      <button

        onClick={() => addToCart(product)}

        className="bg-black text-white px-6 py-3 mt-5 rounded"

      >

        Add To Cart

      </button>


    </div>

  );
};


export default ProductDetails;