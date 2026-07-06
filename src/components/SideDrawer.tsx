import { useRouter } from "expo-router";
import {
  Modal,
  ScrollView,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

interface DrawerProps {
  isVisible: boolean;
  onClose: () => void;
}

interface DrawerItem {
  label: string;
  icon: string;
  color: string;
  route: string;
}

const MENU_ITEMS: DrawerItem[] = [
  {
    label: "সহজ ডায়েরি হোম",
    icon: "🏠",
    color: "#006A4E",
    route: "/",
  },
  {
    label: "সহকারী চ্যাটবট",
    icon: "🤖",
    color: "#4A5568",
    route: "/chatbot",
  },
  {
    label: "নতুন নম্বর যোগ",
    icon: "➕",
    color: "#4A5568",
    route: "/add-number",
  },
];

const SERVICE_ITEMS: DrawerItem[] = [
  {
    label: "প্রাথমিক চিকিৎসা গাইড",
    icon: "❤️",
    color: "#C53030",
    route: "/first-aid",
  },
  {
    label: "আজকের আবহাওয়া",
    icon: "🌤️",
    color: "#2B6CB0",
    route: "/weather",
  },
  {
    label: "সরকারি হেল্পলাইন",
    icon: "📞",
    color: "#B7791F",
    route: "/helpline",
  },
  {
    label: "মোবাইল ব্যাংকিং হেল্প",
    icon: "💳",
    color: "#6B46C1",
    route: "/banking",
  },
  {
    label: "ডেভেলপার পরিচিতি",
    icon: "👨‍💻",
    color: "#466BC1",
    route: "/developer",
  },
];

export default function SideDrawer({ isVisible, onClose }: DrawerProps) {
  const router = useRouter();

  const handlePress = (route: string) => {
    onClose();
    router.push(route as any);
  };

  return (
    <Modal
      visible={isVisible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
    
      <View className="flex-1 relative justify-start">
        
        <TouchableWithoutFeedback onPress={onClose}>
          <View className="absolute inset-0 bg-black/50" />
        </TouchableWithoutFeedback>

     
        <SafeAreaView className="w-[80%] max-w-[250px] h-full bg-white border-r border-slate-200">
          {/* হেডার */}
          <View className="bg-[#006A4E] px-5 py-6">
            <TouchableOpacity
              className="absolute top-5 right-5"
              onPress={onClose}
            >
              <Text className="text-2xl text-white">✕</Text>
            </TouchableOpacity>

            <Text className="mt-5 text-lg font-bold text-white">
              মহাদেবপুর জরুরী ডায়েরি
            </Text>

            <Text className="mt-1 text-xs text-emerald-100">
              সহজ ও গ্রামীণ মানুষের ডিজিটাল ডায়েরি
            </Text>
          </View>

          {/* মেনু স্ক্রল ভিউ */}
          <ScrollView
            showsVerticalScrollIndicator={false}
            className="flex-1 px-4 py-3"
          >
            {MENU_ITEMS.map((item) => (
              <TouchableOpacity
                key={item.route}
                onPress={() => handlePress(item.route)}
                className="flex-row items-center py-3"
              >
                <Text className="mr-4 text-xl">{item.icon}</Text>

                <Text
                  style={{ color: item.color }}
                  className="text-[15px] font-semibold"
                >
                  {item.label}
                </Text>
              </TouchableOpacity>
            ))}

            <Text className="mt-6 mb-2 text-xs font-bold uppercase tracking-wider text-slate-400">
              বিশেষ গ্রামীণ সেবা
            </Text>

            {SERVICE_ITEMS.map((item) => (
              <TouchableOpacity
                key={item.route}
                onPress={() => handlePress(item.route)}
                className="flex-row items-center py-3"
              >
                <Text className="mr-4 text-xl">{item.icon}</Text>

                <Text
                  style={{ color: item.color }}
                  className="text-[15px] font-semibold"
                >
                  {item.label}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* ফুটার */}
          <View className="border-t border-slate-200 bg-slate-50 p-5">
            <View className="flex-row items-center">
              <Text className="mr-3 text-2xl">👤</Text>

              <View>
                <Text className="font-bold text-slate-800">
                  সম্মানিত নাগরিক
                </Text>

                <Text className="text-xs text-slate-500">মহাদেবপুর, নওগাঁ</Text>
              </View>
            </View>
          </View>
        </SafeAreaView>
      </View>
    </Modal>
  );
}
