import { getDatabase } from "../database/database";
import { Gadget, NewGadget } from "../types/gadget";

export const createGadget = async (gadget: NewGadget): Promise<number> => {
  try {
    const db = getDatabase();

    const result = await db.runAsync(
      `INSERT INTO gadgets (name, brand, category, price, purchaseYear)
       VALUES (?, ?, ?, ?, ?)`,
      [
        gadget.name,
        gadget.brand,
        gadget.category,
        gadget.price,
        gadget.purchaseYear,
      ]
    );

    return Number(result.lastInsertRowId);
  } catch (error) {
    console.error("Error creating gadget:", error);
    throw error;
  }
};

export const getAllGadgets = async (): Promise<Gadget[]> => {
  try {
    const db = getDatabase();

    const gadgets = await db.getAllAsync<Gadget>(
      `SELECT * FROM gadgets ORDER BY id DESC`
    );

    return gadgets;
  } catch (error) {
    console.error("Error fetching gadgets:", error);
    throw error;
  }
};

export const getGadgetById = async (id: number): Promise<Gadget | null> => {
  try {
    const db = getDatabase();

    const gadget = await db.getFirstAsync<Gadget>(
      `SELECT * FROM gadgets WHERE id = ?`,
      [id]
    );

    return gadget ?? null;
  } catch (error) {
    console.error("Error fetching gadget:", error);
    throw error;
  }
};

export const updateGadget = async (
  id: number,
  gadget: NewGadget
): Promise<void> => {
  try {
    const db = getDatabase();

    await db.runAsync(
      `UPDATE gadgets
       SET name = ?, brand = ?, category = ?, price = ?, purchaseYear = ?
       WHERE id = ?`,
      [
        gadget.name,
        gadget.brand,
        gadget.category,
        gadget.price,
        gadget.purchaseYear,
        id,
      ]
    );
  } catch (error) {
    console.error("Error updating gadget:", error);
    throw error;
  }
};

export const deleteGadget = async (id: number): Promise<void> => {
  try {
    const db = getDatabase();

    await db.runAsync(`DELETE FROM gadgets WHERE id = ?`, [id]);
  } catch (error) {
    console.error("Error deleting gadget:", error);
    throw error;
  }
};