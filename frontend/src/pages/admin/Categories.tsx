import { Link } from "react-router-dom";

import CategoryTable from "../../components/categories/CategoryTable";
import { useCategories } from "../../hooks/useCategories";

const Categories = () => {
  const {
    data: categories = [],
    isLoading,
  } = useCategories();

  if (isLoading) {
    return <p>Loading...</p>;
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">
          Categories
        </h1>

        <Link
          to="/admin/categories/new"
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
        >
          Add Category
        </Link>
      </div>

      <CategoryTable categories={categories} />
    </div>
  );
};

export default Categories;