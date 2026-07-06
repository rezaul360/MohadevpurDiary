import { useRouter } from "expo-router";
import {
  ArrowLeft,
  Code2,
  GitBranch,
  Globe,
  Link2,
  Mail,
  Phone,
} from "lucide-react-native";
import {
  Image,
  Linking,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import ProfileImage from "../../assets/profile.png";
import developer from "../../src/config/developer.json";

export default function DeveloperPage() {
  const router = useRouter();

  function openUrl(url: string) {
    Linking.openURL(url);
  }

  function callPhone() {
    Linking.openURL(`tel:${developer.contact.phone}`);
  }

  function sendEmail() {
    Linking.openURL(`mailto:${developer.contact.email}`);
  }

  return (
    <SafeAreaView
      edges={["top", "left", "right"]}
      className="flex-1 bg-[#F4F7F6]"
    >
      {/* Header */}

      <View className="flex-row items-center bg-[#006A4E] px-5 py-5">
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => router.back()}
          className="mr-4 h-11 w-11 items-center justify-center rounded-full bg-white/15"
        >
          <ArrowLeft size={22} color="#fff" />
        </TouchableOpacity>

        <View>
          <Text className="text-xl font-bold text-white">ডেভেলপার পরিচিতি</Text>

          <Text className="text-xs text-emerald-100">About the Developer</Text>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          padding: 18,
          paddingBottom: 40,
        }}
      >
        {/* Profile Card */}

        <View
          className="rounded-[30px] bg-white p-7"
          style={{
            elevation: 6,
          }}
        >
          {/* Avatar */}

          <View className="items-center">
            {developer.image ? (
              <Image source={ProfileImage} className="h-32 w-32 rounded-full" />
            ) : (
              <View className="h-32 w-32 items-center justify-center rounded-full bg-emerald-100">
                <Code2 size={62} color="#006A4E" />
              </View>
            )}

            <Text className="mt-5 text-3xl font-extrabold text-slate-800">
              {developer.name}
            </Text>

            <Text className="mt-2 rounded-full bg-emerald-100 px-5 py-2 text-sm font-bold text-emerald-800">
              {developer.title}
            </Text>

            <Text className="mt-4 text-center italic text-slate-500">
              "{developer.tagline}"
            </Text>
          </View>

          <View className="my-7 h-px bg-slate-200" />

          {/* Contact */}

          <Text className="mb-4 text-lg font-bold text-slate-800">যোগাযোগ</Text>

          <TouchableOpacity
            activeOpacity={0.8}
            onPress={sendEmail}
            className="mb-3 flex-row items-center rounded-2xl bg-slate-100 p-4"
          >
            <Mail size={20} color="#006A4E" />

            <Text className="ml-4 flex-1 text-slate-700">
              {developer.contact.email}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.8}
            onPress={callPhone}
            className="mb-3 flex-row items-center rounded-2xl bg-slate-100 p-4"
          >
            <Phone size={20} color="#006A4E" />

            <Text className="ml-4 flex-1 text-slate-700">
              {developer.contact.phone}
            </Text>
          </TouchableOpacity>

          {/* Skills */}

          <Text className="mt-5 mb-4 text-lg font-bold text-slate-800">
            দক্ষতা
          </Text>

          <View className="flex-row flex-wrap">
            {developer.skills.map((skill) => (
              <View
                key={skill}
                className="mr-2 mb-2 rounded-full bg-emerald-100 px-4 py-2"
              >
                <Text className="font-semibold text-emerald-700">{skill}</Text>
              </View>
            ))}
          </View>
          {/* Social Links */}

          <Text className="mt-7 mb-4 text-lg font-bold text-slate-800">
            অনলাইন প্রোফাইল
          </Text>

          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => openUrl(developer.social.website)}
            className="mb-3 flex-row items-center rounded-2xl bg-slate-100 p-4"
          >
            <Globe size={20} color="#006A4E" />

            <View className="ml-4 flex-1">
              <Text className="font-bold text-slate-800">
                ব্যক্তিগত ওয়েবসাইট
              </Text>

              <Text className="text-xs text-slate-500" numberOfLines={1}>
                {developer.social.website}
              </Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => openUrl(developer.social.github)}
            className="mb-3 flex-row items-center rounded-2xl bg-slate-100 p-4"
          >
            <GitBranch size={20} color="#006A4E" />

            <View className="ml-4 flex-1">
              <Text className="font-bold text-slate-800">GitHub</Text>

              <Text className="text-xs text-slate-500" numberOfLines={1}>
                {developer.social.github}
              </Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => openUrl(developer.social.linktree)}
            className="mb-2 flex-row items-center rounded-2xl bg-slate-100 p-4"
          >
            <Link2 size={20} color="#006A4E" />

            <View className="ml-4 flex-1">
              <Text className="font-bold text-slate-800">Linktree</Text>

              <Text className="text-xs text-slate-500" numberOfLines={1}>
                {developer.social.linktree}
              </Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* About Card */}

        <View
          className="mt-5 rounded-[30px] bg-white p-7"
          style={{
            elevation: 6,
          }}
        >
          <Text className="mb-5 text-xl font-bold text-slate-800">
            আমার সম্পর্কে
          </Text>

          <Text className="text-base leading-8 text-slate-600" selectable>
            {developer.bio}
          </Text>
        </View>

        {/* Footer */}

        <View className="mt-8 items-center">
          <Text className="text-lg font-bold text-[#006A4E]">
            মহাদেবপুর জরুরি ডায়েরি
          </Text>

          <Text className="mt-2 text-center text-sm text-slate-500">
            Developed with ❤️ by {developer.name}
          </Text>

          <Text className="mt-1 text-xs text-slate-400">
            © 2026 All Rights Reserved
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
