import { saveCategories } from "../database/category.repository";
import { saveContacts } from "../database/contact.repository";
import { saveNotices } from "../database/notice.repository";

import { getCategories } from "./category.service";
import { getAllContacts } from "./contact.service";
import { getAllNotices } from "./notice.service";

/**
 * Categories Firestore → SQLite
 */
export async function syncCategories(): Promise<boolean> {
  try {
    console.log("🔄 Syncing categories...");

    const categories = await getCategories();

    await saveCategories(categories);

    console.log(`✅ ${categories.length} categories synced.`);

    return true;
  } catch (error) {
    console.error("❌ Categories sync failed:", error);

    return false;
  }
}

/**
 * Contacts Firestore → SQLite
 */
export async function syncContacts(): Promise<boolean> {
  try {
    console.log("🔄 Syncing contacts...");

    const contacts = await getAllContacts();

    await saveContacts(contacts);

    console.log(`✅ ${contacts.length} contacts synced.`);

    return true;
  } catch (error) {
    console.error("❌ Contacts sync failed:", error);

    return false;
  }
}

/**
 * Notices Firestore → SQLite
 */
export async function syncNotices(): Promise<boolean> {
  try {
    console.log("🔄 Syncing notices...");

    const notices = await getAllNotices();

    await saveNotices(notices);

    console.log(`✅ ${notices.length} notices synced.`);

    return true;
  } catch (error) {
    console.error("❌ Notices sync failed:", error);

    return false;
  }
}

/**
 * সব Data Sync করবে
 */
export async function syncAll(): Promise<void> {
  await syncCategories();
  await syncContacts();
  await syncNotices();

  console.log("🎉 All data synchronized.");
}
