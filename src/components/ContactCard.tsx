import { Phone } from "lucide-react-native";
import { Linking, Text, TouchableOpacity, View } from "react-native";

import { Contact } from "../types/contact";

interface ContactCardProps {
  item: Contact;
  onPress?: () => void;
}

export default function ContactCard({ item, onPress }: ContactCardProps) {
  const handleCall = async () => {
    try {
      const phoneUrl = `tel:${item.phone}`;

      const supported = await Linking.canOpenURL(phoneUrl);

      if (supported) {
        await Linking.openURL(phoneUrl);
      } else {
        console.warn("এই ডিভাইসে কল করা সম্ভব নয়।");
      }
    } catch (error) {
      console.error("Call failed:", error);
    }
  };

  return (
    <TouchableOpacity
      activeOpacity={0.9}
      onPress={onPress}
      className="mb-4 rounded-3xl border border-slate-200 bg-white p-4"
    >
      <View className="flex-row">
        {/* Icon */}
        <View className="mr-4 h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100">
          <Phone size={24} color="#006A4E" />
        </View>

        {/* Details */}
        <View className="flex-1">
          <Text className="text-lg font-bold text-slate-800">{item.name}</Text>

          <Text className="mt-1 text-sm text-slate-500">
            {item.designation}
          </Text>

          <Text className="mt-1 text-sm text-slate-500">
            {item.organization}
          </Text>

          <Text className="mt-1 text-sm text-slate-500">📍 {item.address}</Text>

          {/* Bottom Row */}
          <View className="mt-4 flex-row items-center justify-between">
            <Text className="text-lg font-bold text-emerald-700">
              {item.phone}
            </Text>

            <TouchableOpacity
              activeOpacity={0.8}
              onPress={handleCall}
              className="rounded-xl bg-emerald-600 px-4 py-2"
            >
              <Text className="font-semibold text-white">📞 কল করুন</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
}
