import express from "express";
import {
  createPayment,
  deletePayment,
  getAllPayments,
  getPayment,
  updatePayment,
} from "../controller/PaymentController.js";

const router = express.Router();

router.get("/all", getAllPayments);
router.get("/:paymentId", getPayment);
router.post("/create", createPayment);
router.put("/update/:paymentId", updatePayment);
router.delete("/delete/:paymentId", deletePayment);

export default router;
