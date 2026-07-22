import { useParams, useNavigate } from "react-router-dom";

import CategoryForm from "../../components/categories/CategoryForm";
import { useCategory } from "../../hooks/useCategory";

const EditCategory = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const {
    data: category,
    isLoading,
    isError,
  } = useCategory(id!);

  if (isLoading) {
    return <p>Loading...</p>;
  }

  if (isError || !category) {
    return (
      <div>
        <h2 className="text-xl text-red-600">
          Category not found
        </h2>

        <button
          onClick={() => navigate("/admin/categories")}
          className="mt-4 bg-blue-600 text-white px-4 py-2 rounded"
        >
          Back
        </button>
      </div>
    );
  }

  return (
    <CategoryForm
      category={category}
      isEdit
    />
  );
};

export default EditCategory;