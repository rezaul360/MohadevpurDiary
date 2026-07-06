import { Category } from "../types/category";
import { getDatabase } from "./database";

export async function clearCategories() {
  const db = await getDatabase();

  await db.runAsync("DELETE FROM categories");
}

export async function saveCategories(categories: Category[]) {
  const db = await getDatabase();

  await clearCategories();

  for (const item of categories) {
    await db.runAsync(
      `
      INSERT INTO categories (
        id,
        title,
        icon,
        bgColor,
        iconColor,
        isActive,
        "order"
      )
      VALUES (?, ?, ?, ?, ?, ?, ?)
      `,
      [
        item.id,
        item.title,
        item.icon,
        item.bgColor,
        item.iconColor,
        item.isActive ? 1 : 0,
        item.order,
      ],
    );
  }
}

export async function getLocalCategories(): Promise<Category[]> {
  const db = await getDatabase();

  const rows = await db.getAllAsync<any>(
    `
    SELECT *
    FROM categories
    WHERE isActive = 1
    ORDER BY "order" ASC
    `,
  );

  return rows.map((item) => ({
    ...item,
    isActive: item.isActive === 1,
  }));
}
