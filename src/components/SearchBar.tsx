import { Search } from "lucide-react-native";
import { TextInput, View } from "react-native";

export const SearchBar = () => (
  <View className="flex-1 flex-row items-center bg-white rounded-[15px] px-5 h-[40px]">
    <Search color="#006A4E" size={20} className="mr-2" />
    <TextInput
      placeholder="নাম বা সেবা লিখে খুঁজুন..."
      className="flex-1 text-[14px] text-[#333]"
      placeholderTextColor="#94a3b8"
    />
  </View>
);
