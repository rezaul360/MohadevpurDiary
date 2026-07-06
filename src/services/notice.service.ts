import { collection, getDocs, orderBy, query } from "firebase/firestore";

import { Notice } from "../types/notice";
import { db } from "./firebase";

/**
 * সকল Notice Firestore থেকে আনবে।
 * SQLite Sync-এর জন্য ব্যবহৃত হবে।
 */
export async function getAllNotices(): Promise<Notice[]> {
  const q = query(collection(db, "notices"), orderBy("order"));

  const snapshot = await getDocs(q);

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...(doc.data() as Omit<Notice, "id">),
  }));
}
