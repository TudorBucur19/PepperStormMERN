import type { Request, Response } from "express";

export const getAllRecipes = (req: Request, res: Response) => {
  res.status(200).send("Here are all recipes STORE");
};

export const addRecipe = (req: Request, res: Response) => {
  res.status(201).json({ message: "Recipe added successfully" });
};

export const deleteRecipe = (req: Request, res: Response) => {
  const { id } = req.params;
  res
    .status(200)
    .json({ message: `Recipe with ID ${id} deleted successfully` });
};
