import { Notice } from "../types/notice";
import { getDatabase } from "./database";

/**
 * SQLite-এ সকল Notice সংরক্ষণ করবে
 */
export async function saveNotices(notices: Notice[]): Promise<void> {
  const db = await getDatabase();

  await db.withTransactionAsync(async () => {
    // আগের Notice মুছে ফেলি
    await db.runAsync("DELETE FROM notices");

    // নতুন Notice সংরক্ষণ করি
    for (const notice of notices) {
      await db.runAsync(
        `INSERT INTO notices (
          id,
          text,
          isActive,
          "order"
        ) VALUES (?, ?, ?, ?)`,
        [notice.id, notice.text, notice.isActive ? 1 : 0, notice.order],
      );
    }
  });
}

/**
 * SQLite থেকে সকল Active Notice আনবে
 */
export async function getLocalNotices(): Promise<Notice[]> {
  const db = await getDatabase();

  const rows = await db.getAllAsync<{
    id: string;
    text: string;
    isActive: number;
    order: number;
  }>(
    `SELECT *
     FROM notices
     WHERE isActive = 1
     ORDER BY "order" ASC`,
  );

  return rows.map((row) => ({
    id: row.id,
    text: row.text,
    isActive: row.isActive === 1,
    order: row.order,
  }));
}
