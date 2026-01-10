import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";
import { useLanguage } from "../src/context/LanguageContext";
import { SafeAreaView } from "react-native-safe-area-context";
import { MaterialCommunityIcons } from "@expo/vector-icons"; // Built-in with Expo

export default function RoleScreen() {
  const router = useRouter();
  const { t } = useLanguage();

  const handleRoleSelect = (role: string) => {
    router.replace({
      pathname: "/login",
      params: { role: role },
    });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        
        {/* Header Section */}
        <View style={styles.header}>
          <Text style={styles.title}>{t.selectRole}</Text>
          <Text style={styles.subtitle}>Tell us how you want to use AgroEquipAI</Text>
        </View>

        {/* Farmer Card */}
        <TouchableOpacity
          activeOpacity={0.8}
          style={styles.roleCard}
          onPress={() => handleRoleSelect("user")}
        >
          <View style={[styles.iconBox, { backgroundColor: '#E8F5E9' }]}>
            <MaterialCommunityIcons name="account-search" size={32} color="#2E7D32" />
          </View>
          <View style={styles.textContainer}>
            <Text style={styles.roleTitle}>{t.farmerUser}</Text>
            <Text style={styles.roleDesc}>I want to rent equipment for my farm</Text>
          </View>
          <MaterialCommunityIcons name="chevron-right" size={24} color="#C8E6C9" />
        </TouchableOpacity>

        {/* Owner Card */}
        <TouchableOpacity
          activeOpacity={0.8}
          style={[styles.roleCard, { marginTop: 16 }]}
          onPress={() => handleRoleSelect("owner")}
        >
          <View style={[styles.iconBox, { backgroundColor: '#FFF3E0' }]}>
            <MaterialCommunityIcons name="tractor" size={32} color="#EF6C00" />
          </View>
          <View style={styles.textContainer}>
            <Text style={styles.roleTitle}>{t.equipmentOwner}</Text>
            <Text style={styles.roleDesc}>I want to list my machinery for rent</Text>
          </View>
          <MaterialCommunityIcons name="chevron-right" size={24} color="#FFE0B2" />
        </TouchableOpacity>

      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>Secure AI Verification Included</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F9FBF9",
  },
  container: {
    flex: 1,
    padding: 24,
    justifyContent: "center",
  },
  header: {
    marginBottom: 40,
  },
  title: {
    fontSize: 32,
    fontWeight: "800",
    color: "#1B5E20",
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 16,
    color: "#666",
    marginTop: 8,
    lineHeight: 22,
  },
  roleCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    padding: 20,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: "#E0E0E0",
    // Shadow for depth
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  iconBox: {
    width: 60,
    height: 60,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
  },
  textContainer: {
    flex: 1,
    marginLeft: 16,
  },
  roleTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#212121",
  },
  roleDesc: {
    fontSize: 13,
    color: "#757575",
    marginTop: 4,
  },
  footer: {
    padding: 20,
    alignItems: "center",
  },
  footerText: {
    fontSize: 12,
    color: "#BDBDBD",
    letterSpacing: 1,
    textTransform: "uppercase",
  }
});