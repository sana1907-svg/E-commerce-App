import { Request, Response } from "express";
import { getAuth } from "@clerk/express";
import pool from "../db";
import { clerkClient } from "@clerk/express"; 

export const createOrder = async (
  req: Request,
  res: Response
) => {
  try {
    const { userId } = getAuth(req);

    if (!userId) {
      return res.status(401).json({
        message: "Unauthorized",
      });
    }

    const { total, items } = req.body;

    // إنشاء الطلب
    const orderResult = await pool.query(
      `
      INSERT INTO orders (clerk_id, total, status)
      VALUES ($1, $2, 'Pending')
      RETURNING *;
      `,
      [userId, total]
    );

    const order = orderResult.rows[0];

    // حفظ منتجات الطلب
    for (const item of items) {
      await pool.query(
        `
        INSERT INTO order_items
        (order_id, product_id, quantity, price)
        VALUES ($1, $2, $3, $4);
        `,
        [
          order.id,
          item.product_id,
          item.quantity,
          item.price,
        ]
      );
    }

    res.status(201).json(order);

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Failed to create order",
    });
  }
};

export const getMyOrders = async (
  req: Request,
  res: Response
) => {
  try {
    const { userId } = getAuth(req);

    if (!userId) {
      return res.status(401).json({
        message: "Unauthorized",
      });
    }

    const result = await pool.query(
      `
      SELECT *
      FROM orders
      WHERE clerk_id = $1
      ORDER BY created_at DESC;
      `,
      [userId]
    );

    res.json(result.rows);

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Failed to fetch orders",
    });
  }
};

export const getAllOrders = async (
  req: Request,
  res: Response
) => {
  try {
    const result = await pool.query(`
      SELECT *
      FROM orders
      ORDER BY created_at DESC;
    `);

    const orders = await Promise.all(
      result.rows.map(async (order) => {
        const user = await clerkClient.users.getUser(order.clerk_id);
        const itemsResult = await pool.query(
  `
         SELECT
          products.name,
          order_items.quantity,
          order_items.price
         FROM order_items
         JOIN products
           ON products.id = order_items.product_id
         WHERE order_items.order_id = $1;
        `,
         [order.id]
        );

        return {
          ...order,
          customer:
            `${user.firstName ?? ""} ${user.lastName ?? ""}`.trim(),
          email: user.emailAddresses[0]?.emailAddress,
          items: itemsResult.rows,
        };
      })
    );

    res.json(orders);

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Failed to fetch orders",
    });
  }
};

export const deleteOrder = async (
  req: Request,
  res: Response
) => {
  try {

    await pool.query(
      "DELETE FROM orders WHERE id = $1",
      [req.params.id]
    );

    res.json({
      message: "Order deleted successfully",
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Failed to delete order",
    });
  }
};