import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  categorySchema,
  type CategoryFormData,
} from "../../schemas/category.schema";

import { useAddCategory } from "../../hooks/useAddCategory";
import { useUpdateCategory } from "../../hooks/useUpdateCategory";

import type { Category } from "../../types/category";

type Props = {
  category?: Category;
  isEdit?: boolean;
};

const CategoryForm = ({
  category,
  isEdit = false,
}: Props) => {
  const addMutation = useAddCategory();
  const updateMutation = useUpdateCategory();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CategoryFormData>({
    resolver: zodResolver(categorySchema),
    defaultValues: {
      name: category?.name ?? "",
    },
  });

  const onSubmit = (data: CategoryFormData) => {
    if (isEdit && category) {
      updateMutation.mutate({
        id: category.id,
        category: data,
      });

      return;
    }

    addMutation.mutate(data, {
      onSuccess: () => reset(),
    });
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="bg-white p-6 rounded-lg shadow space-y-4 max-w-lg"
    >
      <h2 className="text-2xl font-bold">
        {isEdit ? "Edit Category" : "Add Category"}
      </h2>

      <div>
        <label className="block mb-2">
          Category Name
        </label>

        <input
          {...register("name")}
          className="w-full border rounded p-2"
        />

        {errors.name && (
          <p className="text-red-500 text-sm">
            {errors.name.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={
          addMutation.isPending ||
          updateMutation.isPending
        }
        className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded"
      >
        {isEdit
          ? updateMutation.isPending
            ? "Updating..."
            : "Update Category"
          : addMutation.isPending
          ? "Saving..."
          : "Add Category"}
      </button>
    </form>
  );
};

export default CategoryForm;