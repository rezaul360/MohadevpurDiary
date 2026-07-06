import { useLocalSearchParams } from "expo-router";
import { doc, getDoc } from "firebase/firestore";
import { useEffect, useState } from "react";
import { ActivityIndicator, Text, View } from "react-native";

import { db } from "../../../src/services/firebase";
import { Category } from "../../../src/types/category";

export default function DetailsPage() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const [data, setData] = useState<Category | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCategory = async () => {
      try {
        if (!id) {
          setLoading(false);
          return;
        }

        const docRef = doc(db, "categories", id);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          setData({
            id: docSnap.id,
            ...(docSnap.data() as Omit<Category, "id">),
          });
        } else {
          setData(null);
        }
      } catch (error) {
        console.error("Failed to load category:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCategory();
  }, [id]);

  if (loading) {
    return (
      <View className="flex-1 items-center justify-center bg-[#FDFBF7]">
        <ActivityIndicator size="large" color="#006A4E" />
      </View>
    );
  }

  if (!data) {
    return (
      <View className="flex-1 items-center justify-center bg-[#FDFBF7]">
        <Text className="text-base font-medium text-gray-500">
          কিছুই পাওয়া যায়নি!
        </Text>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-[#FDFBF7] p-4">
      <Text className="text-2xl font-bold">{data.title}</Text>

      <Text className="mt-2 text-gray-500">ID: {data.id}</Text>
    </View>
  );
}
