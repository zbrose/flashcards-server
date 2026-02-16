import * as cardRepo from "../repository/cardRepo.js";

export const getAllCards = async () => {
  const cards = await cardRepo.getAllCards();
  return cards;
};
