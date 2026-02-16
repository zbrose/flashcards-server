import { Request, Response } from "express";
import * as cardService from "../services/cardService.js";

export const getAllCards = async (req: Request, res: Response) => {
  try {
    const cards = await cardService.getAllCards();
    res.json(cards);
  } catch (err) {
    console.error("❌ Database Error:", err);
    const error = err as Error;
    res.status(500).json({ error: error.message });
  }
};

export const createCard = (req: Request, res: Response) => {
  res.send("sending all cards");
};
