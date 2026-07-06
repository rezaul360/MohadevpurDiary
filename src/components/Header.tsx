import { useState } from "react";
import { Text, View } from "react-native";
import { MenuButton } from "./MenuButton";
import NoticeBar from "./NoticeBar";
import { SearchBar } from "./SearchBar";
import SideDrawer from "./SideDrawer";

export default function Header() {
  const [drawerVisible, setDrawerVisible] = useState(false);

  return (
    <View className="bg-[#006A4E] pb-[25px] pt-[5px]">
      {/* NoticeBar */}
      <NoticeBar />
      {/* topRow */}
      <View className="flex-row justify-between items-center px-5 mb-[15px]">
        <Text className="text-[25px] font-bold text-white">
          মহাদেবপুর জরুরী ডায়েরি
        </Text>
      </View>

      {/* searchRow */}
      <View className="flex-row items-center px-5 gap-[10px]">
        <MenuButton onPress={() => setDrawerVisible(true)} />
        <SearchBar />

        <SideDrawer
          isVisible={drawerVisible}
          onClose={() => setDrawerVisible(false)}
        />
      </View>
    </View>
  );
}
