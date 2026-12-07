import express from "express";
import {
  createTeam,
  deleteTeam,
  getAllTeams,
  getTeam,
  updateTeam,
} from "../controller/TeamController.js";

const router = express.Router();

router.get("/all", getAllTeams);
router.get("/:teamId", getTeam);
router.post("/create", createTeam);
router.put("/update/:teamId", updateTeam);
router.delete("/delete/:teamId", deleteTeam);

export default router;
