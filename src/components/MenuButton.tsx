import React from "react";
import { Text, TouchableOpacity } from "react-native";

interface MenuButtonProps {
  onPress: () => void;
}

export const MenuButton: React.FC<MenuButtonProps> = ({ onPress }) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      className="p-2 rounded-lg justify-center items-center"
    >
      <Text className="text-[24px] text-white font-bold">☰</Text>
    </TouchableOpacity>
  );
};
