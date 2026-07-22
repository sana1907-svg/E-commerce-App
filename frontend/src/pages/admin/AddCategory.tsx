import CategoryForm from "../../components/categories/CategoryForm";

const AddCategory = () => {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">
        Add Category
      </h1>

      <CategoryForm />
    </div>
  );
};

export default AddCategory;