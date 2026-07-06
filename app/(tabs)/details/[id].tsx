import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, FlatList, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import ContactCard from "../../../src/components/ContactCard";

import { getLocalContactsByCategory } from "../../../src/database/contact.repository";
import { Contact } from "../../../src/types/contact";

export default function DetailsPage() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const [contacts, setContacts] = useState<Contact[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadContacts();
  }, [id]);

  async function loadContacts() {
    try {
      if (!id) {
        setLoading(false);
        return;
      }

      const data = await getLocalContactsByCategory(id);

      console.log("📞 Local Contacts:", data.length);

      setContacts(data);
    } catch (error) {
      console.error("Failed to load local contacts:", error);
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
      <View className="border-b border-slate-200 bg-white px-5 py-4">
        <Text className="text-2xl font-bold text-slate-800">ফোন নম্বর</Text>

        <Text className="mt-1 text-sm text-slate-500">
          মোট {contacts.length} টি যোগাযোগ
        </Text>
      </View>

      <FlatList
        data={contacts}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          padding: 16,
          paddingBottom: 24,
          flexGrow: contacts.length === 0 ? 1 : undefined,
        }}
        renderItem={({ item }) => <ContactCard item={item} />}
        ListEmptyComponent={
          <View className="flex-1 items-center justify-center">
            <Text className="text-base text-slate-500">
              কোনো যোগাযোগ পাওয়া যায়নি।
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}
