import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, FlatList, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import CategoryCard from "../../src/components/CategoryCard";
import Header from "../../src/components/Header";

import { getCategories } from "../../src/services/category.service";
import { Category } from "../../src/types/category";

export default function Index() {
  const router = useRouter();

  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCategories();
  }, []);

  async function loadCategories() {
    try {
      const data = await getCategories();

      console.log("🔥 Categories:", data);
      console.log("🔥 Count:", data.length);

      setCategories(
        data.filter((item) => item.isActive).sort((a, b) => a.order - b.order),
      );
    } catch (error) {
      console.error("Failed to load categories:", error);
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
        }}
        columnWrapperStyle={{
          justifyContent: "space-between",
          marginBottom: 12,
        }}
        renderItem={({ item }) => (
          <CategoryCard
            item={item}
            onPress={() => router.push(`/details/${item.id}`)}
          />
        )}
        ListEmptyComponent={
          <View className="items-center justify-center py-20">
            <Text className="text-center text-base text-slate-500">
              কোনো ক্যাটাগরি পাওয়া যায়নি।
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}
