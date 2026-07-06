import { Megaphone } from "lucide-react-native";
import { useEffect, useMemo, useState } from "react";
import { View } from "react-native";
import TextTicker from "react-native-text-ticker";

import { getLocalNotices } from "../database/notice.repository";
import { Notice } from "../types/notice";

export default function NoticeBar() {
  const [notices, setNotices] = useState<Notice[]>([]);

  useEffect(() => {
    loadNotices();
  }, []);

  async function loadNotices() {
    try {
      const data = await getLocalNotices();
      setNotices(data);
    } catch (error) {
      console.error("Failed to load notices:", error);
    }
  }

  const tickerText = useMemo(() => {
    if (notices.length === 0) {
      return "📢 কোনো নোটিশ পাওয়া যায়নি।";
    }

    return notices.map((item) => item.text).join("   ●   ");
  }, [notices]);

  return (
    <View
      className="mx-4 mt-3 mb-2 flex-row items-center rounded-2xl border border-amber-300 bg-amber-50 px-3 py-3"
      style={{
        elevation: 2,
      }}
    >
      <View className="mr-3 h-10 w-10 items-center justify-center rounded-full bg-amber-500">
        <Megaphone size={20} color="#fff" />
      </View>

      <View className="flex-1 overflow-hidden">
        <TextTicker
          style={{
            fontSize: 15,
            fontWeight: "700",
            color: "#78350F",
          }}
          duration={22000}
          loop
          bounce={false}
          repeatSpacer={120}
          marqueeDelay={500}
          scrollSpeed={40}
        >
          {tickerText}
        </TextTicker>
      </View>
    </View>
  );
}
