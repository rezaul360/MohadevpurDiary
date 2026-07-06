import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, FlatList, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import CategoryCard from "../../src/components/CategoryCard";
import Header from "../../src/components/Header";

import { getLocalCategories } from "../../src/database/category.repository";
import { initDatabase } from "../../src/database/database";
import { syncAll } from "../../src/services/sync.service";
import { Category } from "../../src/types/category";

export default function Index() {
  const router = useRouter();

  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    initialize();
  }, []);

  async function initialize() {
    try {
      // SQLite Database ও Tables তৈরি
      await initDatabase();

      // Firestore → SQLite Sync
      await syncAll();

      // SQLite → UI
      const localCategories = await getLocalCategories();

      console.log("📦 Local Categories:", localCategories.length);

      setCategories(localCategories);
    } catch (error) {
      console.error("Failed to initialize app:", error);
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <SafeAreaView className="flex-1 items-center justify-center bg-[#FDFBF7]">
        <ActivityIndicator size="large" color="#006A4E" />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-[#FDFBF7]">
      <Header />

      {/* Title */}
      <View className="px-4 pt-3 pb-2">
        <Text className="rounded-2xl border border-emerald-100 bg-emerald-50 p-3 text-sm font-bold text-emerald-800">
          🌾 আপনার কোন সেবা প্রয়োজন? নিচে চাপ দিন:
        </Text>
      </View>

      {/* Categories */}
      <FlatList
        data={categories}
        keyExtractor={(item) => item.id}
        numColumns={2}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingHorizontal: 16,
          paddingBottom: 30,
          flexGrow: categories.length === 0 ? 1 : undefined,
        }}
        columnWrapperStyle={
          categories.length > 1
            ? {
                justifyContent: "space-between",
                marginBottom: 12,
              }
            : undefined
        }
        renderItem={({ item }) => (
          <CategoryCard
            item={item}
            onPress={() => router.push(`/details/${item.id}`)}
          />
        )}
        ListEmptyComponent={
          <View className="flex-1 items-center justify-center">
            <Text className="text-center text-base text-slate-500">
              কোনো ক্যাটাগরি পাওয়া যায়নি।
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}
