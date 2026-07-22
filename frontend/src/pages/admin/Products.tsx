import ProductForm from "../../components/products/ProductForm";
import ProductTable from "../../components/products/ProductTable";
import { useProducts } from "../../hooks/useProducts";

const AdminProducts = () => {
  const {
    data: products = [],
    isLoading,
    isError,
  } = useProducts();

  return (
    <div className="max-w-7xl mx-auto space-y-10">
      <div>
        <h1 className="text-4xl font-bold">Products Management</h1>

        <p className="text-gray-500 mt-2">
          Add, view and manage your products.
        </p>
      </div>

      {/* Add Product */}
      <section className="bg-white rounded-xl shadow p-6">
        <ProductForm />
      </section>

      {/* Products List */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">
          All Products
        </h2>

        {isLoading && (
          <p className="text-center">Loading products...</p>
        )}

        {isError && (
          <p className="text-center text-red-500">
            Failed to load products.
          </p>
        )}

        {!isLoading && !isError && products.length === 0 && (
          <p className="text-center">
            No products available.
          </p>
        )}

        {!isLoading && !isError && products.length > 0 && (
          <ProductTable products={products} />
        )}
      </section>
    </div>
  );
};

export default AdminProducts;