import { z } from "zod";

export const productSchema = z.object({
  name: z.string().min(3, "Name must be at least 3 characters"),
  description: z.string().min(5, "Description is too short"),
  price: z.coerce.number().positive("Price must be positive"),
  stock: z.coerce.number().min(0),
  category_id: z.string().min(1, "Category is required"),
});

// نوع البيانات قبل التحويل (input)
export type ProductFormInput = z.input<typeof productSchema>;

// نوع البيانات بعد التحويل (output)
export type ProductFormData = z.output<typeof productSchema>;