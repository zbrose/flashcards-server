import { Router } from "express";
import * as cardController from "../controllers/cardController.js";

const cardRoutes = Router();

cardRoutes.get("/cards", cardController.getAllCards);
cardRoutes.post("/cards", cardController.createCard);

export default cardRoutes;
