import { collection, getDocs, orderBy, query, where } from "firebase/firestore";

import { Contact } from "../types/contact";
import { db } from "./firebase";

/**
 * একটি নির্দিষ্ট Category-এর Contacts
 * (এটি ভবিষ্যতে Admin বা নির্দিষ্ট Firestore Query-এর জন্য রাখা হলো)
 */
export async function getContactsByCategory(
  categoryId: string,
): Promise<Contact[]> {
  const q = query(
    collection(db, "contacts"),
    where("categoryId", "==", categoryId),
    where("isActive", "==", true),
    orderBy("order"),
  );

  const snapshot = await getDocs(q);

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...(doc.data() as Omit<Contact, "id">),
  }));
}

/**
 * সকল Contact ডাউনলোড করবে।
 * SQLite Sync-এর জন্য ব্যবহৃত হবে।
 */
export async function getAllContacts(): Promise<Contact[]> {
  const q = query(collection(db, "contacts"), orderBy("order"));

  const snapshot = await getDocs(q);

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...(doc.data() as Omit<Contact, "id">),
  }));
}
