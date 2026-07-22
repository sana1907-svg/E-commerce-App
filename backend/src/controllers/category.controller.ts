import { Request, Response } from "express";
import pool from "../db";
import {
  createCategorySchema,
  updateCategorySchema,
} from "../schemas/category.schema";

// GET /api/categories
export const getCategories = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const result = await pool.query(
      "SELECT * FROM categories ORDER BY created_at DESC"
    );

    res.status(200).json(result.rows);
  } catch (error) {
    console.error("Get Categories Error:", error);

    res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

// POST /api/categories
export const createCategory = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const validatedData = createCategorySchema.parse(req.body);

    const result = await pool.query(
      `INSERT INTO categories (name)
       VALUES ($1)
       RETURNING *`,
      [validatedData.name]
    );

    res.status(201).json(result.rows[0]);
  } catch (error: any) {
    console.error("Create Category Error:", error);

    if (error.name === "ZodError") {
      res.status(400).json({
        errors: error.issues,
      });
      return;
    }

    res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

// PUT /api/categories/:id
export const updateCategory = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { id } = req.params;

    const validatedData = updateCategorySchema.parse(req.body);

    const result = await pool.query(
      `UPDATE categories
       SET name = $1
       WHERE id = $2
       RETURNING *`,
      [validatedData.name, id]
    );

    if (result.rowCount === 0) {
      res.status(404).json({
        message: "Category not found",
      });
      return;
    }

    res.status(200).json(result.rows[0]);
  } catch (error: any) {
    console.error("Update Category Error:", error);

    if (error.name === "ZodError") {
      res.status(400).json({
        errors: error.issues,
      });
      return;
    }

    res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

// DELETE /api/categories/:id
export const deleteCategory = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      "DELETE FROM categories WHERE id = $1 RETURNING *",
      [id]
    );

    if (result.rowCount === 0) {
      res.status(404).json({
        message: "Category not found",
      });
      return;
    }

    res.status(200).json({
      message: "Category deleted successfully",
    });
  } catch (error) {
    console.error("Delete Category Error:", error);

    res.status(500).json({
      message: "Internal Server Error",
    });
  }
};