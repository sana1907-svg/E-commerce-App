import { Link } from "react-router-dom";
import type { Category } from "../../types/category";
import { useDeleteCategory } from "../../hooks/useDeleteCategory";

type Props = {
  categories: Category[];
};

const CategoryTable = ({ categories }: Props) => {
  const deleteMutation = useDeleteCategory();

  const handleDelete = (id: string) => {
    if (!confirm("Are you sure you want to delete this category?")) {
      return;
    }

    deleteMutation.mutate(id);
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full border border-gray-300">
        <thead className="bg-gray-100">
          <tr>
            <th className="border p-3 text-left">Name</th>
            <th className="border p-3 text-center">Actions</th>
          </tr>
        </thead>

        <tbody>
          {categories.map((category) => (
            <tr key={category.id}>
              <td className="border p-3">
                {category.name}
              </td>

              <td className="border p-3 text-center space-x-2">
                <Link
                  to={`/admin/categories/edit/${category.id}`}
                  className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded"
                >
                  Edit
                </Link>

                <button
                  onClick={() => handleDelete(category.id)}
                  className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}

          {categories.length === 0 && (
            <tr>
              <td
                colSpan={2}
                className="text-center py-6 text-gray-500"
              >
                No categories found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default CategoryTable;