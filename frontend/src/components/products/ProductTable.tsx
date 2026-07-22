import type { Product } from "../../types/product";
import { useDeleteProduct } from "../../hooks/useDeleteProduct";
import { Link } from "react-router-dom";

type Props = {
  products: Product[];
};

const ProductTable = ({ products }: Props) => {
  const deleteMutation = useDeleteProduct();

  const handleDelete = (id: string) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmDelete) return;

    deleteMutation.mutate(id);
  };

  return (
    <div className="overflow-x-auto bg-white rounded-lg shadow">
      <table className="w-full border-collapse">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-3 text-left">Image</th>
            <th className="p-3 text-left">Name</th>
            <th className="p-3 text-left">Price</th>
            <th className="p-3 text-left">Stock</th>
            <th className="p-3 text-center">Actions</th>
          </tr>
        </thead>

        <tbody>
          {products.map((product) => (
            <tr
              key={product.id}
              className="border-t"
            >
              <td className="p-3">
                <img
                  src={product.image_url}
                  alt={product.name}
                  className="w-16 h-16 object-cover rounded"
                />
              </td>

              <td className="p-3">{product.name}</td>

              <td className="p-3">${product.price}</td>

              <td className="p-3">{product.stock}</td>

              <td className="p-3 text-center">
               
               <Link
                 to={`/admin/products/edit/${product.id}`}
                 className="bg-yellow-500 text-white px-3 py-1 rounded mr-2 hover:bg-yellow-600"
               >
                 Edit
               </Link>
               
                <button
                  onClick={() => handleDelete(product.id)}
                  className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ProductTable;