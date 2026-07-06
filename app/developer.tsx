import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from "react-native";
// SafeAreaView এর বদলে এটি ইমপোর্ট করুন
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { DEVELOPER_BIO } from "../constants/DeveloperContent";

export default function DeveloperPage() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container} edges={["top", "left", "right"]}>
      {/* স্টিকি হেডার */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Text style={styles.backText}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>ডেভেলপার পরিচিতি</Text>
      </View>

      {/* স্ক্রলেবল কন্টেন্ট */}
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.card}>
          <Text style={styles.avatar}>👨‍💻</Text>
          <Text style={styles.name}>রেজাউল করিম</Text>
          <Text style={styles.title}>সফটওয়্যার ডেভেলপার</Text>
          <View style={styles.divider} />
          <Text style={styles.bio}>{DEVELOPER_BIO}</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f4f4f4" },
  header: {
    backgroundColor: "#006A4E",
    padding: 20,
    flexDirection: "row",
    alignItems: "center",
    zIndex: 10,
  },
  backBtn: { marginRight: 20 },
  backText: { color: "#fff", fontSize: 24 },
  headerTitle: { color: "#fff", fontSize: 20, fontWeight: "bold" },
  scrollContent: { paddingBottom: 40 },
  card: {
    backgroundColor: "#fff",
    margin: 20,
    padding: 30,
    borderRadius: 15,
    alignItems: "center",
    elevation: 3,
  },
  avatar: { fontSize: 80, marginBottom: 10 },
  name: { fontSize: 22, fontWeight: "bold", color: "#333" },
  title: { fontSize: 16, color: "#666", marginBottom: 15 },
  divider: {
    height: 1,
    backgroundColor: "#eee",
    width: "100%",
    marginVertical: 15,
  },
  bio: { textAlign: "center", color: "#444", lineHeight: 22 },
});
