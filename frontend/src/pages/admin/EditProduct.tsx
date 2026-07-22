import { useParams, useNavigate } from "react-router-dom";
import ProductForm from "../../components/products/ProductForm";
import { useProduct } from "../../hooks/useProduct";

const EditProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const {
    data: product,
    isLoading,
    isError,
  } = useProduct(id!);

  if (isLoading) {
    return <p className="p-8">Loading...</p>;
  }

  if (isError || !product) {
    return (
      <div className="p-8">
        <h2 className="text-xl font-bold text-red-600">
          Product not found
        </h2>

        <button
          onClick={() => navigate("/admin/products")}
          className="mt-4 bg-blue-600 text-white px-4 py-2 rounded"
        >
          Back
        </button>
      </div>
    );
  }

  return (
    <ProductForm
      product={product}
      isEdit={true}
    />
  );
};

export default EditProduct;