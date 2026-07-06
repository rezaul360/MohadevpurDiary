import { Contact } from "../types/contact";
import { getDatabase } from "./database";

export async function clearContacts() {
  const db = await getDatabase();

  await db.runAsync("DELETE FROM contacts");
}

export async function saveContacts(contacts: Contact[]) {
  const db = await getDatabase();

  await clearContacts();

  for (const item of contacts) {
    await db.runAsync(
      `
      INSERT INTO contacts (
        id,
        categoryId,
        name,
        designation,
        organization,
        address,
        phone,
        isActive,
        "order"
      )
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
      `,
      [
        item.id,
        item.categoryId,
        item.name,
        item.designation ?? "",
        item.organization ?? "",
        item.address ?? "",
        item.phone,
        item.isActive ? 1 : 0,
        item.order,
      ],
    );
  }
}

export async function getLocalContactsByCategory(
  categoryId: string,
): Promise<Contact[]> {
  const db = await getDatabase();

  const rows = await db.getAllAsync<any>(
    `
    SELECT *
    FROM contacts
    WHERE categoryId = ?
      AND isActive = 1
    ORDER BY "order" ASC
    `,
    [categoryId],
  );

  return rows.map((item) => ({
    ...item,
    isActive: item.isActive === 1,
  }));
}
