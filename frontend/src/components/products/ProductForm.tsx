import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  productSchema,

  type ProductFormInput,
} from "../../schemas/product.schema";

import { useCategories } from "../../hooks/useCategories";
import { useAddProduct } from "../../hooks/useAddProduct";
import { useUpdateProduct } from "../../hooks/useUpdateProduct";

import type { Product } from "../../types/product";

type Props = {
  product?: Product;
  isEdit?: boolean;
};

const ProductForm = ({
  product,
  isEdit = false,
}: Props) => {
  const [image, setImage] = useState<File | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ProductFormInput>({
  resolver: zodResolver(productSchema),
  defaultValues: {
    name: product?.name ?? "",
    description: product?.description ?? "",
    price: product?.price,
    stock: product?.stock,
    category_id: product?.category_id ?? "",
  },
});

  const { data: categories = [], isLoading } = useCategories();

  const addMutation = useAddProduct();
  const updateMutation = useUpdateProduct();

  const onSubmit = (data: ProductFormInput) => {
    const formData = new FormData();

    formData.append("name", data.name);
    formData.append("description", data.description);
    formData.append("price", Number(data.price).toString());
    formData.append("stock", Number(data.stock).toString());
    formData.append("category_id", data.category_id);

    // إذا اختار صورة جديدة
    if (image) {
      formData.append("image", image);
    }

    // Update
    if (isEdit && product) {
      updateMutation.mutate(
        {
          id: product.id,
          formData,
        },
        {
          onSuccess: () => {
            alert("Product updated successfully");
          },
        }
      );

      return;
    }

    // Add
    if (!image) {
      alert("Please select an image");
      return;
    }

    addMutation.mutate(formData, {
      onSuccess: () => {
        reset();
        setImage(null);
      },
    });
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="max-w-xl mx-auto space-y-4 bg-white p-6 rounded-lg shadow"
    >
      <h2 className="text-2xl font-bold">
        {isEdit ? "Edit Product" : "Add Product"}
      </h2>

      {/* Name */}
      <div>
        <label className="block mb-1">Name</label>

        <input
          type="text"
          {...register("name")}
          className="w-full border rounded p-2"
        />

        {errors.name && (
          <p className="text-red-500 text-sm">
            {errors.name.message}
          </p>
        )}
      </div>

      {/* Description */}
      <div>
        <label className="block mb-1">
          Description
        </label>

        <textarea
          rows={4}
          {...register("description")}
          className="w-full border rounded p-2"
        />

        {errors.description && (
          <p className="text-red-500 text-sm">
            {errors.description.message}
          </p>
        )}
      </div>

      {/* Price */}
      <div>
        <label className="block mb-1">Price</label>

        <input
          type="number"
          step="0.01"
          {...register("price")}
          className="w-full border rounded p-2"
        />

        {errors.price && (
          <p className="text-red-500 text-sm">
            {errors.price.message}
          </p>
        )}
      </div>

      {/* Stock */}
      <div>
        <label className="block mb-1">Stock</label>

        <input
          type="number"
          {...register("stock")}
          className="w-full border rounded p-2"
        />

        {errors.stock && (
          <p className="text-red-500 text-sm">
            {errors.stock.message}
          </p>
        )}
      </div>

      {/* Category */}
      <div>
        <label className="block mb-1">
          Category
        </label>

        <select
          {...register("category_id")}
          className="w-full border rounded p-2"
        >
          <option value="">
            Select Category
          </option>

          {!isLoading &&
            categories.map((category) => (
              <option
                key={category.id}
                value={category.id}
              >
                {category.name}
              </option>
            ))}
        </select>

        {errors.category_id && (
          <p className="text-red-500 text-sm">
            {errors.category_id.message}
          </p>
        )}
      </div>

      {/* Image */}
      <div>
        <label className="block mb-1">
          Product Image
        </label>

        <input
          type="file"
          accept="image/*"
          onChange={(e) => {
            if (e.target.files?.length) {
              setImage(e.target.files[0]);
            }
          }}
        />

        {image && (
          <p className="text-sm text-gray-600 mt-2">
            Selected: {image.name}
          </p>
        )}

        {isEdit && !image && (
          <p className="text-sm text-gray-500 mt-2">
            Leave empty to keep the current image.
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={
          addMutation.isPending ||
          updateMutation.isPending
        }
        className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded transition"
      >
        {isEdit
          ? updateMutation.isPending
            ? "Updating..."
            : "Update Product"
          : addMutation.isPending
          ? "Saving..."
          : "Add Product"}
      </button>
    </form>
  );
};

export default ProductForm;