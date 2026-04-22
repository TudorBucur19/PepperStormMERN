import express from "express";
import {
  getAllRecipes,
  addRecipe,
  deleteRecipe,
} from "../controllers/recipesController.ts";

const router = express.Router();
router.get("/", getAllRecipes);
router.post("/add", addRecipe);
router.delete("/:id", deleteRecipe);

export default router;
