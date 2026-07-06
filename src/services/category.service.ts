import { collection, getDocs } from "firebase/firestore";
import { Category } from "../types/category";
import { db } from "./firebase";

export async function getCategories(): Promise<Category[]> {
  const snapshot = await getDocs(collection(db, "categories"));

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  })) as Category[];
}
