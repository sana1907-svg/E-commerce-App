import api from "./axios";
import type { Category } from "../types/category";

export const getCategories = async (): Promise<Category[]> => {
  const { data } = await api.get("/categories");
  return data;
};

export const getCategory = async (id: string): Promise<Category> => {
  const { data } = await api.get(`/categories/${id}`);
  return data;
};

export const createCategory = async (category: {
  name: string;
}): Promise<Category> => {
  const { data } = await api.post("/categories", category);
  return data;
};

export const updateCategory = async (
  id: string,
  category: {
    name: string;
  }
): Promise<Category> => {
  const { data } = await api.put(
    `/categories/${id}`,
    category
  );

  return data;
};

export const deleteCategory = async (
  id: string
): Promise<void> => {
  await api.delete(`/categories/${id}`);
};