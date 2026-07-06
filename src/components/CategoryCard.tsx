import { memo } from "react";
import { Text, TouchableOpacity, View } from "react-native";

import { Category } from "../..//src/types/category";
import { DEFAULT_ICON, ICONS } from "../../src/constants/icons";

interface CategoryCardProps {
  item: Category;
  onPress: () => void;
}

function CategoryCard({ item, onPress }: CategoryCardProps) {
  const IconComponent = ICONS[item.icon] ?? DEFAULT_ICON;

  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={onPress}
      style={{
        backgroundColor: item.bgColor,
      }}
      className="w-[47%] h-[105px] rounded-3xl border border-slate-200 mb-3 items-center justify-center"
    >
      <View className="w-12 h-12 rounded-full bg-white items-center justify-center mb-2">
        <IconComponent size={24} color={item.iconColor} />
      </View>

      <Text
        numberOfLines={2}
        className="text-[14px] font-bold text-slate-800 text-center px-2"
      >
        {item.title}
      </Text>
    </TouchableOpacity>
  );
}

export default memo(CategoryCard);
