import { Router } from "express";
import {
  createOrder,
  getMyOrders,
} from "../controllers/order.controller";
import { requireAuth } from "@clerk/express";
import { getAllOrders } from "../controllers/order.controller";
import { deleteOrder } from "../controllers/order.controller";

const router = Router();

router.post("/", requireAuth(), createOrder);

router.get("/", requireAuth(), getMyOrders);

router.get("/all", requireAuth(), getAllOrders);

router.delete("/:id", requireAuth(), deleteOrder);

export default router;