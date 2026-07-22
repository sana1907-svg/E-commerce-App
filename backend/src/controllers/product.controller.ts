import { Request, Response } from "express";
import pool from "../db";
import imagekit from "../config/imagekit";
import {
  createProductSchema,
  updateProductSchema,
} from "../schemas/product.schema";

// ======================================
// GET ALL PRODUCTS
// ======================================

export const getProducts = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const result = await pool.query(
      `
      SELECT
        products.*,
        categories.name AS category_name
      FROM products
      LEFT JOIN categories
      ON products.category_id = categories.id
      ORDER BY products.created_at DESC
      `
    );

    res.status(200).json(result.rows);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

// ======================================
// GET PRODUCT BY ID
// ======================================

export const getProductById = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      `
      SELECT
        products.*,
        categories.name AS category_name
      FROM products
      LEFT JOIN categories
      ON products.category_id = categories.id
      WHERE products.id = $1
      `,
      [id]
    );

    if (result.rowCount === 0) {
      res.status(404).json({
        message: "Product not found",
      });
      return;
    }

    res.status(200).json(result.rows[0]);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

// ======================================
// CREATE PRODUCT
// ======================================

export const createProduct = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const validatedData = createProductSchema.parse(req.body);

    if (!req.file) {
      res.status(400).json({
        message: "Product image is required",
      });
      return;
    }

    const uploadedImage = await imagekit.upload({
      file: req.file.buffer,
      fileName: `${Date.now()}-${req.file.originalname}`,
      folder: "/ecommerce/products",
    });

    const result = await pool.query(
      `
      INSERT INTO products
      (
        name,
        description,
        price,
        stock,
        image_url,
        category_id
      )
      VALUES
      ($1,$2,$3,$4,$5,$6)
      RETURNING *
      `,
      [
        validatedData.name,
        validatedData.description,
        validatedData.price,
        validatedData.stock,
        uploadedImage.url,
        validatedData.category_id,
      ]
    );

    res.status(201).json(result.rows[0]);
  } catch (error: any) {
    console.error(error);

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

// ======================================
// UPDATE PRODUCT
// ======================================

export const updateProduct = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { id } = req.params;

    const validatedData = updateProductSchema.parse(req.body);

    // الحصول على المنتج الحالي
    const currentProduct = await pool.query(
      "SELECT * FROM products WHERE id = $1",
      [id]
    );

    if (currentProduct.rowCount === 0) {
      res.status(404).json({
        message: "Product not found",
      });
      return;
    }

    let imageUrl = currentProduct.rows[0].image_url;

    // إذا تم إرسال صورة جديدة
    if (req.file) {
      const uploadedImage = await imagekit.upload({
        file: req.file.buffer,
        fileName: `${Date.now()}-${req.file.originalname}`,
        folder: "/ecommerce/products",
      });

      imageUrl = uploadedImage.url;
    }

    const result = await pool.query(
      `
      UPDATE products
      SET
        name = $1,
        description = $2,
        price = $3,
        stock = $4,
        image_url = $5,
        category_id = $6
      WHERE id = $7
      RETURNING *
      `,
      [
        validatedData.name,
        validatedData.description,
        validatedData.price,
        validatedData.stock,
        imageUrl,
        validatedData.category_id,
        id,
      ]
    );

    res.status(200).json(result.rows[0]);
  } catch (error: any) {
    console.error(error);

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

// ======================================
// DELETE PRODUCT
// ======================================

export const deleteProduct = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      `
      DELETE FROM products
      WHERE id = $1
      RETURNING *
      `,
      [id]
    );

    if (result.rowCount === 0) {
      res.status(404).json({
        message: "Product not found",
      });
      return;
    }

    res.status(200).json({
      message: "Product deleted successfully",
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Internal Server Error",
    });
  }
};