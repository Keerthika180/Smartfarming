import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Dimensions } from "react-native";
import { useLanguage } from "../src/context/LanguageContext";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
const { width } = Dimensions.get("window");

export default function LanguageScreen() {
  const { setLanguage, t } = useLanguage();
  const router = useRouter();

  const languages = [
    { code: "en", label: "English", sub: "English" },
    { code: "ta", label: "தமிழ்", sub: "Tamil" },
    { code: "te", label: "తెలుగు", sub: "Telugu" },
    { code: "ml", label: "മലയാളം", sub: "Malayalam" },
    { code: "kn", label: "ಕನ್ನಡ", sub: "Kannada" },
    { code: "hi", label: "हिंदी", sub: "Hindi" },
    { code: "ur", label: "اردو", sub: "Urdu" },
  ];

  const selectLanguage = (lang: any) => {
    setLanguage(lang);
    router.replace("/role");
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <Text style={styles.title}>{t.selectLanguage}</Text>
        <Text style={styles.subtitle}>Choose your preferred language to continue</Text>
      </View>

      <ScrollView 
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.grid}>
          {languages.map((item) => (
            <TouchableOpacity 
              key={item.code}
              style={styles.card} 
              onPress={() => selectLanguage(item.code)}
              activeOpacity={0.7}
            >
              <View style={styles.iconCircle}>
                 <Text style={styles.initial}>{item.label[0]}</Text>
              </View>
              <Text style={styles.langLabel}>{item.label}</Text>
              <Text style={styles.langSub}>{item.sub}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Text style={styles.footerText}>You can change this later in settings</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F9FBF9", // Subtle grey-green background
  },
  header: {
    paddingHorizontal: 24,
    paddingVertical: 30,
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
    color: "#1B5E20",
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 15,
    color: "#666",
    marginTop: 8,
  },
  scrollContainer: {
    paddingHorizontal: 20,
    paddingBottom: 30,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  card: {
    backgroundColor: "#FFFFFF",
    width: (width - 60) / 2, // 2-column grid calculation
    padding: 20,
    borderRadius: 24,
    marginBottom: 16,
    alignItems: "center",
    // Premium Shadow
    shadowColor: "#1B5E20",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 3,
    borderWidth: 1,
    borderColor: "#E8F5E9",
  },
  iconCircle: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: "#E8F5E9",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },
  initial: {
    fontSize: 20,
    color: "#2E7D32",
    fontWeight: "bold",
  },
  langLabel: {
    fontSize: 18,
    fontWeight: "700",
    color: "#212121",
  },
  langSub: {
    fontSize: 13,
    color: "#757575",
    marginTop: 4,
  },
  footer: {
    padding: 20,
    alignItems: "center",
  },
  footerText: {
    color: "#9E9E9E",
    fontSize: 12,
  },
});