import { useEffect, useRef, useState } from "react";
import { Animated, Easing, Text, View } from "react-native";

const NoticeBar = () => {
  const scrollX = useRef(new Animated.Value(400)).current; // স্ক্রিনের বাইরে থেকে শুরু হবে
  const [notice, setNotice] = useState<string>("লোড হচ্ছে...");

  useEffect(() => {
    Animated.loop(
      Animated.timing(scrollX, {
        toValue: -400, // স্ক্রিনের বাম দিকে হারিয়ে যাবে
        duration: 10000,
        easing: Easing.linear,
        useNativeDriver: true,
      }),
    ).start();
  }, [scrollX]);

  return (
    <View className="bg-amber-400 px-4 py-2 border-b border-emerald-800 overflow-hidden flex-row">
      <Animated.View style={{ transform: [{ translateX: scrollX }] }}>
        <Text
          className="text-xs font-bold text-[#006A4E]"
          numberOfLines={1} // এটি নিশ্চিত করবে টেক্সট এক লাইনেই থাকবে
          style={{ width: 500 }} // পর্যাপ্ত জায়গা নির্ধারণ করে দেওয়া
        >
          📢 jhg jjhgghd kjhvgvb
        </Text>
      </Animated.View>
    </View>
  );
};

export default NoticeBar;
