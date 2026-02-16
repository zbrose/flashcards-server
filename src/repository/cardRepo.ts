import { query } from "../db.js";

export const getAllCards = async () => {
  const { rows } = await query("SELECT * FROM cards");
  return rows;
};
