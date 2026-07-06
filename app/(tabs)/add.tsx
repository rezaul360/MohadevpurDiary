import { Bot, Clock3 } from "lucide-react-native";
import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Assistant() {
  return (
    <SafeAreaView className="flex-1 bg-slate-100">
      {/* Header */}
      <View className="rounded-b-[30px] bg-blue-600 px-6 py-6">
        <View className="flex-row items-center">
          <View className="mr-4 h-16 w-16 items-center justify-center rounded-2xl bg-white/15">
            <Bot size={34} color="#FFFFFF" strokeWidth={2.2} />
          </View>

          <View>
            <Text className="text-2xl font-bold text-white">
              মহাদেবপুর ডায়েরি
            </Text>

            <Text className="mt-1 text-blue-100">আপনার স্মার্ট AI সহকারী</Text>
          </View>
        </View>
      </View>

      {/* Body */}
      <View className="flex-1 items-center justify-center px-6">
        <View className="w-full rounded-3xl bg-white p-8 shadow-sm">
          {/* AI Icon */}
          <View className="mx-auto mb-7 h-28 w-28 items-center justify-center rounded-full bg-blue-50">
            <Bot size={68} color="#2563EB" strokeWidth={2} />
          </View>

          {/* Title */}
          <Text className="text-center text-2xl font-bold text-slate-800">
            🚀 খুব শীঘ্রই আসছে
          </Text>

          {/* Description */}
          <Text className="mt-5 text-center text-base leading-7 text-slate-500">
            এই ফিচারের ডেভেলপমেন্ট বর্তমানে চলমান।
            {"\n\n"}
            খুব শীঘ্রই এখানে AI-এর সাহায্যে প্রশ্ন করতে, প্রয়োজনীয় তথ্য জানতে
            এবং স্মার্ট সহায়তা নিতে পারবেন।
          </Text>

          {/* Status */}
          <View className="mt-8 self-center rounded-full bg-blue-600 px-5 py-3">
            <View className="flex-row items-center">
              <Clock3 size={18} color="#FFFFFF" />

              <Text className="ml-2 font-semibold text-white">
                Development চলছে
              </Text>
            </View>
          </View>
        </View>

        {/* Footer */}
        <Text className="mt-8 text-center text-sm text-slate-400">
          ধৈর্য ধরে অপেক্ষা করার জন্য ধন্যবাদ ❤️
        </Text>
      </View>
    </SafeAreaView>
  );
}
