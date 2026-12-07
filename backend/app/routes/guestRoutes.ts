import express from "express";
import {
  createGuest,
  deleteGuest,
  getAllGuests,
  getGuest,
  updateGuest,
} from "../controller/GuestController.js";

const router = express.Router();

router.get("/all", getAllGuests);
router.get("/:checkinId", getGuest);
router.post("/create", createGuest);
router.put("/update/:checkinId", updateGuest);
router.delete("/delete/:checkinId", deleteGuest);

export default router;
