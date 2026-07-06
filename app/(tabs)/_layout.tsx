import { Tabs } from "expo-router";
import { Bot, Home, PlusCircle, User } from "lucide-react-native";
import "../../global.css";

export default function RootLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: "#006A4E",
        tabBarInactiveTintColor: "#64748b", // slate-500 এর কাছাকাছি কালার
        tabBarStyle: {
          backgroundColor: "#EFF6FF", // আপনার ব্যাকগ্রাউন্ড কালার
          borderTopWidth: 1,
          borderTopColor: "#e2e8f0", // slate-200

          marginBottom: 5, // নেভিগেশন বারের নিচের মার্জিন কমানো হয়েছে
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: "700", // bold
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "সহজ ডায়েরি",
          tabBarIcon: ({ color }) => <Home color={color} size={24} />,
        }}
      />
      <Tabs.Screen
        name="assistant"
        options={{
          title: "সহকারী",
          tabBarIcon: ({ color }) => <Bot color={color} size={24} />,
        }}
      />
      <Tabs.Screen
        name="add"
        options={{
          title: "যোগ",
          tabBarIcon: ({ color }) => <PlusCircle color={color} size={24} />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "প্রোফাইল",
          tabBarIcon: ({ color }) => <User color={color} size={24} />,
        }}
      />
      <Tabs.Screen
        name="details/[id]"
        options={{
          href: null,
        }}
      />
      <Tabs.Screen
        name="developer"
        options={{
          href: null,
        }}
      />
    </Tabs>
  );
}
